'use client'
// After Chef Jen's answer on a Featured Question page (Dec 2026): the website's invitation to
// Chef Jen's Kitchen, in its own cream box below a divider so visitors can see it is not part of
// her answer. Replaces the "Meet Chef Jen's Kitchen" button on question pages only (recipe pages
// keep it). GA4: same event as before — kitchen_homepage_click (cta_location
// more_than_recipes_footer, source_type chef_jen_tip, tip_title).

import Link from 'next/link'
import { trackEvent } from '@/lib/community'

const sans = 'system-ui, sans-serif'

export default function TipFooter({ tipTitle }: { tipTitle: string }) {
  const onClick = () =>
    trackEvent('kitchen_homepage_click', {
      cta_location: 'more_than_recipes_footer',
      source_type: 'chef_jen_tip',
      source_page: window.location.pathname,
      destination_url: 'https://mycompanionapps.com/',
      transport_type: 'beacon',
      tip_title: tipTitle,
    })

  return (
    <footer style={{ marginTop: 16, paddingTop: 32, borderTop: '1px solid #F0EBE3' }}>
      <div style={{ backgroundColor: '#FFF8EF', border: '1.5px solid #E8590C', borderRadius: 16, padding: '22px 22px 20px', textAlign: 'center', fontFamily: sans }}>
        <p style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: 21, fontWeight: 700, color: '#2C1810', margin: '0 0 10px', lineHeight: 1.3 }}>
          Imagine if you could continue the conversation&hellip;
        </p>
        <p style={{ fontSize: 16, color: '#5C4A3A', margin: '0 0 10px', lineHeight: 1.55 }}>
          Ask another question. Explore an idea. Even create a recipe together.
        </p>
        <p style={{ fontSize: 16, fontWeight: 700, color: '#2C1810', margin: '0 0 4px', lineHeight: 1.5 }}>
          That&rsquo;s Chef Jen&rsquo;s Kitchen.
        </p>
        <p style={{ fontSize: 16, color: '#5C4A3A', margin: '0 0 18px', lineHeight: 1.5 }}>
          Don&rsquo;t just ask a question. Have a conversation.
        </p>
        <Link
          href="/"
          onClick={onClick}
          style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', maxWidth: '100%', minHeight: 50, boxSizing: 'border-box', padding: '12px 20px', borderRadius: 14, backgroundColor: '#C8401A', color: '#FFFFFF', textDecoration: 'none', fontSize: 16, lineHeight: 1.35, fontWeight: 700, textWrap: 'balance', boxShadow: '0 4px 14px rgba(200,64,26,0.25)' }}
        >
          Coming Soon &mdash; Explore Chef Jen&rsquo;s Kitchen&nbsp;&rarr;
        </Link>
      </div>
    </footer>
  )
}
