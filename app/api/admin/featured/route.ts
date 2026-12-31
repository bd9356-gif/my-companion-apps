// Admin API — Featured Recipe Order and Featured Tip Order (Dec 2026). The only place that sets
// web_featured_rank. Recipes by default; ?kind=tips for tips (the notes table).
//   GET  → { featured: [ids in order], ready } (ready false until 003 / 004_featured_tip_order.sql is run)
//   POST { ids: [...] } → saves that order (1, 2, 3 …); every other item of the admin's is un-featured.
// Only the admin's own published recipes / tips can be featured. Their content is never changed.

import { NextRequest, NextResponse } from 'next/server'
import { requireAdmin } from '@/lib/adminAuth'

export const dynamic = 'force-dynamic'

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
const MAX_FEATURED = 50

/** recipes → personal_recipes (deleted ones excluded); tips → notes. */
function target(req: NextRequest) {
  const tips = req.nextUrl.searchParams.get('kind') === 'tips'
  // Recipes: picked from Shared recipes (Phase 1 switch-over). Tips: published tips.
  return { table: tips ? 'notes' : 'personal_recipes', softDelete: !tips, label: tips ? 'tips' : 'shared recipes', live: tips ? 'published' : 'sharing_enabled' }
}

export async function GET(req: NextRequest) {
  const auth = await requireAdmin(req)
  if (auth instanceof NextResponse) return auth
  const { sb, userId } = auth
  const t = target(req)

  let q = sb.from(t.table)
    .select('id, web_featured_rank')
    .eq('user_id', userId)
    .eq(t.live, true)
  if (t.softDelete) q = q.is('deleted_at', null)
  const { data, error } = await q
    .not('web_featured_rank', 'is', null)
    .order('web_featured_rank', { ascending: true })
  if (error) return NextResponse.json({ featured: [], ready: false, error: error.message })
  return NextResponse.json({ featured: (data || []).map((r) => r.id), ready: true })
}

export async function POST(req: NextRequest) {
  const auth = await requireAdmin(req)
  if (auth instanceof NextResponse) return auth
  const { sb, userId } = auth
  const t = target(req)

  const body = await req.json().catch(() => null) as { ids?: unknown } | null
  const ids = Array.isArray(body?.ids) ? (body!.ids as unknown[]).filter((x): x is string => typeof x === 'string' && UUID.test(x)) : null
  if (!ids || ids.length !== (body!.ids as unknown[]).length || new Set(ids).size !== ids.length || ids.length > MAX_FEATURED) {
    return NextResponse.json({ error: 'Bad request' }, { status: 400 })
  }

  // Every id must be one of the admin's published recipes / tips.
  if (ids.length) {
    let q = sb.from(t.table).select('id').eq('user_id', userId).eq(t.live, true).in('id', ids)
    if (t.softDelete) q = q.is('deleted_at', null)
    const { data, error } = await q
    if (error) return NextResponse.json({ error: error.message }, { status: 500 })
    if ((data || []).length !== ids.length) return NextResponse.json({ error: `Only ${t.label} can be featured` }, { status: 400 })
  }

  // Un-feature everything not in the list, then number the list 1, 2, 3 …
  let clear = sb.from(t.table).update({ web_featured_rank: null })
    .eq('user_id', userId).not('web_featured_rank', 'is', null)
  if (ids.length) clear = clear.not('id', 'in', `(${ids.join(',')})`)
  const cleared = await clear
  if (cleared.error) return NextResponse.json({ error: cleared.error.message }, { status: 500 })

  for (let i = 0; i < ids.length; i++) {
    const { error } = await sb.from(t.table).update({ web_featured_rank: i + 1 }).eq('id', ids[i]).eq('user_id', userId)
    if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  }
  return NextResponse.json({ featured: ids, ready: true })
}
