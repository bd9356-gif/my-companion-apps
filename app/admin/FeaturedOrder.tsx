'use client'

// /admin — Featured Recipe Order (Dec 2026). Pick published recipes to show first on the Recipe
// Collection, drag them into order (finger on iPhone/iPad, mouse on desktop) and Save Order.
// Removing one here only un-features it; it stays in the collection. Saved through
// /api/admin/featured; the public page reads it live (no redeploy).

import { useEffect, useMemo, useRef, useState } from 'react'
import type { Session } from '@supabase/supabase-js'

type Recipe = { id: string; title: string | null; photo_url: string | null; published: boolean }

const ACCENT = '#C8401A'
const card: React.CSSProperties = { backgroundColor: 'white', border: '1px solid #E7E5E4', borderRadius: 14 }

function Thumb({ url }: { url: string | null }) {
  return url && url.startsWith('http')
    // eslint-disable-next-line @next/next/no-img-element
    ? <img src={url} alt="" draggable={false} style={{ width: 44, height: 44, borderRadius: 8, objectFit: 'cover', flexShrink: 0 }} />
    : <div style={{ width: 44, height: 44, borderRadius: 8, backgroundColor: '#F5F5F4', flexShrink: 0 }} />
}

export default function FeaturedOrder({ session, recipes }: { session: Session; recipes: Recipe[] }) {
  const [order, setOrder] = useState<string[]>([])
  const [savedOrder, setSavedOrder] = useState<string[]>([])
  const [ready, setReady] = useState(true)
  const [status, setStatus] = useState('')
  const [saving, setSaving] = useState(false)
  const [filter, setFilter] = useState('')
  const [dragId, setDragId] = useState<string | null>(null)
  const rowRefs = useRef(new Map<string, HTMLDivElement>())

  const byId = useMemo(() => new Map(recipes.map((r) => [r.id, r])), [recipes])
  const published = useMemo(() => recipes.filter((r) => r.published), [recipes])

  useEffect(() => {
    let alive = true
    fetch('/api/admin/featured', { headers: { Authorization: `Bearer ${session.access_token}` }, cache: 'no-store' })
      .then((r) => r.json())
      .then((json) => {
        if (!alive) return
        const ids: string[] = json.featured || []
        setOrder(ids); setSavedOrder(ids); setReady(json.ready !== false)
      })
      .catch(() => alive && setStatus('Could not load the featured order.'))
    return () => { alive = false }
  }, [session])

  // Only published recipes can be featured; drop any that were switched off since.
  const featured = order.filter((id) => byId.get(id)?.published)
  const changed = featured.join() !== savedOrder.filter((id) => byId.get(id)?.published).join() || featured.length !== savedOrder.length
  const available = published
    .filter((r) => !featured.includes(r.id))
    .filter((r) => !filter || (r.title || '').toLowerCase().includes(filter.toLowerCase()))
    .sort((a, b) => (a.title || '').localeCompare(b.title || ''))

  function add(id: string) { setStatus(''); setOrder([...featured, id]) }
  function remove(id: string) { setStatus(''); setOrder(featured.filter((x) => x !== id)) }

  // Drag: press the handle, move; the row moves to wherever the finger/pointer is.
  function onHandleDown(e: React.PointerEvent, id: string) {
    e.preventDefault()
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    setDragId(id); setStatus('')
  }
  function onHandleMove(e: React.PointerEvent) {
    if (!dragId) return
    const y = e.clientY
    const ids = featured
    let target = ids.length - 1
    for (let i = 0; i < ids.length; i++) {
      const el = rowRefs.current.get(ids[i])
      if (!el) continue
      const r = el.getBoundingClientRect()
      if (y < r.top + r.height / 2) { target = i; break }
    }
    const from = ids.indexOf(dragId)
    if (from === -1 || from === target) return
    const next = ids.filter((x) => x !== dragId)
    next.splice(target, 0, dragId)
    setOrder(next)
  }
  function onHandleUp() { setDragId(null) }

  async function saveOrder() {
    setSaving(true); setStatus('')
    const res = await fetch('/api/admin/featured', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${session.access_token}` },
      body: JSON.stringify({ ids: featured }),
    })
    const json = await res.json().catch(() => ({}))
    setSaving(false)
    if (!res.ok) { setStatus(json.error || `Error ${res.status}`); return }
    setSavedOrder(json.featured || featured); setOrder(json.featured || featured)
    setStatus('Saved — the Recipe Collection shows this order now.')
  }

  return (
    <div style={{ marginBottom: 32 }}>
      <h2 style={{ fontSize: 18, margin: '8px 0 4px' }}>Featured Recipe Order</h2>
      <p style={{ color: '#78716C', fontSize: 13, margin: '0 0 10px' }}>
        These show first on the Recipe Collection, in this order. Drag ☰ to rearrange. ✕ removes a recipe from Featured only.
      </p>

      {!ready && (
        <div style={{ ...card, borderColor: '#FCD34D', backgroundColor: '#FFFBEB', color: '#92400E', padding: '10px 14px', fontSize: 14, marginBottom: 12 }}>
          Run supabase/003_featured_recipe_order.sql in Supabase once to turn this on.
        </div>
      )}

      {/* Featured, in order */}
      <div style={{ ...card, overflow: 'hidden', marginBottom: 12 }}>
        {featured.length === 0 && <div style={{ padding: 16, color: '#78716C', fontSize: 14 }}>No featured recipes — the collection shows in its normal order. Tap + Feature below to add one.</div>}
        {featured.map((id, i) => {
          const r = byId.get(id)!
          const dragging = dragId === id
          return (
            <div key={id} ref={(el) => { if (el) rowRefs.current.set(id, el); else rowRefs.current.delete(id) }}
              style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', borderTop: i ? '1px solid #F5F5F4' : 'none', backgroundColor: dragging ? '#FEF3E8' : 'white', boxShadow: dragging ? '0 4px 14px rgba(0,0,0,0.12)' : 'none', position: 'relative', zIndex: dragging ? 1 : 0 }}>
              <button type="button" aria-label={`Drag ${r.title || 'recipe'}`}
                onPointerDown={(e) => onHandleDown(e, id)} onPointerMove={onHandleMove} onPointerUp={onHandleUp} onPointerCancel={onHandleUp}
                style={{ width: 44, height: 44, flexShrink: 0, border: 'none', background: 'transparent', fontSize: 22, color: '#78716C', cursor: dragging ? 'grabbing' : 'grab', touchAction: 'none', userSelect: 'none' }}>☰</button>
              <span style={{ width: 22, textAlign: 'right', fontWeight: 700, color: ACCENT, fontSize: 15, flexShrink: 0 }}>{i + 1}</span>
              <Thumb url={r.photo_url} />
              <div style={{ flex: 1, minWidth: 0, fontWeight: 600, fontSize: 15, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.title || 'Untitled'}</div>
              <button type="button" onClick={() => remove(id)} aria-label={`Remove ${r.title || 'recipe'} from Featured`}
                style={{ width: 40, height: 40, flexShrink: 0, border: '1px solid #E7E5E4', borderRadius: 10, background: 'white', color: '#78716C', fontSize: 16, cursor: 'pointer' }}>✕</button>
            </div>
          )
        })}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 16 }}>
        <button type="button" onClick={saveOrder} disabled={!ready || saving || !changed}
          style={{ padding: '12px 22px', fontSize: 15, fontWeight: 700, color: 'white', backgroundColor: ACCENT, border: 'none', borderRadius: 10, cursor: !ready || saving || !changed ? 'not-allowed' : 'pointer', opacity: !ready || saving || !changed ? 0.5 : 1 }}>
          {saving ? 'Saving…' : 'Save Order'}
        </button>
        {changed && !saving && <span style={{ fontSize: 13, color: '#92400E' }}>Unsaved changes</span>}
        {status && <span style={{ fontSize: 13, color: status.startsWith('Saved') ? '#15803D' : '#B91C1C' }}>{status}</span>}
      </div>

      {/* Published recipes not yet featured */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
        <div style={{ fontWeight: 600, fontSize: 14, color: '#57534E' }}>Add to Featured</div>
        <input placeholder="Find a recipe…" value={filter} onChange={(e) => setFilter(e.target.value)}
          style={{ flex: '1 1 160px', padding: '8px 10px', fontSize: 15, border: '1px solid #D6D3D1', borderRadius: 10 }} />
      </div>
      <div style={{ ...card, overflow: 'auto', maxHeight: 340 }}>
        {available.length === 0 && <div style={{ padding: 14, color: '#78716C', fontSize: 14 }}>{published.length ? 'Nothing else to add.' : 'No published recipes yet.'}</div>}
        {available.map((r, i) => (
          <div key={r.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', borderTop: i ? '1px solid #F5F5F4' : 'none' }}>
            <Thumb url={r.photo_url} />
            <div style={{ flex: 1, minWidth: 0, fontSize: 15, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.title || 'Untitled'}</div>
            <button type="button" onClick={() => add(r.id)} disabled={!ready}
              style={{ padding: '8px 12px', fontSize: 14, fontWeight: 600, border: `1px solid ${ACCENT}`, color: ACCENT, background: 'white', borderRadius: 10, cursor: ready ? 'pointer' : 'not-allowed', flexShrink: 0 }}>+ Feature</button>
          </div>
        ))}
      </div>
    </div>
  )
}
