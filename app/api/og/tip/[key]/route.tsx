// A Chef Jen tip's picture — see lib/tipCard/tipPost.tsx.
// /api/og/tip/<tip id>  — any shared tip (same as its public page, recipe.mycompanionapps.com/tip/<id>)
// /api/og/tip/<slug>    — a tip published on mycompanionapps.com/tips/<slug>
// ?f=pin for the Pinterest picture (1000 × 1500); otherwise the Facebook picture (1080 × 1350),
// with the orange answer bar only when ?bar=1.
// Served as a JPEG and cached at the CDN; the picture addresses add ?v=<design + question hash>
// so an edited question gets a fresh picture. If it can't be made, this redirects to the
// standard Cooking Tips picture.

import { NextResponse } from 'next/server'
import sharp from 'sharp'
import { serviceClient } from '@/lib/publishing'
import { renderTipPost, tipQuestion } from '@/lib/tipCard/tipPost'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
const SLUG = /^[a-z0-9-]{1,120}$/
const CACHE = 'public, max-age=86400, s-maxage=31536000, stale-while-revalidate=86400'
const FALLBACK_CACHE = 'public, max-age=300, s-maxage=300'
// The iOS app asks with a day-based version (?v=d<day number>) that doesn't change when the
// recipe's photo or tip's question does, so those pictures are kept only five minutes; the
// website's own content-based versions keep the long cache.
const APP_DAY_CACHE = 'public, max-age=300, s-maxage=300'
const isAppDayVersion = (req: Request) => /^d\d{5,6}$/.test(new URL(req.url).searchParams.get('v') || '')

export async function GET(req: Request, { params }: { params: Promise<{ key: string }> }) {
  const { key } = await params
  const sb = serviceClient()
  if (!sb) return new NextResponse('Not configured', { status: 503 })

  let row: { question?: string | null; title?: string | null } | null = null
  if (UUID.test(key)) {
    ({ data: row } = await sb.from('notes').select('question, title').eq('id', key).maybeSingle())
  } else if (SLUG.test(key)) {
    ({ data: row } = await sb.from('notes').select('question, title').eq('web_slug', key).eq('published', true).maybeSingle())
  }
  if (!row) return new NextResponse('Not found', { status: 404 })

  try {
    const q = new URL(req.url).searchParams
    const png = await renderTipPost(tipQuestion(row), { format: q.get('f') === 'pin' ? 'pin' : 'fb', bar: q.get('bar') === '1' })
    const jpeg = await sharp(Buffer.from(png)).jpeg({ quality: 86, mozjpeg: true }).toBuffer()
    return new NextResponse(new Uint8Array(jpeg), { headers: { 'Content-Type': 'image/jpeg', 'Cache-Control': isAppDayVersion(req) ? APP_DAY_CACHE : CACHE } })
  } catch (e) {
    console.warn(`[og tip picture] ${key}: render failed — using the standard picture`, e)
    const res = NextResponse.redirect(new URL('/cooking-tip-og-v2.jpg', req.url), 302)
    res.headers.set('Cache-Control', FALLBACK_CACHE)
    return res
  }
}
