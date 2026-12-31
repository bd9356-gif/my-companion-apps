'use client'
// Send to Recipe App (Jan 2027) — on every public recipe page. Opens the phone's own share menu with
// ONLY the recipe's clean permanent address (mycompanionapps.com/recipes/<name> — no Facebook
// tracking codes or redirect wrappers), so recipe apps (Mela and others) appear and import the
// recipe the same way wherever the page was opened (Safari, Facebook, Pinterest…).
// Same approach as Chef Jen's Kitchen's Send to Recipe App: the link only, share menu on phones and
// tablets; on computers the link is copied to paste into a recipe app's import.
// GA4: recipe_send_to_app (method share | copy), with the recipe's address.

import { useState } from 'react'
import { trackEvent } from '@/lib/community'

const sans = 'system-ui, -apple-system, sans-serif'

export default function SendToRecipeApp({ url, slug }: { url: string; slug: string }) {
  const [note, setNote] = useState<string | null>(null)
  const [manual, setManual] = useState(false)

  function send() {
    setNote(null); setManual(false)
    const touch = typeof window !== 'undefined' && window.matchMedia?.('(pointer: coarse)').matches
    const canShare = typeof navigator !== 'undefined' && !!navigator.share && (navigator.canShare?.({ url }) ?? true)
    if (touch && canShare) {
      // straight from the tap: the share menu with just the link
      navigator.share({ url }).then(
        () => trackEvent('recipe_send_to_app', { method: 'share', recipe_slug: slug }),
        () => {},
      )
      return
    }
    const copied = () => { trackEvent('recipe_send_to_app', { method: 'copy', recipe_slug: slug }); setNote('Link copied — paste it into your recipe app’s import.') }
    try {
      navigator.clipboard.writeText(url).then(copied, () => setManual(true))
    } catch { setManual(true) }
  }

  return (
    <div style={{ textAlign: 'center', margin: '0 0 20px' }}>
      <button type="button" onClick={send}
        style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, minHeight: 48, padding: '11px 22px', borderRadius: 14, border: '2px solid #EA580C', backgroundColor: 'white', color: '#C2410C', fontFamily: sans, fontSize: 16, fontWeight: 700, cursor: 'pointer' }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3v12" /><path d="m7 8 5-5 5 5" /><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" /></svg>
        Send to Recipe App
      </button>
      {note && <p style={{ fontFamily: sans, fontSize: 13, color: '#15803D', margin: '8px 0 0' }}>{note}</p>}
      {manual && (
        <p style={{ fontFamily: sans, fontSize: 13, color: '#4B5563', margin: '8px auto 0', maxWidth: 420, wordBreak: 'break-all' }}>
          Copy this link into your recipe app’s import:<br /><strong>{url}</strong>
        </p>
      )}
    </div>
  )
}
