import Link from 'next/link'
import ComingSoonBanner from '../components/ComingSoonBanner'
import SendToRecipeApp from './SendToRecipeApp'

// Universal recipe page (Phase 1, Dec 31 2026) — the one recipe page used by Featured Recipes,
// Facebook, Pinterest and direct sharing. Layout from the MyRecipe share page (Banana Pudding):
// 1 photo · 2 title · 3 description · 4 servings / prep / cook · 5 Chef Jen's Kitchen panel ·
// 6 ingredients · 7 numbered instructions · Send to Recipe App · Chef Jen's Kitchen panel (moved here Jan 2027) · 8 Explore Featured Recipes · 9 minimal footer.
// Mobile first: warm cream background, white cards, orange accents. No header bar.
// The recipe data that recipe apps import is added by app/recipes/[slug]/page.tsx.

export interface RecipeData {
  slug?: string
  title: string
  description: string
  photo: string
  category: string
  shareUrl: string
  ingredients: string[]
  instructions: string[]
  prepMinutes?: number | null
  cookMinutes?: number | null
  totalMinutes?: number | null
  servings?: number | null
  pinImage?: string // tall picture Pinterest saves instead of the photo
}

const sans = 'system-ui, -apple-system, sans-serif'
const card: React.CSSProperties = { backgroundColor: 'white', border: '1px solid #E5E7EB', borderRadius: 16, padding: 16, boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }
const cardHeading: React.CSSProperties = { fontFamily: sans, fontSize: 14, fontWeight: 700, color: '#111827', textTransform: 'uppercase', letterSpacing: '0.025em', margin: '0 0 12px' }

function minutes(m: number) {
  if (m < 60) return `${m} min`
  const h = Math.floor(m / 60), r = m % 60
  return r ? `${h} hr ${r} min` : `${h} hr`
}

export default function RecipePage({ recipe }: { recipe: RecipeData }) {
  // Pinterest fills the Pin's description from this: title, short description, Chef Jen.
  const pinDescription = `${recipe.title}${recipe.description ? ` — ${recipe.description}` : ''} From Chef Jen’s Kitchen.`.slice(0, 480)
  const facts = [
    recipe.servings ? { label: 'Serves', value: String(recipe.servings) } : null,
    recipe.prepMinutes ? { label: 'Prep', value: minutes(recipe.prepMinutes) } : null,
    recipe.cookMinutes ? { label: 'Cook', value: minutes(recipe.cookMinutes) } : null,
  ].filter(Boolean) as { label: string; value: string }[]

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#F5F0E8' }}>
      <main style={{ maxWidth: 672, margin: '0 auto', padding: '24px 16px 32px' }}>

        {/* 1. Photo */}
        {recipe.photo && (
          <div style={{ width: '100%', height: 224, borderRadius: 16, overflow: 'hidden', marginBottom: 20, boxShadow: '0 1px 2px rgba(0,0,0,0.05)', backgroundColor: '#EDE6DA' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={recipe.photo} alt={recipe.title} data-pin-media={recipe.pinImage} data-pin-description={pinDescription} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          </div>
        )}
        {/* Pinterest: the tall recipe picture, offered when someone saves this page. Not shown on the page. */}
        {recipe.pinImage && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={recipe.pinImage} alt={recipe.title} data-pin-description={pinDescription} width={1000} height={1500} loading="lazy" style={{ display: 'none' }} />
        )}

        {/* 2. Title */}
        <h1 style={{ fontFamily: sans, fontSize: 24, fontWeight: 700, color: '#111827', lineHeight: 1.25, margin: '0 0 8px' }}>{recipe.title}</h1>

        {/* 3. Description */}
        {recipe.description && (
          <p style={{ fontFamily: sans, fontSize: 14, color: '#4B5563', lineHeight: 1.625, margin: '0 0 16px' }}>{recipe.description}</p>
        )}

        {/* 4. Servings, prep and cook time (only those the recipe has) */}
        {facts.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, margin: '0 0 4px' }}>
            {facts.map((f) => (
              <div key={f.label} style={{ fontFamily: sans, fontSize: 13, color: '#374151', backgroundColor: 'white', border: '1px solid #E5E7EB', borderRadius: 10, padding: '6px 12px' }}>
                <span style={{ color: '#9CA3AF', marginRight: 6 }}>{f.label}</span><strong>{f.value}</strong>
              </div>
            ))}
          </div>
        )}

        {/* 6. Ingredients */}
        {recipe.ingredients.length > 0 && (
          <section style={{ ...card, marginBottom: 16 }}>
            <h2 style={cardHeading}>Ingredients</h2>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {recipe.ingredients.map((ing, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontFamily: sans, fontSize: 14, color: '#374151', lineHeight: 1.5, padding: '3px 0' }}>
                  <span style={{ color: '#FB923C', flexShrink: 0 }}>•</span>{ing}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* 7. Numbered instructions */}
        {recipe.instructions.length > 0 && (
          <section style={{ ...card, marginBottom: 24 }}>
            <h2 style={cardHeading}>Instructions</h2>
            <ol style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {recipe.instructions.map((step, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, fontFamily: sans, fontSize: 14, color: '#374151', padding: '6px 0' }}>
                  <span style={{ flexShrink: 0, width: 24, height: 24, borderRadius: '50%', backgroundColor: '#EA580C', color: 'white', fontSize: 12, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: 1 }}>{i + 1}</span>
                  <span style={{ lineHeight: 1.625 }}>{step}</span>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* Send to Recipe App — the clean permanent address to the phone's share menu (Jan 2027) */}
        {recipe.slug && <SendToRecipeApp url={`https://mycompanionapps.com/recipes/${recipe.slug}`} slug={recipe.slug} />}

        {/* Chef Jen's Kitchen panel — after the recipe and Send to Recipe App (Jan 2027: give them the
            recipe first). Words and link live in ComingSoonBanner. */}
        <div style={{ margin: '4px 0 24px', padding: '0 8px' }}>
          <ComingSoonBanner />
        </div>

        {/* 8. Explore Featured Recipes */}
        <div style={{ textAlign: 'center', margin: '8px 0 0' }}>
          <Link href="/recipes" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minHeight: 52, padding: '12px 22px', borderRadius: 16, backgroundColor: '#EA580C', color: 'white', fontFamily: sans, fontSize: 17, fontWeight: 700, textDecoration: 'none', boxShadow: '0 1px 2px rgba(0,0,0,0.08)' }}>
            Explore Featured Recipes&nbsp;→
          </Link>
        </div>
      </main>

      {/* 9. Minimal footer */}
      <div style={{ padding: '16px 24px 28px', textAlign: 'center' }}>
        <p style={{ fontFamily: sans, fontSize: 12, color: '#A8A29E', margin: 0 }}>
          © 2026 MyCompanionApps &nbsp;·&nbsp;
          <Link href="/privacy" style={{ color: '#A8A29E', textDecoration: 'none' }}>Privacy</Link>
          &nbsp;·&nbsp;
          <Link href="/terms" style={{ color: '#A8A29E', textDecoration: 'none' }}>Terms</Link>
        </p>
      </div>
    </div>
  )
}
