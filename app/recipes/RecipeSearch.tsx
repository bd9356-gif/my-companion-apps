'use client'

// Recipe Collection search (Dec 2026). A search box under the page heading; as the visitor types,
// the Featured and collection sections are replaced by the recipes whose names match (partial
// words, any capitalization, every word typed must appear). Clearing it (✕ or emptying the box)
// brings the normal collection back. Searches the same published recipes the page shows.
// GA4: recipe_search { search_term, results_count } — once the visitor pauses typing, presses
// Enter/leaves the box, or opens a result; never on every keystroke, never twice for one term.

import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { RecipeCard, type RecipeCardData } from './RecipeCard'

const PAUSE_MS = 1500

/** Lower case, accents removed (Purée → puree), dashes and odd spaces as plain spaces. */
function norm(s: string) {
  return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[‐-―\-  ]/g, ' ').replace(/\s+/g, ' ').trim()
}

function sendSearch(term: string, count: number, beacon = false) {
  const g = (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag
  if (typeof g === 'function') g('event', 'recipe_search', { search_term: term.slice(0, 100), results_count: count, ...(beacon ? { transport_type: 'beacon' } : {}) })
}

export default function RecipeSearch({ recipes, children }: { recipes: RecipeCardData[]; children: ReactNode }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const lastSent = useRef('')

  const term = norm(query)
  const results = useMemo(() => {
    if (!term) return []
    const words = term.split(' ')
    return recipes.filter((r) => { const t = norm(r.title); return words.every((w) => t.includes(w)) })
  }, [recipes, term])

  // Count the search once the visitor pauses.
  function record(beacon = false) {
    if (!term || term === lastSent.current) return
    lastSent.current = term
    sendSearch(query.trim(), results.length, beacon)
  }
  useEffect(() => {
    if (!term) return
    const t = setTimeout(() => record(), PAUSE_MS)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [term, results.length])

  function clear() {
    setQuery('')
    lastSent.current = ''
    inputRef.current?.focus()
  }

  return (
    <>
      {/* Search box — under the heading, above Featured Recipes */}
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px 28px' }}>
        <div role="search" style={{ position: 'relative', maxWidth: 560, margin: '0 auto' }}>
          <input
            ref={inputRef}
            type="search"
            inputMode="search"
            enterKeyHint="search"
            aria-label="Search recipes"
            placeholder="🔎 Search recipes…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') { record(); (e.target as HTMLInputElement).blur() } if (e.key === 'Escape') clear() }}
            onBlur={() => record()}
            className="recipe-search-input"
            style={{ width: '100%', boxSizing: 'border-box', padding: '14px 52px 14px 18px', fontSize: 17, fontFamily: 'system-ui, sans-serif', color: '#2C1810', backgroundColor: 'white', border: '1px solid #E7DED3', borderRadius: 14, boxShadow: '0 2px 10px rgba(0,0,0,0.05)', outline: 'none', WebkitAppearance: 'none' }}
          />
          {query && (
            <button type="button" onClick={clear} aria-label="Clear search"
              style={{ position: 'absolute', right: 6, top: '50%', transform: 'translateY(-50%)', width: 40, height: 40, border: 'none', borderRadius: 20, background: '#F5EFE8', color: '#78716C', fontSize: 18, lineHeight: 1, cursor: 'pointer' }}>✕</button>
          )}
        </div>
        <style>{`.recipe-search-input::-webkit-search-cancel-button{display:none}.recipe-search-input:focus{border-color:#C8401A !important}`}</style>
      </div>

      {!term ? children : (
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px 60px' }}>
          {results.length > 0 ? (
            <>
              <p style={{ fontFamily: 'system-ui, sans-serif', fontSize: 15, color: '#78716C', margin: '0 0 18px' }}>
                {results.length} {results.length === 1 ? 'recipe' : 'recipes'} found
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 28 }}>
                {results.map((r) => <RecipeCard key={r.slug} {...r} onClick={() => record(true)} />)}
              </div>
            </>
          ) : (
            <div style={{ textAlign: 'center', padding: '24px 0 12px' }}>
              <p style={{ fontFamily: 'system-ui, sans-serif', fontSize: 17, color: '#2C1810', margin: '0 0 16px' }}>No recipes found. Try another search.</p>
              <button type="button" onClick={clear}
                style={{ padding: '10px 20px', fontSize: 15, fontWeight: 600, fontFamily: 'system-ui, sans-serif', color: '#C8401A', backgroundColor: 'white', border: '1px solid #C8401A', borderRadius: 12, cursor: 'pointer' }}>
                Clear search
              </button>
            </div>
          )}
        </div>
      )}
    </>
  )
}
