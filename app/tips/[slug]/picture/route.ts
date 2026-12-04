// mycompanionapps.com/tips/<slug>/picture — this tip's Facebook picture, ready to save to Photos
// (open on the phone, long-press, Save to Photos); add ?bar=1 for the orange "Chef Jen's
// answer is in the comments" bar. Redirects to the picture with a version so an edited
// question gets a fresh picture. The Pinterest picture is /tips/<slug>/pin.

import { NextResponse } from 'next/server'
import { getPublishedTip } from '@/lib/publishing'
import { tipVersion } from '@/lib/tipCard/tipPost'

export const dynamic = 'force-dynamic'

export async function GET(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const tip = await getPublishedTip(slug)
  if (!tip) return new NextResponse('Not found', { status: 404 })
  const bar = new URL(req.url).searchParams.get('bar') === '1' ? '&bar=1' : ''
  return NextResponse.redirect(new URL(`/api/og/tip/${slug}?v=${tipVersion(tip.title)}${bar}`, req.url), 302)
}
