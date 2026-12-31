// Chef Jen's Kitchen panel for the Featured Recipes and Featured Questions pages and every recipe
// page. Launched (Jan 2027): was "Coming Soon — Chef Jen's Kitchen / Come explore the future of
// home cooking". One component: change the words or the link here. The whole panel is one link to
// the home page, which has the App Store button. (File name kept so nothing else changes.)

import Link from 'next/link'

export const COMING_SOON = {
  heading: 'Chef Jen\u2019s Kitchen',
  line: 'Just imagine what you and Chef Jen could create together.',
  action: 'Discover Chef Jen\u2019s Kitchen \u2192',
  href: '/',
}

export default function ComingSoonBanner({ style }: { style?: React.CSSProperties }) {
  return (
    <Link
      href={COMING_SOON.href}
      style={{
        display: 'block', maxWidth: 440, margin: '14px auto 0', padding: '10px 18px',
        backgroundColor: '#FFF8EF', border: '1.5px solid #E8590C', borderRadius: 14,
        textDecoration: 'none', textAlign: 'center', fontFamily: 'system-ui, sans-serif',
        boxShadow: '0 2px 8px rgba(200,64,26,0.08)', ...style,
      }}
    >
      <span style={{ display: 'block', fontSize: 17, fontWeight: 800, color: '#C8401A', lineHeight: 1.3 }}>{COMING_SOON.heading}</span>
      <span style={{ display: 'block', fontSize: 14, color: '#57534E', marginTop: 2, lineHeight: 1.4 }}>{COMING_SOON.line}</span>
      <span style={{ display: 'block', fontSize: 15, fontWeight: 700, color: '#C8401A', marginTop: 6, lineHeight: 1.3 }}>{COMING_SOON.action}</span>
    </Link>
  )
}
