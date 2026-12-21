'use client'
// TEMPORARY — Pinterest proof of concept: shows what will be sent and opens Pinterest.

import { useState } from 'react'

const sans = 'system-ui, -apple-system, sans-serif'
const box: React.CSSProperties = { backgroundColor: 'white', border: '1px solid #E7E5E4', borderRadius: 14, padding: 14, marginBottom: 14 }
const label: React.CSSProperties = { fontSize: 12, fontWeight: 700, color: '#78716C', textTransform: 'uppercase', letterSpacing: '0.04em', margin: '0 0 6px' }

function CopyRow({ name, text }: { name: string; text: string }) {
  const [copied, setCopied] = useState(false)
  async function copy() {
    try { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 2000) } catch { /* ignore */ }
  }
  return (
    <div style={box}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
        <p style={label}>{name}</p>
        <button type="button" onClick={copy} style={{ padding: '6px 12px', fontSize: 14, fontWeight: 600, border: '1px solid #C8401A', color: '#C8401A', background: 'white', borderRadius: 10 }}>
          {copied ? 'Copied ✓' : 'Copy'}
        </button>
      </div>
      <p style={{ margin: '6px 0 0', fontSize: 15, lineHeight: 1.5, color: '#2C1810', wordBreak: 'break-word' }}>{text}</p>
    </div>
  )
}

export default function PinTestPanel(p: {
  recipeTitle: string; title: string; description: string; keywords: string[]; media: string; url: string; pinLink: string
  others: { slug: string; title: string }[]
}) {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#FAFAF9', fontFamily: sans, color: '#2C1810' }}>
      <div style={{ maxWidth: 560, margin: '0 auto', padding: '18px 16px 40px' }}>
        <p style={{ fontSize: 12, color: '#92400E', backgroundColor: '#FFFBEB', border: '1px solid #FCD34D', borderRadius: 10, padding: '8px 12px', margin: '0 0 14px' }}>
          Temporary test page — preview only. Nothing here changes any recipe.
        </p>
        <h1 style={{ fontSize: 22, margin: '0 0 4px' }}>Test Pinterest Share</h1>
        <p style={{ fontSize: 14, color: '#78716C', margin: '0 0 16px' }}>{p.recipeTitle}</p>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={p.media} alt="" style={{ display: 'block', width: '60%', maxWidth: 260, aspectRatio: '2 / 3', objectFit: 'cover', borderRadius: 12, margin: '0 auto 16px', boxShadow: '0 4px 14px rgba(0,0,0,0.12)' }} />

        <a href={p.pinLink} target="_blank" rel="noopener noreferrer"
          style={{ display: 'block', textAlign: 'center', padding: '15px 18px', borderRadius: 14, backgroundColor: '#E60023', color: 'white', fontSize: 17, fontWeight: 700, textDecoration: 'none', marginBottom: 8 }}>
          Open in Pinterest →
        </a>
        <p style={{ fontSize: 13, color: '#78716C', margin: '0 0 18px', textAlign: 'center' }}>
          Tip: tap Copy on the title first, in case Pinterest doesn’t fill it in.
        </p>

        <CopyRow name="Pin title (copy and paste)" text={p.title} />
        <CopyRow name="Description (sent automatically)" text={p.description} />
        <div style={box}>
          <p style={label}>Keywords used</p>
          <p style={{ margin: 0, fontSize: 15 }}>{p.keywords.join(' · ')}</p>
        </div>
        <CopyRow name="Destination link (sent automatically)" text={p.url} />
        <CopyRow name="Picture (sent automatically)" text={p.media} />

        <details style={{ marginTop: 8 }}>
          <summary style={{ fontSize: 14, color: '#C8401A', cursor: 'pointer' }}>Try a different recipe</summary>
          <ul style={{ paddingLeft: 18, fontSize: 14, lineHeight: 1.8 }}>
            {p.others.map((o) => <li key={o.slug}><a href={`?slug=${o.slug}`} style={{ color: '#2C1810' }}>{o.title}</a></li>)}
          </ul>
        </details>
      </div>
    </div>
  )
}
