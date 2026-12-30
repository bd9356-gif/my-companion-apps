import type { Metadata } from 'next'
import Link from 'next/link'
import { getPublishedTips } from '@/lib/publishing'
import ComingSoonBanner from '../components/ComingSoonBanner'
import FeaturedIntro from '../components/FeaturedIntro'

// Live: the tips list is exactly the tips published in /admin (Supabase).
export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Featured Questions with Chef Jen — Chef Jen’s Kitchen',
  description: 'Have a cooking question? See what happens when you ask Chef Jen, your personal AI cooking companion.',
  openGraph: {
    title: 'Featured Questions with Chef Jen',
    description: 'Have a cooking question? See what happens when you ask Chef Jen, your personal AI cooking companion.',
    type: 'website',
    siteName: 'Chef Jen’s Kitchen',
    // Facebook preview: the Featured Cooking Questions banner (Dec 29, 2026). Single tip pages keep TIP_OG_IMAGE.
    images: [{ url: '/banners/featured-cooking-questions-og.jpg', width: 1200, height: 630, alt: 'Chef Jen — Featured Cooking Questions' }],
  },
}

const MAX_FEATURED = 6  // tips shown at a time

export default async function TipsPage() {
  const live = await getPublishedTips()
  // Featured tips only (December 2026): the tips given a Featured Tip Order in /admin, in that
  // order, at most MAX_FEATURED. None featured → the newest published tips, so the page is never
  // empty. Every published tip keeps its own page (/tips/<slug>), so shared links still work.
  const featured = live.filter((t) => t.featuredRank != null).sort((a, b) => (a.featuredRank as number) - (b.featuredRank as number))
  const shown = featured.length ? featured.slice(0, MAX_FEATURED) : live.slice(-MAX_FEATURED).reverse()
  // Featured Questions (Dec 2026): each card shows the question someone asked Chef Jen.
  const allTips = shown.map((t) => ({ slug: t.slug, title: t.title, category: 'Featured Question' }))

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#FFFDF9', fontFamily: 'Georgia, serif' }}>

      {/* Header */}
      <div style={{ backgroundColor: '#FFFDF9', borderBottom: '1px solid #F0EBE3', padding: '16px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 20, fontFamily: 'Georgia, serif', fontWeight: 700, color: '#2C1810' }}>MyCompanionApps</span>
        </Link>
        <Link href="/" style={{ backgroundColor: '#C8401A', color: 'white', padding: '8px 18px', borderRadius: 10, textDecoration: 'none', fontFamily: 'system-ui, sans-serif', fontSize: 13, fontWeight: 700 }}>
          Chef Jen&rsquo;s Kitchen
        </Link>
      </div>

      {/* Opening (Dec 29, 2026): the Featured Cooking Questions banner and "Always something new!"
          (app/components/FeaturedIntro.tsx) — the same design as Featured Recipes. */}
      <div style={{ textAlign: 'center', padding: '16px 20px 22px' }}>
        <FeaturedIntro kind="questions" />
        <ComingSoonBanner />
      </div>

      {/* Tips Grid */}
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px 80px', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 24 }}>
        {allTips.map((tip) => (
          <Link key={tip.slug} href={`/tips/${tip.slug}`} style={{ textDecoration: 'none' }}>
            <div style={{ backgroundColor: 'white', borderRadius: 16, overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.08)', padding: '24px', height: '100%', boxSizing: 'border-box', borderTop: '3px solid #C8401A' }}>
              <div style={{ display: 'inline-block', backgroundColor: '#FEF3E8', color: '#C8401A', fontSize: 11, fontFamily: 'system-ui, sans-serif', fontWeight: 700, padding: '3px 10px', borderRadius: 100, marginBottom: 14, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {tip.category}
              </div>
              <h2 style={{ fontSize: 20, fontWeight: 700, color: '#2C1810', margin: '0 0 16px', lineHeight: 1.35 }}>
                &ldquo;{tip.title}&rdquo;
              </h2>
              <div style={{ fontFamily: 'system-ui, sans-serif', fontSize: 14, fontWeight: 700, color: '#C8401A' }}>
                See Chef Jen&rsquo;s Answer →
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* (Dec 29, 2026) The "Got a cooking question of your own?" panel was removed — less reading, less scrolling. */}

      {/* Footer */}
      <div style={{ padding: '24px', textAlign: 'center', borderTop: '1px solid #F0EBE3' }}>
        <p style={{ fontFamily: 'system-ui, sans-serif', fontSize: 12, color: '#A89990', margin: 0 }}>
          © 2026 MyCompanionApps &nbsp;·&nbsp;
          <Link href="/privacy" style={{ color: '#A89990', textDecoration: 'none' }}>Privacy</Link>
          &nbsp;·&nbsp;
          <Link href="/terms" style={{ color: '#A89990', textDecoration: 'none' }}>Terms</Link>
        </p>
      </div>
    </div>
  )
}
