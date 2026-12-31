'use client'

// One invitation after a recipe or Chef Jen tip: what the visitor came for comes first; then one
// button, one destination. December 2026: it points to the home page, which introduces
// Chef Jen's Kitchen (now on the App Store, Jan 2027), instead of the MyRecipe Companion product page.
// GA4: kitchen_homepage_click (was myrecipe_homepage_click) with cta_location
// more_than_recipes_footer, the page type (source_type) and the recipe slug or tip title.

import Link from 'next/link'
import { trackEvent } from '@/lib/community'

const sans = 'system-ui, sans-serif'

export default function MoreThanRecipesInvite({ sourceType, params = {} }: { sourceType: string; params?: Record<string, string> }) {
  const onClick = () =>
    trackEvent('kitchen_homepage_click', {
      cta_location: 'more_than_recipes_footer',
      source_type: sourceType,
      source_page: window.location.pathname,
      destination_url: 'https://mycompanionapps.com/',
      transport_type: 'beacon',
      ...params,
    })

  return (
    <footer style={{ marginTop: 16, paddingTop: 32, borderTop: '1px solid #F0EBE3', textAlign: 'center' }}>
      {/* Button first, then the one supporting line (Nov 2026). The label may wrap to two
          balanced lines on a phone; "for You →" always stays together. */}
      <Link
        href="/"
        onClick={onClick}
        style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', maxWidth: '100%', minHeight: 52, boxSizing: 'border-box', padding: '12px 20px', borderRadius: 14, backgroundColor: '#C8401A', color: '#FFFFFF', textDecoration: 'none', fontFamily: sans, fontSize: 17, lineHeight: 1.35, fontWeight: 700, textWrap: 'balance', boxShadow: '0 4px 14px rgba(200,64,26,0.3)' }}
      >
        Meet Chef Jen&rsquo;s Kitchen&nbsp;→
      </Link>
      <p style={{ fontFamily: sans, fontSize: 16, color: '#5C4A3A', lineHeight: 1.6, maxWidth: 440, margin: '16px auto 0' }}>
        Just imagine what you and Chef Jen could create together.
      </p>
    </footer>
  )
}
