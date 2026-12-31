import Link from 'next/link'
import UnavailableEvent from './UnavailableEvent'

// Shown when a recipe address no longer has a recipe (deleted, or sharing stopped) — Phase 1,
// Dec 31 2026. Old Facebook posts, Pinterest pins and recipe-app source links can live for years,
// so visitors get a friendly page with somewhere to go, never a generic error.
// No recipe content or photo is shown.

const sans = 'system-ui, -apple-system, sans-serif'
const button: React.CSSProperties = { display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 52, padding: '12px 22px', borderRadius: 16, fontFamily: sans, fontSize: 17, fontWeight: 700, textDecoration: 'none' }

export default function RecipeUnavailable({ recipeRef }: { recipeRef?: string }) {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#F5F0E8', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px 16px' }}>
      <UnavailableEvent recipeRef={recipeRef} />
      <div style={{ maxWidth: 420, width: '100%', textAlign: 'center' }}>
        <h1 style={{ fontFamily: sans, fontSize: 24, fontWeight: 700, color: '#111827', lineHeight: 1.3, margin: '0 0 10px' }}>This recipe is no longer available.</h1>
        <p style={{ fontFamily: sans, fontSize: 16, color: '#4B5563', lineHeight: 1.6, margin: '0 0 24px' }}>Just imagine what you and Chef Jen could create together.</p>
        <div style={{ display: 'grid', gap: 12 }}>
          <Link href="/" style={{ ...button, backgroundColor: '#EA580C', color: 'white' }}>Explore Chef Jen&rsquo;s Kitchen&nbsp;→</Link>
          <Link href="/recipes" style={{ ...button, backgroundColor: 'white', color: '#C2410C', border: '2px solid #EA580C' }}>Browse Featured Recipes&nbsp;→</Link>
        </div>
      </div>
    </div>
  )
}
