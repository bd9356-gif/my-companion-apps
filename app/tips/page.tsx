import type { Metadata } from 'next'
import Link from 'next/link'
import { getPublishedTips } from '@/lib/publishing'
import TrackedLink from '../recipes/TrackedLink'
import { TIP_OG_IMAGE } from './ogImage'

// Live: the tips list is exactly the tips published in /admin (Supabase).
export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Chef Jen Cooking Tips — Chef Jen’s Kitchen',
  description: 'Practical cooking tips and kitchen wisdom from Chef Jen, your personal AI cooking companion. Learn techniques that actually make a difference.',
  openGraph: {
    title: 'Chef Jen Cooking Tips',
    description: 'Practical cooking tips and kitchen wisdom from Chef Jen.',
    type: 'website',
    siteName: 'Chef Jen’s Kitchen',
    images: [TIP_OG_IMAGE],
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
  const allTips = shown.map((t) => ({ slug: t.slug, title: t.title, preview: t.preview, category: 'Chef Jen Tip' }))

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

      {/* Hero: the Chef Jen AI logo says who wrote these tips (approved Nov 2026, design E,
          same treatment as the Recipe Collection). */}
      <div style={{ textAlign: 'center', padding: '18px 24px 36px' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/brand/chef-jen-ai-logo.webp"
          alt="Chef Jen — Your AI Cooking Companion"
          width={600}
          height={371}
          style={{ display: 'block', width: 'min(300px, 54vw)', height: 'auto', margin: '0 auto 10px' }}
        />
        <h1 style={{ fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 700, color: '#2C1810', margin: '0 0 16px', lineHeight: 1.2 }}>
          Chef Jen&rsquo;s Cooking Tips
        </h1>
        <p style={{ fontFamily: 'system-ui, sans-serif', fontSize: 18, color: '#78716C', maxWidth: 560, margin: '0 auto 12px', lineHeight: 1.6 }}>
          Practical kitchen know-how from Chef Jen — the techniques that make a real difference.
        </p>
        <p style={{ fontFamily: 'system-ui, sans-serif', fontSize: 14, color: '#A89990', maxWidth: 480, margin: '0 auto' }}>
          Want Chef Jen to answer your cooking questions? <Link href="/" style={{ color: '#C8401A', textDecoration: 'none', fontWeight: 600 }}>Chef Jen&rsquo;s Kitchen is coming soon →</Link>
        </p>
      </div>

      {/* Tips Grid */}
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px 80px', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 24 }}>
        {allTips.map((tip) => (
          <Link key={tip.slug} href={`/tips/${tip.slug}`} style={{ textDecoration: 'none' }}>
            <div style={{ backgroundColor: 'white', borderRadius: 16, overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.08)', padding: '24px', height: '100%', boxSizing: 'border-box', borderTop: '3px solid #C8401A' }}>
              <div style={{ display: 'inline-block', backgroundColor: '#FEF3E8', color: '#C8401A', fontSize: 11, fontFamily: 'system-ui, sans-serif', fontWeight: 700, padding: '3px 10px', borderRadius: 100, marginBottom: 14, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {tip.category}
              </div>
              <h2 style={{ fontSize: 18, fontWeight: 700, color: '#2C1810', margin: '0 0 10px', lineHeight: 1.3 }}>
                {tip.title}
              </h2>
              <p style={{ fontFamily: 'system-ui, sans-serif', fontSize: 14, color: '#78716C', margin: '0 0 16px', lineHeight: 1.6 }}>
                {tip.preview}
              </p>
              <div style={{ fontFamily: 'system-ui, sans-serif', fontSize: 13, fontWeight: 600, color: '#C8401A' }}>
                Read the tip →
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Bottom CTA */}
      <div style={{ backgroundColor: '#FEF3E8', borderTop: '1px solid #F5D9C0', padding: '48px 24px', textAlign: 'center' }}>
        <h2 style={{ fontSize: 'clamp(22px, 3vw, 32px)', fontWeight: 700, color: '#2C1810', marginBottom: 12 }}>
          Got a cooking question of your own?
        </h2>
        <p style={{ fontFamily: 'system-ui, sans-serif', fontSize: 16, color: '#78716C', marginBottom: 28, maxWidth: 480, margin: '0 auto 28px' }}>
          Have a conversation with Chef Jen in Chef Jen&rsquo;s Kitchen, coming soon to iPhone and the web.
        </p>
        <TrackedLink
          href="/meet-chef-jen"
          event="meet_chef_jen_click"
          params={{ source_type: 'tips_collection', destination_url: 'https://mycompanionapps.com/meet-chef-jen' }}
          style={{ display: 'inline-block', backgroundColor: '#C8401A', color: 'white', padding: '14px 32px', borderRadius: 14, textDecoration: 'none', fontFamily: 'system-ui, sans-serif', fontSize: 16, fontWeight: 700, boxShadow: '0 4px 14px rgba(200,64,26,0.3)' }}
        >
          Meet Chef Jen →
        </TrackedLink>
      </div>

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
