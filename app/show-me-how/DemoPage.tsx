import type { ReactNode } from 'react'
import Link from 'next/link'
import TrackedLink from '../recipes/TrackedLink'
import TryItFreeButton, { APP_STORE_URL } from '../components/TryItFreeButton'
import DemoVideo from './DemoVideo'

// Shared layout for the Chef Jen demonstration pages:
//   /show-me-how   — Watch Chef Jen Create a Recipe!
//   /cooking-tips  — Imagine Having a Personal Chef to Talk To!
// Headline + orange subheading, a compact video player, a closing message, and two
// next steps (Try It Free → App Store, Learn More → /myrecipe).

export { APP_STORE_URL }

const serif = 'Georgia, serif'
const sans = 'system-ui, -apple-system, sans-serif'

export type DemoPageProps = {
  /** Quiet header link back (e.g. to the MyRecipe homepage). */
  back: { href: string; label: string }
  title: ReactNode
  subtitle: ReactNode
  /** `inline`: plays in the page (no full screen); compact player, about 230px wide. */
  video: { src: string; poster: string; width: number; height: number; name: string; inline?: boolean }
  /** Optional bold line above the closing text (left out when the page has none). */
  closingTitle?: ReactNode
  closingText: ReactNode
  /** Show the closing text large, in the heading font (for a page with no closing title). */
  closingTextLarge?: boolean
  tryLabel: string
  learnLabel: string
  /** GA source_type for the two buttons. */
  source: string
  /** December 2026: end with Chef Jen's Kitchen (coming soon) instead of Try It Free (App Store) and
      Learn More (MyRecipe). Used by the Chef Jen pages; the MyRecipe feature pages leave it off. */
  kitchenComingSoon?: boolean
}

export default function DemoPage({ back, title, subtitle, video, closingTitle, closingText, closingTextLarge, tryLabel, learnLabel, source, kitchenComingSoon }: DemoPageProps) {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#FFFDF9', fontFamily: serif }}>

      {/* Header — same quiet header as Meet Chef Jen */}
      <div style={{ borderBottom: '1px solid #F0EBE3', padding: '9px 20px' }}>
        <Link href={back.href} style={{ textDecoration: 'none', fontFamily: sans, fontSize: 14, fontWeight: 600, color: '#A89990' }}>{back.label}</Link>
      </div>

      <main style={{ maxWidth: 720, margin: '0 auto', padding: '0 20px calc(96px + env(safe-area-inset-bottom))', textAlign: 'center' }}>
        <div style={{ padding: '12px 0 10px' }}>
          <h1 style={{ fontSize: 'clamp(26px, 6.5vw, 44px)', fontWeight: 700, color: '#2C1810', margin: '0 0 4px', lineHeight: 1.15 }}>
            {title}
          </h1>
          <p style={{ fontSize: 'clamp(16px, 4vw, 21px)', color: '#C8401A', margin: 0, fontStyle: 'italic' }}>
            {subtitle}
          </p>
        </div>

        {/* Player kept compact (under half the screen height) so the closing message and
            Try It Free show close behind it on an iPhone (incl. Facebook's browser — svh).
            Tapping play on an iPhone opens the full-screen player, which is the best way to
            watch a tall phone video; desktops play it in the page. */}
        <div style={{ width: video.inline
          ? `min(100%, 230px, calc(60svh * ${(video.width / video.height).toFixed(4)}))`
          : `min(100%, 180px, calc(34svh * ${(video.width / video.height).toFixed(4)}))`, margin: '0 auto' }}>
          <DemoVideo {...video} />
        </div>

        {/* Closing message */}
        <div style={{ padding: '14px 0 0' }}>
          {closingTitle && (
          <h2 style={{ fontSize: 'clamp(20px, 5vw, 30px)', fontWeight: 700, color: '#2C1810', margin: '0 0 6px', lineHeight: 1.2 }}>
            {closingTitle}
          </h2>
          )}
          <p style={closingTextLarge
            ? { fontSize: 'clamp(20px, 5vw, 30px)', fontWeight: 700, color: '#2C1810', margin: 0, lineHeight: 1.2 }
            : { fontFamily: sans, fontSize: 15, color: '#5C4A3A', margin: 0, lineHeight: 1.4 }}>
            {closingText}
          </p>
        </div>

        {/* Next steps, centered under the description: a compact Try It Free button,
            then a simple Learn More text link. Visual priority: Play → Try It Free → Learn More. */}
        {kitchenComingSoon ? (
        <div style={{ margin: '14px auto 0', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <p style={{ fontFamily: sans, fontSize: 13, fontWeight: 600, color: '#2C1810', margin: '0 0 6px', lineHeight: 1.3 }}>{tryLabel}</p>
          <p style={{ display: 'inline-block', margin: 0, padding: '11px 24px', borderRadius: 14, border: '2px solid #C8401A', color: '#C8401A', backgroundColor: '#FFFFFF', fontFamily: sans, fontSize: 17, fontWeight: 700 }}>
            Chef Jen&rsquo;s Kitchen &middot; Coming Soon
          </p>
          <p style={{ fontFamily: sans, fontSize: 13, color: '#78716C', margin: '16px 0 0', lineHeight: 1.3 }}>{learnLabel}</p>
          <TrackedLink
            href="/#how-it-works"
            event="kitchen_homepage_click"
            params={{ source_type: source, cta_location: 'demo_page' }}
            style={{ display: 'inline-block', color: '#C8401A', padding: '8px 12px', textDecoration: 'none', fontFamily: sans, fontSize: 16, fontWeight: 700 }}
          >
            See How It Works →
          </TrackedLink>
        </div>
        ) : (
        <div style={{ margin: '14px auto 0', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <p style={{ fontFamily: sans, fontSize: 13, fontWeight: 600, color: '#2C1810', margin: '0 0 6px', lineHeight: 1.3 }}>{tryLabel}</p>
          <TryItFreeButton source={source} style={{ display: 'inline-block', padding: '12px 30px', minHeight: 48, boxSizing: 'border-box' }} />
          <p style={{ fontFamily: sans, fontSize: 13, color: '#78716C', margin: '16px 0 0', lineHeight: 1.3 }}>{learnLabel}</p>
          <TrackedLink
            href="/myrecipe"
            event="learn_more_click"
            params={{ source_type: source }}
            style={{ display: 'inline-block', color: '#C8401A', padding: '8px 12px', textDecoration: 'none', fontFamily: sans, fontSize: 16, fontWeight: 700 }}
          >
            Learn More →
          </TrackedLink>
        </div>
        )}
      </main>

      <div style={{ padding: '24px', textAlign: 'center', borderTop: '1px solid #F0EBE3' }}>
        <p style={{ fontFamily: sans, fontSize: 12, color: '#A89990', margin: 0 }}>
          © 2026 MyCompanionApps &nbsp;·&nbsp;
          <Link href="/privacy" style={{ color: '#A89990', textDecoration: 'none' }}>Privacy</Link>
          &nbsp;·&nbsp;
          <Link href="/terms" style={{ color: '#A89990', textDecoration: 'none' }}>Terms</Link>
        </p>
      </div>
    </div>
  )
}
