'use client'

// /admin/kitchen-pictures — one-time move (December 29, 2026): give each MyRecipe recipe that still
// uses a Chef Jen's Kitchen picture its own copy in MyRecipe storage. Test one first, then all.
// Sign in on /admin first (same browser). Nothing is deleted; Kitchen's files are left untouched.

import { useCallback, useEffect, useState } from 'react'
import { createClient, type Session } from '@supabase/supabase-js'
import { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, ADMIN_EMAIL } from '@/lib/publishing'

const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: { persistSession: true, detectSessionInUrl: true, flowType: 'implicit' },
})

type Row = { id: string; title: string | null; photo_url: string; published: boolean; web_featured_rank: number | null }
type Result = { id: string; title: string | null; published: boolean; ok: boolean; new_url?: string; error?: string }

const font = 'system-ui, -apple-system, sans-serif'
const ACCENT = '#C8401A'
const btn = { border: 'none', borderRadius: 10, padding: '8px 14px', color: 'white', fontWeight: 600, cursor: 'pointer' } as const

export default function KitchenPicturesPage() {
  const [session, setSession] = useState<Session | null>(null)
  const [rows, setRows] = useState<Row[] | null>(null)
  const [results, setResults] = useState<Result[]>([])
  const [busy, setBusy] = useState('')
  const [error, setError] = useState('')

  const load = useCallback(async (s: Session | null) => {
    if (!s) return
    const res = await fetch('/api/admin/kitchen-pictures', { headers: { Authorization: `Bearer ${s.access_token}` }, cache: 'no-store' })
    const json = await res.json().catch(() => ({}))
    if (!res.ok) setError(json.error || `Error ${res.status}`)
    else { setError(''); setRows(json.recipes || []) }
  }, [])

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => { setSession(data.session); load(data.session) })
  }, [load])

  async function copy(body: { id?: string; all?: boolean }) {
    if (!session) return
    if (body.all && !window.confirm(`Copy the pictures of all ${rows?.length ?? 0} recipes into MyRecipe storage?`)) return
    setBusy(body.id || 'all'); setError('')
    const res = await fetch('/api/admin/kitchen-pictures', {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${session.access_token}` },
      body: JSON.stringify(body),
    })
    const json = await res.json().catch(() => ({}))
    if (!res.ok) setError(json.error || `Error ${res.status}`)
    else setResults((r) => [...(json.results || []), ...r])
    setBusy('')
    await load(session)
  }

  const isAdmin = (session?.user?.email || '').toLowerCase() === ADMIN_EMAIL
  return (
    <main style={{ fontFamily: font, maxWidth: 820, margin: '0 auto', padding: 24, color: '#1C1917' }}>
      <h1 style={{ fontSize: 24, fontWeight: 800 }}>Kitchen pictures → MyRecipe storage</h1>
      <p style={{ color: '#57534E', fontSize: 14 }}>
        These MyRecipe recipes still show a picture stored by Chef Jen’s Kitchen. Copying gives each one its own
        picture in MyRecipe storage. Recipe links stay the same; Kitchen’s files are not deleted or changed.
        Test one first, check it, then copy the rest.
      </p>
      {!session && <p>Sign in on <a href="/admin" style={{ color: ACCENT }}>/admin</a> first, then come back.</p>}
      {session && !isAdmin && <p>This page is for the site admin only.</p>}
      {error && <p style={{ color: '#B42318', fontWeight: 600 }}>{error}</p>}

      {results.length > 0 && (
        <section style={{ margin: '16px 0', padding: 12, border: '1px solid #E7E5E4', borderRadius: 12 }}>
          <h2 style={{ fontSize: 16, fontWeight: 700, marginTop: 0 }}>Results</h2>
          {results.map((r, i) => (
            <div key={`${r.id}-${i}`} style={{ fontSize: 14, padding: '6px 0', borderTop: i ? '1px solid #F5F5F4' : 'none' }}>
              <strong style={{ color: r.ok ? '#15803D' : '#B42318' }}>{r.ok ? 'Copied' : 'Not copied'}</strong>{' — '}{r.title || r.id}
              {r.ok ? (
                <> · <a href={`https://recipe.mycompanionapps.com/share/${r.id}`} target="_blank" rel="noreferrer" style={{ color: ACCENT }}>recipe page</a>
                  {' · '}<a href={`/api/og/recipe/${r.id}?v=${Date.now()}`} target="_blank" rel="noreferrer" style={{ color: ACCENT }}>Facebook card</a>
                  {' · '}<a href={`/api/og/recipe/${r.id}/tall?v=${Date.now()}`} target="_blank" rel="noreferrer" style={{ color: ACCENT }}>Pinterest image</a>
                  {' · '}<a href={r.new_url} target="_blank" rel="noreferrer" style={{ color: ACCENT }}>new picture</a></>
              ) : <span style={{ color: '#B42318' }}> · {r.error} (left as it was)</span>}
            </div>
          ))}
        </section>
      )}

      {isAdmin && rows && (
        <>
          <p style={{ fontWeight: 600 }}>{rows.length === 0 ? 'No recipes use a Kitchen picture. Nothing to move.' : `${rows.length} recipe${rows.length === 1 ? '' : 's'} still use a Kitchen picture.`}</p>
          {rows.length > 0 && (
            <button type="button" style={{ ...btn, background: ACCENT, opacity: busy ? 0.5 : 1 }} disabled={!!busy} onClick={() => copy({ all: true })}>
              {busy === 'all' ? 'Copying…' : 'Copy all'}
            </button>
          )}
          <ul style={{ listStyle: 'none', padding: 0, marginTop: 16 }}>
            {rows.map((r) => (
              <li key={r.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 0', borderTop: '1px solid #F5F5F4' }}>
                <img src={r.photo_url} alt="" style={{ width: 48, height: 48, borderRadius: 8, objectFit: 'cover' }} />
                <div style={{ flex: 1, fontSize: 14 }}>
                  <div style={{ fontWeight: 600 }}>{r.title || r.id}</div>
                  <div style={{ color: '#78716C' }}>{r.published ? 'Published' : 'Not published'}{r.web_featured_rank != null ? ` · Featured #${r.web_featured_rank}` : ''}</div>
                </div>
                <button type="button" style={{ ...btn, background: '#16A34A', opacity: busy ? 0.5 : 1 }} disabled={!!busy} onClick={() => copy({ id: r.id })}>
                  {busy === r.id ? 'Copying…' : 'Copy this one'}
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </main>
  )
}
