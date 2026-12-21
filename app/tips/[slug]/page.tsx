// Chef Jen tip pages served live from Supabase (the app's Learning Vault note).
// Hand-built folders under /tips still win over this route until they're converted.

import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import TipPage from '../TipPage'
import { getPublishedTip } from '@/lib/publishing'
import { TIP_OG_IMAGE } from '../ogImage'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const tip = await getPublishedTip(slug)
  if (!tip) return { title: 'Featured Questions with Chef Jen — Chef Jen’s Kitchen' }
  return {
    title: `${tip.title} — Chef Jen | Chef Jen’s Kitchen`,
    description: tip.preview,
    openGraph: { title: `${tip.title} — Chef Jen`, description: tip.preview, images: [TIP_OG_IMAGE], type: 'article', siteName: 'Chef Jen’s Kitchen' },
  }
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  const tip = await getPublishedTip(slug)
  if (!tip) redirect('/tips')
  return <TipPage tip={{ title: tip.title, intro: tip.intro, sections: tip.sections, bottomLine: tip.bottomLine }} />
}
