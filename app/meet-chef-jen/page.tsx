import type { Metadata } from 'next'
import Link from 'next/link'
import TrackedLink from '../recipes/TrackedLink'
import DemoVideo from '../show-me-how/DemoVideo'

// Meet Chef Jen (Nov 2026): a short welcome, the Meet Chef Jen video
// (full screen on phones), then the visitor's two choices and Explore More Than Recipes.
// Simple. Helpful. Human. — an introduction, not a feature tour.

const TITLE = 'Meet Chef Jen — Your AI Cooking Companion | Chef Jen’s Kitchen'
const DESCRIPTION = 'Meet Chef Jen, your personal AI cooking companion. Ask questions, share cooking ideas, and discover how a simple conversation can help in your kitchen.'
const OG_IMAGE = { url: '/meet-chef-jen-og.jpg', width: 1200, height: 630, alt: 'Meet Chef Jen — Your AI Cooking Companion' }

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: 'Meet Chef Jen — Your AI Cooking Companion',
    description: DESCRIPTION,
    images: [OG_IMAGE],
    type: 'website',
    siteName: 'Chef Jen’s Kitchen',
  },
  twitter: { card: 'summary_large_image', title: 'Meet Chef Jen — Your AI Cooking Companion', description: DESCRIPTION, images: [OG_IMAGE.url] },
}

// Dec 27, 2026: the new introduction, 01-jen-intro.mp4 (25 s); its opening frame — the Chef Jen
// logo in the kitchen — is the picture before play. The play button sits low, over the counter,
// clear of the logo and of Chef Jen's face and words. The GA4 video name stays meet_chef_jen so
// reports continue. (The previous video, meet-chef-jen.mp4, is kept but no longer used.)
// GA4: demo_page_view, demo_video_play and demo_video_complete with video = meet_chef_jen.
const VIDEO = { src: '/videos/01-jen-intro.mp4', poster: '/videos/01-jen-intro-poster.jpg', width: 720, height: 1278, name: 'meet_chef_jen' }

const serif = 'Georgia, serif'
const sans = 'system-ui, -apple-system, sans-serif'

// Dec 27: the visitor's next step is Discover Chef Jen's Kitchen (the home page's introduction
// video), then Explore Creations. Show Me How (/show-me-how) is no longer linked from here; the
// page itself is kept so earlier links still work.
const choiceButton: React.CSSProperties = {
  flex: '1 1 240px', maxWidth: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: sans, fontSize: 15, fontWeight: 700,
  color: '#C8401A', backgroundColor: '#FFFFFF', textDecoration: 'none', border: '2px solid #C8401A', borderRadius: 12, padding: '12px 10px',
}

export default function MeetChefJenPage() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#FFFDF9', fontFamily: serif }}>

      {/* Header */}
      <div style={{ borderBottom: '1px solid #F0EBE3', padding: '9px 20px' }}>
        <Link href="/" style={{ textDecoration: 'none', fontFamily: sans, fontSize: 14, fontWeight: 600, color: '#A89990' }}>Chef Jen&rsquo;s Kitchen</Link>
      </div>

      <main style={{ maxWidth: 720, margin: '0 auto', padding: '0 20px 72px' }}>

        {/* Welcome: heading and one short line — the video tells the story (it opens with the
            Chef Jen AI logo, so the page doesn't repeat it above) */}
        <div style={{ textAlign: 'center', padding: '16px 0 0' }}>
          <h1 style={{ fontSize: 'clamp(28px, 7vw, 44px)', fontWeight: 700, color: '#2C1810', margin: 0, lineHeight: 1.15 }}>
            Meet Chef Jen
          </h1>
          <p style={{ fontFamily: sans, fontSize: 'clamp(16px, 4.2vw, 19px)', color: '#5C4A3A', maxWidth: 460, margin: '6px auto 0', lineHeight: 1.45 }}>
            Your AI cooking companion.<br />Someone you can talk to about anything&nbsp;cooking.
          </p>
        </div>

        {/* The video, then the two choices. Tapping Play on a phone or small tablet opens the
            full-screen player (same as the other Chef Jen videos), and it returns to the page when
            the video ends; desktops play it in the page. Never plays automatically. */}
        <section style={{ padding: '16px 0 0', textAlign: 'center' }}>
          {/* Large but sized to the screen height; never cropped (the box is the video's own shape). */}
          <div style={{ width: `min(100%, 320px, max(230px, calc((100svh - 300px) * ${(VIDEO.width / VIDEO.height).toFixed(4)})))`, margin: '0 auto' }}>
            <DemoVideo {...VIDEO} playTop="77%" resetOnEnd />
          </div>
          {/* The two next-step choices, set apart from the video */}
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 10, marginTop: 26 }}>
            {/* GA4: kitchen_discover_click (new) and recipe_collection_click (as before) */}
            <TrackedLink href="/#discover" event="kitchen_discover_click" params={{ source_type: 'meet_chef_jen', cta_location: 'below_video' }}
              style={{ ...choiceButton, color: '#FFFFFF', backgroundColor: '#C8401A' }}>
              Discover Chef Jen&rsquo;s Kitchen →
            </TrackedLink>
            <TrackedLink href="/recipes" event="recipe_collection_click" params={{ source_type: 'meet_chef_jen' }} style={choiceButton}>
              Explore Creations →
            </TrackedLink>
          </div>

          <p style={{ fontFamily: sans, fontSize: 14, color: '#78716C', margin: '18px 0 0' }}>
            Chef Jen&rsquo;s Kitchen is coming soon to iPhone and the web.
          </p>
        </section>

      </main>

      {/* Footer */}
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
