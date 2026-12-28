// One-time move (December 29, 2026): MyRecipe recipes whose picture still points at Chef Jen's
// Kitchen storage (kitchen-published) get their own copy in MyRecipe storage (personal_recipes).
//
//   GET                  → the admin's recipes that still use a Kitchen picture
//   POST { id }          → copy one recipe's picture (the test)
//   POST { all: true }   → copy every one still left
//
// For each recipe: download Kitchen's picture → save it under recipe-photos/<recipe id>/ in
// personal_recipes → point photo_url at the copy (only if photo_url hasn't changed meanwhile).
// Public recipe links are unchanged (they use the recipe id). Kitchen's original files are never
// deleted or changed. A recipe whose copy fails is left exactly as it was and reported.
// Admin only (lib/adminAuth.ts); only the admin's own recipes.

import { NextRequest, NextResponse } from 'next/server'
import type { SupabaseClient } from '@supabase/supabase-js'
import { requireAdmin } from '@/lib/adminAuth'
import { SUPABASE_URL } from '@/lib/publishing'

export const dynamic = 'force-dynamic'
export const maxDuration = 300

const KITCHEN_PREFIX = `${SUPABASE_URL}/storage/v1/object/public/kitchen-published/`
const TYPES: Record<string, string> = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' }
const MAX_BYTES = 8 * 1024 * 1024
const COLUMNS = 'id, title, photo_url, published, web_featured_rank'

type Row = { id: string; title: string | null; photo_url: string; published: boolean; web_featured_rank: number | null }

async function stillUsingKitchen(sb: SupabaseClient, userId: string, id?: string) {
  let q = sb.from('personal_recipes').select(COLUMNS).eq('user_id', userId).is('deleted_at', null)
    .like('photo_url', `${KITCHEN_PREFIX}%`)
  if (id) q = q.eq('id', id)
  const { data, error } = await q.order('published', { ascending: false }).order('created_at', { ascending: false })
  if (error) throw new Error(error.message)
  return (data || []) as Row[]
}

async function copyOne(sb: SupabaseClient, userId: string, r: Row) {
  try {
    if (!r.photo_url.startsWith(KITCHEN_PREFIX) || r.photo_url.includes('..')) throw new Error('not a Kitchen picture')
    const res = await fetch(r.photo_url, { signal: AbortSignal.timeout(20000) })
    if (!res.ok) throw new Error(`download ${res.status}`)
    const type = (res.headers.get('content-type') || '').split(';')[0].trim().toLowerCase()
    const ext = TYPES[type]
    if (!ext) throw new Error(`not a picture (${type || 'no type'})`)
    const bytes = Buffer.from(await res.arrayBuffer())
    if (!bytes.length || bytes.length > MAX_BYTES) throw new Error(`size ${bytes.length}`)
    const path = `recipe-photos/${r.id}/kitchen-copy-${Date.now()}.${ext}`
    const up = await sb.storage.from('personal_recipes').upload(path, bytes, { contentType: type, upsert: false })
    if (up.error) throw new Error(`upload: ${up.error.message}`)
    const newUrl = sb.storage.from('personal_recipes').getPublicUrl(path).data.publicUrl
    // only if the recipe still has the same Kitchen picture (not changed meanwhile)
    const { data, error } = await sb.from('personal_recipes').update({ photo_url: newUrl })
      .eq('id', r.id).eq('user_id', userId).eq('photo_url', r.photo_url).select('id')
    if (error) throw new Error(`update: ${error.message}`)
    if (!data?.length) throw new Error('the recipe changed meanwhile; left as it is')
    return { id: r.id, title: r.title, published: r.published, ok: true, old_url: r.photo_url, new_url: newUrl }
  } catch (e) {
    return { id: r.id, title: r.title, published: r.published, ok: false, error: String((e as Error)?.message || e) }
  }
}

export async function GET(req: NextRequest) {
  const auth = await requireAdmin(req)
  if (auth instanceof NextResponse) return auth
  try {
    return NextResponse.json({ recipes: await stillUsingKitchen(auth.sb, auth.userId) })
  } catch (e) {
    return NextResponse.json({ error: String((e as Error).message) }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  const auth = await requireAdmin(req)
  if (auth instanceof NextResponse) return auth
  const body = (await req.json().catch(() => null)) as { id?: string; all?: boolean } | null
  if (!body || (!body.id && body.all !== true)) return NextResponse.json({ error: 'Send { id } or { all: true }' }, { status: 400 })
  try {
    const rows = await stillUsingKitchen(auth.sb, auth.userId, body.id)
    if (body.id && !rows.length) return NextResponse.json({ error: 'That recipe isn’t using a Kitchen picture (already copied?)' }, { status: 404 })
    const results = []
    for (const r of rows) results.push(await copyOne(auth.sb, auth.userId, r))
    return NextResponse.json({ results, copied: results.filter((x) => x.ok).length, failed: results.filter((x) => !x.ok).length })
  } catch (e) {
    return NextResponse.json({ error: String((e as Error).message) }, { status: 500 })
  }
}
