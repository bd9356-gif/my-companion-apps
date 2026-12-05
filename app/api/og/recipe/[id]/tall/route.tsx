// Tall recipe picture for Facebook photo posts (1080 × 1350, 4:5 — the default) and Pinterest
// (?f=pin: 1000 × 1500, 2:3): the recipe's own food photo with the small Chef Jen watermark in
// the bottom-right corner (lib/recipeCard/tallCard.ts). Generated automatically for any recipe
// (website or shared); the original photo is never changed.
// Served as a compressed JPEG and cached at the CDN (pages add ?v=<content hash>).
// If the picture can't be made, this redirects to the recipe's original photo.

import { NextResponse } from 'next/server'
import { serviceClient, recipePhotoUrl } from '@/lib/publishing'
import { renderTallPicture } from '@/lib/recipeCard/tallCard'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
const CARD_CACHE = 'public, max-age=86400, s-maxage=31536000, stale-while-revalidate=86400'
const FALLBACK_CACHE = 'public, max-age=300, s-maxage=300'
// The iOS app asks with a day-based version (?v=d<day number>) that doesn't change when the
// recipe's photo or tip's question does, so those pictures are kept only five minutes; the
// website's own content-based versions keep the long cache.
const APP_DAY_CACHE = 'public, max-age=300, s-maxage=300'
const isAppDayVersion = (req: Request) => /^d\d{5,6}$/.test(new URL(req.url).searchParams.get('v') || '')

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  if (!UUID.test(id)) return new NextResponse('Not found', { status: 404 })

  const sb = serviceClient()
  if (!sb) return new NextResponse('Not configured', { status: 503 })
  const { data: r } = await sb.from('personal_recipes').select('id, title, photo_url').eq('id', id).is('deleted_at', null).maybeSingle()
  if (!r) return new NextResponse('Not found', { status: 404 })

  const photo = new URL(recipePhotoUrl(r.photo_url), new URL(req.url).origin).toString()
  try {
    const res = await fetch(photo)
    if (!res.ok) throw new Error(`photo ${res.status}`)
    const format = new URL(req.url).searchParams.get('f') === 'pin' ? 'pin' : 'fb'
    const jpeg = await renderTallPicture(Buffer.from(await res.arrayBuffer()), format)
    return new NextResponse(new Uint8Array(jpeg), { headers: { 'Content-Type': 'image/jpeg', 'Cache-Control': isAppDayVersion(req) ? APP_DAY_CACHE : CARD_CACHE } })
  } catch (e) {
    console.warn(`[tall recipe card] ${id}: render failed — using the photo`, e)
    const res = NextResponse.redirect(photo, 302)
    res.headers.set('Cache-Control', FALLBACK_CACHE)
    return res
  }
}
