// mycompanionapps.com/tips/<slug>/pin — this tip's Pinterest picture (1000 × 1500), ready to
// save. Redirects to the picture with a version so an edited question gets a fresh picture.

import { NextResponse } from 'next/server'
import { getPublishedTip } from '@/lib/publishing'
import { tipVersion } from '@/lib/tipCard/tipPost'

export const dynamic = 'force-dynamic'

export async function GET(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const tip = await getPublishedTip(slug)
  if (!tip) return new NextResponse('Not found', { status: 404 })
  return NextResponse.redirect(new URL(`/api/og/tip/${slug}?v=${tipVersion(tip.title)}&f=pin`, req.url), 302)
}
