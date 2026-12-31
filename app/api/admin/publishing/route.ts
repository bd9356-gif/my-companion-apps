// Admin publishing API — the only place that can change published / web_slug / web_collection /
// sharing_enabled. Every request must carry the admin's session (lib/adminAuth.ts). Rows are always
// scoped to that user's id.
// Recipes (Phase 1 switch-over, Dec 31 2026): only Shared ON/OFF — { kind: 'recipe', id | ids,
// sharing_enabled }. Shared ON gives the recipe its permanent address (if it has none yet); Shared
// OFF (Stop Sharing) also takes it out of Featured. Featured order: /api/admin/featured.
// Tips: Published ON/OFF as before (first publish assigns the address).

import { NextRequest, NextResponse } from 'next/server'
import type { SupabaseClient } from '@supabase/supabase-js'
import { STATIC_TIP_SLUGS, LEGACY_RECIPE_SLUGS, slugify } from '@/lib/publishing'
import { requireAdmin } from '@/lib/adminAuth'

export const dynamic = 'force-dynamic'

const RECIPE_COLS = 'id, title, photo_url, created_at, published, web_slug, web_collection'

export async function GET(req: NextRequest) {
  const auth = await requireAdmin(req)
  if (auth instanceof NextResponse) return auth
  const { sb, userId } = auth

  const recipeQuery = (cols: string) => sb.from('personal_recipes')
    .select(cols)
    .eq('user_id', userId)
    .is('deleted_at', null)
    .order('created_at', { ascending: false })
  // sharing_enabled exists once 005_recipe_sharing.sql has run; until then the page works without it.
  let recipes = await recipeQuery(`${RECIPE_COLS}, sharing_enabled`)
  if (recipes.error) recipes = await recipeQuery(RECIPE_COLS)
  const [tips] = await Promise.all([
    sb.from('notes')
      .select('id, title, created_at, published, web_slug')
      .eq('user_id', userId)
      .order('created_at', { ascending: false }),
  ])
  if (recipes.error || tips.error) {
    return NextResponse.json({ error: recipes.error?.message || tips.error?.message }, { status: 500 })
  }
  return NextResponse.json({ recipes: recipes.data, tips: tips.data })
}

async function uniqueSlug(sb: SupabaseClient, table: string, title: string, reserved: string[]): Promise<string> {
  const base = slugify(title)
  const { data } = await sb.from(table).select('web_slug').like('web_slug', `${base}%`)
  const taken = new Set<string>([...reserved, ...((data || []) as { web_slug: string }[]).map((r) => r.web_slug)])
  if (!taken.has(base)) return base
  for (let n = 2; ; n++) if (!taken.has(`${base}-${n}`)) return `${base}-${n}`
}

export async function POST(req: NextRequest) {
  const auth = await requireAdmin(req)
  if (auth instanceof NextResponse) return auth
  const { sb, userId } = auth

  const body = await req.json().catch(() => null) as
    { kind?: string; id?: string; ids?: string[]; published?: boolean; sharing_enabled?: boolean } | null

  // Bulk Shared ON/OFF for recipes (the review list's "Switch on all").
  if (body?.kind === 'recipe' && Array.isArray(body.ids) && typeof body.sharing_enabled === 'boolean') {
    const saved = []
    for (const id of body.ids.slice(0, 600)) {
      const r = await setSharing(sb, userId, id, body.sharing_enabled)
      if ('error' in r) return NextResponse.json({ error: r.error, items: saved }, { status: 500 })
      saved.push(r.item)
    }
    return NextResponse.json({ items: saved })
  }

  if (!body?.id || (body.kind !== 'recipe' && body.kind !== 'tip')) {
    return NextResponse.json({ error: 'Bad request' }, { status: 400 })
  }
  if (body.kind === 'recipe') {
    if (typeof body.sharing_enabled !== 'boolean') return NextResponse.json({ error: 'Recipes use the Shared switch' }, { status: 400 })
    const r = await setSharing(sb, userId, body.id, body.sharing_enabled)
    if ('error' in r) return NextResponse.json({ error: r.error }, { status: r.status })
    return NextResponse.json({ item: r.item })
  }

  // Tips (the notes table): Published ON/OFF.
  const table = 'notes'
  const cols = 'id, title, created_at, published, web_slug'

  const { data: row, error } = await sb.from(table).select(cols).eq('id', body.id).eq('user_id', userId).maybeSingle()
  if (error || !row) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  const current = row as unknown as { title: string | null; published: boolean; web_slug: string | null }

  const update: Record<string, unknown> = {}
  if (typeof body.published === 'boolean') update.published = body.published

  // First publish assigns the permanent address. It never changes after this.
  if (update.published === true && !current.web_slug) {
    update.web_slug = await uniqueSlug(sb, table, current.title || 'untitled', STATIC_TIP_SLUGS)
  }

  if (Object.keys(update).length === 0) return NextResponse.json({ item: row })

  const { data: saved, error: saveError } = await sb.from(table).update(update)
    .eq('id', body.id).eq('user_id', userId).select(cols).single()
  if (saveError) return NextResponse.json({ error: saveError.message }, { status: 500 })
  return NextResponse.json({ item: saved })
}

// Shared ON: give the recipe its permanent address if it has none (never changes after).
// Shared OFF (Stop Sharing): also out of Featured (published is cleared too — no longer used for recipes).
async function setSharing(sb: SupabaseClient, userId: string, id: string, on: boolean):
  Promise<{ item: unknown } | { error: string; status: number }> {
  const { data: row, error } = await sb.from('personal_recipes').select(RECIPE_COLS)
    .eq('id', id).eq('user_id', userId).is('deleted_at', null).maybeSingle()
  if (error || !row) return { error: 'Not found', status: 404 }
  const current = row as unknown as { title: string | null; web_slug: string | null }
  const update: Record<string, unknown> = { sharing_enabled: on }
  if (on && !current.web_slug) update.web_slug = await uniqueSlug(sb, 'personal_recipes', current.title || 'untitled', LEGACY_RECIPE_SLUGS)
  if (!on) { update.published = false; update.web_featured_rank = null }
  const { data: saved, error: saveError } = await sb.from('personal_recipes').update(update)
    .eq('id', id).eq('user_id', userId).select(`${RECIPE_COLS}, sharing_enabled`).single()
  if (saveError) return { error: saveError.message, status: 500 }
  return { item: saved }
}
