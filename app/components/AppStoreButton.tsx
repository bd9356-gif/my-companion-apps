'use client'
// Chef Jen's Kitchen — Download on the App Store (launch, Jan 2027). One place for the App Store
// link. GA4: app_store_click with cta_location (marked as a key event in GA4).
// iPhone only: the Kitchen web app isn't available yet, so this never mentions the web.

import { trackEvent } from '@/lib/community'

export const KITCHEN_APP_STORE_URL = 'https://apps.apple.com/app/chef-jens-kitchen/id6847881687'

export default function AppStoreButton({ location, style }: { location: string; style?: React.CSSProperties }) {
  return (
    <a
      href={KITCHEN_APP_STORE_URL}
      onClick={() => trackEvent('app_store_click', { cta_location: location, app: 'chef_jens_kitchen', transport_type: 'beacon' })}
      aria-label="Download Chef Jen’s Kitchen on the App Store"
      style={{ display: 'inline-flex', alignItems: 'center', gap: 12, backgroundColor: '#1C1C1E', color: '#FFFDF9', padding: '12px 24px', borderRadius: 14, textDecoration: 'none', ...style }}
    >
      <svg width="26" height="26" viewBox="0 0 24 24" fill="white" aria-hidden="true"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/></svg>
      <span style={{ textAlign: 'left', fontFamily: 'system-ui, sans-serif' }}>
        <span style={{ display: 'block', fontSize: 9, opacity: 0.7, letterSpacing: '0.06em' }}>DOWNLOAD ON THE</span>
        <span style={{ display: 'block', fontSize: 18, fontWeight: 700, lineHeight: 1.1 }}>App Store</span>
      </span>
    </a>
  )
}
