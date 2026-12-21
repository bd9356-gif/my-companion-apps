// Compact "Coming Soon" banner for the Recipes and Cooking Tips pages (Dec 2026).
// One component on both pages: change the words or the link here for the grand opening.
// The whole banner is one link to the homepage.

import Link from 'next/link'

export const COMING_SOON = {
  heading: 'Coming Soon \u2014 Chef Jen\u2019s Kitchen',
  line: 'Come explore the future of home cooking \u2192',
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
    </Link>
  )
}
