// Website publishing — reads MyRecipe Companion content straight from Supabase.
// One source of truth: the app's own personal_recipes + notes rows.
// Server-only: uses the service role key (Vercel env SUPABASE_SERVICE_ROLE_KEY),
// which must never be exposed to the browser.

import { createClient, SupabaseClient } from '@supabase/supabase-js'

export const SUPABASE_URL = 'https://epgtahifcphwjifxmxst.supabase.co'
export const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_yMgB7J2Z2N6YhD_8llRXKQ_GjiY4qJf'
// The admin is identified by account ID (OWNER_USER_ID below), not by email address (Jan 2027).

export const COLLECTIONS = [
  { key: 'everyday-favorites', title: 'Everyday Favorites', subtitle: 'Easy, satisfying recipes made for real life.' },
  { key: 'crowd-pleaser-classics', title: 'Crowd-Pleaser Classics', subtitle: 'Familiar favorites worth making again and again.' },
] as const
export type CollectionKey = (typeof COLLECTIONS)[number]['key']

// Every address the site has ever used for a recipe — never handed to a new recipe.
export const LEGACY_RECIPE_SLUGS = [
  'crispy-chicken-tacos', 'sheet-pan-chicken-veggies', 'spaghetti-stuffed-peppers', 'cheeseburger-casserole',
  'creamy-garlic-pasta', 'banana-split-smoothie', 'florida-yellow-snapper', 'shrimp-scampi-classic',
  'linguine-puttanesca-classic', 'italian-sausage-gnocchi', 'italian-cream-cake', 'lemon-pecorino-chicken',
  'chicken-spiedini', 'crab-imperial', 'garlic-grilled-shrimp', 'homemade-chicken-stock', 'linguine-puttanesca',
  'one-pan-italian-chicken', 'orange-creamsicle-smoothie', 'shrimp-scampi', 'tuscan-chicken-pasta',
]

// Tip addresses still served by hand-built pages; new tips must not take them.
export const STATIC_TIP_SLUGS = [
  'best-wine-for-cooking', 'cast-iron-vs-stainless-steel', 'restaurant-level-sauces',
  'how-to-use-instant-pot', 'how-to-rescue-dry-chicken', 'fix-over-salted-dish',
]

const FALLBACK_PHOTO = '/og-image.png'

export function serviceClient(): SupabaseClient | null {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!key) return null
  return createClient(SUPABASE_URL, key, { auth: { persistSession: false, autoRefreshToken: false } })
}

// ── Recipes ────────────────────────────────────────────────────────────

export interface PublicRecipe {
  id: string
  slug: string
  collection: CollectionKey | null
  title: string
  description: string
  photo: string
  ingredients: string[]
  instructions: string[]
  // Quick facts — only filled on the detail page query; 0 / null means "not set".
  prepMinutes?: number | null
  cookMinutes?: number | null
  totalMinutes?: number | null
  servings?: number | null
  difficulty?: string | null // not shown on the page; feeds the Facebook preview card
  featuredRank?: number | null // Featured Recipe Order (set in /admin): 1, 2, 3 … shown first; null = not featured
  ownedByChefJen?: boolean // Bill's own recipe (Chef Jen's Kitchen as author); false = another account's
}

type RecipeRow = {
  id: string
  title: string | null
  description: string | null
  photo_url: string | null
  ingredients: unknown
  instructions: unknown
  web_slug: string
  web_collection: CollectionKey | null
  created_at: string | null
  user_id?: string | null
  prep_time_minutes?: unknown
  cook_time_minutes?: unknown
  total_time_minutes?: unknown
  servings?: unknown
  difficulty?: string | null
}

function positiveNumber(v: unknown): number | null {
  const n = typeof v === 'number' ? v : typeof v === 'string' ? parseFloat(v) : NaN
  return Number.isFinite(n) && n > 0 ? n : null
}

function photoOf(url: string | null): string {
  if (!url || url === '/chef-jen-update.png') return FALLBACK_PHOTO
  return url
}

/** The photo a recipe shows (or the site's fallback image). May be a relative path. */
export const recipePhotoUrl = photoOf

/** Tall recipe picture — see app/api/og/recipe/[id]/tall. Facebook 4:5 by default; 'pin' for Pinterest 2:3. */
export function recipeTallImageUrl(id: string, version: string, format: 'fb' | 'pin' = 'fb'): string {
  return `https://www.mycompanionapps.com/api/og/recipe/${id}/tall?v=${version}${format === 'pin' ? '&f=pin' : ''}`
}

/** Facebook preview image (recipe card) for a recipe — see app/api/og/recipe/[id]. */
export function recipeCardImageUrl(id: string, version: string): string {
  return `/api/og/recipe/${id}?v=${version}`
}

function ingredientsOf(raw: unknown): string[] {
  const list: unknown[] = Array.isArray(raw)
    ? raw
    : typeof raw === 'string' ? raw.split('\n') : []
  return list
    .map((ing) => {
      if (typeof ing === 'string') return ing.trim()
      if (ing && typeof ing === 'object') {
        const o = ing as Record<string, unknown>
        return `${o.measure || o.amount || ''} ${o.name || ''}`.trim()
      }
      return ''
    })
    .filter(Boolean)
}

function instructionsOf(raw: unknown): string[] {
  const list: unknown[] = Array.isArray(raw)
    ? raw
    : typeof raw === 'string' ? raw.split('\n') : []
  return list
    .map((s) => (typeof s === 'string' ? s : '').trim())
    // RecipePage numbers the steps itself — drop any "1." / "Step 1:" the app stored.
    .map((s) => s.replace(/^(step\s*)?\d+\s*[.):-]\s*/i, ''))
    .filter(Boolean)
}

function toPublicRecipe(r: RecipeRow): PublicRecipe {
  return {
    id: r.id,
    slug: r.web_slug,
    collection: r.web_collection,
    title: r.title || 'Untitled Recipe',
    description: r.description || '',
    photo: photoOf(r.photo_url),
    ingredients: ingredientsOf(r.ingredients),
    instructions: instructionsOf(r.instructions),
    prepMinutes: positiveNumber(r.prep_time_minutes),
    cookMinutes: positiveNumber(r.cook_time_minutes),
    totalMinutes: positiveNumber(r.total_time_minutes),
    servings: positiveNumber(r.servings),
    difficulty: r.difficulty || null,
    ownedByChefJen: String(r.user_id || '').toLowerCase() === OWNER_USER_ID,
  }
}

const RECIPE_COLUMNS = 'id, title, description, photo_url, ingredients, instructions, web_slug, web_collection, created_at, user_id'
// Bill's account (not a secret) — his recipes show Chef Jen's Kitchen as author.
export const OWNER_USER_ID = '7f021ea0-eade-4a67-8dfb-fb62aa56ec0e'
const RECIPE_DETAIL_COLUMNS = `${RECIPE_COLUMNS}, prep_time_minutes, cook_time_minutes, total_time_minutes, servings, difficulty`

export async function getPublishedRecipes(): Promise<PublicRecipe[]> {
  const sb = serviceClient()
  if (!sb) return []
  const { data, error } = await sb
    .from('personal_recipes')
    .select(RECIPE_COLUMNS)
    .eq('sharing_enabled', true)   // Phase 1 switch-over: Shared replaces Published
    .is('deleted_at', null)
    .not('web_slug', 'is', null)
    .order('created_at', { ascending: true })
  if (error) { console.error('getPublishedRecipes', error.message); return [] }
  const recipes = (data as RecipeRow[]).map(toPublicRecipe)
  // Featured order, read separately so the collection still works if it can't be read.
  const { data: ranks, error: rankError } = await sb
    .from('personal_recipes')
    .select('id, web_featured_rank')
    .eq('sharing_enabled', true)
    .is('deleted_at', null)
    .not('web_featured_rank', 'is', null)
  if (rankError) console.error('getPublishedRecipes (featured order)', rankError.message)
  else {
    const rankOf = new Map((ranks as { id: string; web_featured_rank: number }[]).map((r) => [r.id, r.web_featured_rank]))
    for (const r of recipes) r.featuredRank = rankOf.get(r.id) ?? null
  }
  return recipes
}

export async function getPublishedRecipe(slug: string): Promise<PublicRecipe | null> {
  const sb = serviceClient()
  if (!sb) return null
  const query = (columns: string) => sb
    .from('personal_recipes')
    .select(columns)
    .eq('web_slug', slug)
    .eq('sharing_enabled', true)   // only Shared recipes have a public page
    .is('deleted_at', null)
    .maybeSingle()
  let { data, error } = await query(RECIPE_DETAIL_COLUMNS)
  // If the quick-facts columns ever fail, still deliver the recipe itself.
  if (error) {
    console.error('getPublishedRecipe (details)', error.message)
    ;({ data, error } = await query(RECIPE_COLUMNS))
  }
  if (error) { console.error('getPublishedRecipe', error.message); return null }
  return data ? toPublicRecipe(data as unknown as RecipeRow) : null
}

// Where a recipe address goes when the recipe is switched off: its share page in
// the app (so old Pinterest/Facebook links still land on the recipe), or null if the
// recipe no longer exists (the page then shows "This recipe is no longer available").
export async function unpublishedRecipeDestination(slug: string): Promise<string | null> {
  const sb = serviceClient()
  if (!sb) return '/recipes'
  const { data } = await sb
    .from('personal_recipes')
    .select('id')
    .eq('web_slug', slug)
    .is('deleted_at', null)
    .maybeSingle()
  return data?.id ? `https://recipe.mycompanionapps.com/share/${data.id}` : null
}

// ── Tips ───────────────────────────────────────────────────────────────

export interface PublicTip {
  slug: string
  title: string
  intro: string
  sections: { heading: string; content: string }[]
  bottomLine: string
  preview: string
  featuredRank?: number | null // Featured Tip Order (set in /admin): 1, 2, 3 …; null = not featured
}

type NoteRow = { id: string; title: string | null; question: string | null; content: string | null; web_slug: string }

function clean(line: string): string {
  return line.replace(/\*\*/g, '').replace(/^#+\s*/, '').replace(/^[-•*]\s+/, '• ').replace(/\*/g, '').trim()
}

// Chef Jen answers use "**Heading**" lines (same rule the app's LearnView uses).
export function parseTip(title: string, content: string): Omit<PublicTip, 'slug'> {
  const lines = content.split('\n').map((l) => l.trim()).filter(Boolean)
  const introLines: string[] = []
  const sections: { heading: string; content: string }[] = []
  for (const line of lines) {
    const isHeader = (line.startsWith('**') && line.endsWith('**') && line.length > 4) || /^#{1,4}\s/.test(line)
    if (isHeader) {
      sections.push({ heading: clean(line).replace(/:$/, ''), content: '' })
    } else if (sections.length === 0) {
      introLines.push(clean(line))
    } else {
      const s = sections[sections.length - 1]
      s.content = s.content ? `${s.content}\n${clean(line)}` : clean(line)
    }
  }
  let bottomLine = ''
  const last = sections[sections.length - 1]
  if (last && /bottom line/i.test(last.heading)) {
    bottomLine = last.content
    sections.pop()
  }
  const intro = introLines.join('\n')
  const previewSource = intro || sections[0]?.content || ''
  const preview = previewSource.length > 160 ? previewSource.slice(0, 157).trimEnd() + '…' : previewSource
  return { title, intro, sections: sections.filter((s) => s.heading || s.content), bottomLine, preview }
}

function toPublicTip(n: NoteRow): PublicTip {
  // The app saves only the first 60 characters of the question as the title;
  // the full question reads better as the page title and link preview.
  const question = (n.question || '').trim()
  const title = question && question.length <= 160 ? question : (n.title || 'Chef Jen Tip')
  return { slug: n.web_slug, ...parseTip(title, n.content || '') }
}

export async function getPublishedTips(): Promise<PublicTip[]> {
  const sb = serviceClient()
  if (!sb) return []
  const { data, error } = await sb
    .from('notes')
    .select('id, title, question, content, web_slug')
    .eq('published', true)
    .not('web_slug', 'is', null)
    .order('created_at', { ascending: true })
  if (error) { console.error('getPublishedTips', error.message); return [] }
  const tips = (data as NoteRow[]).map((n) => ({ id: n.id, tip: toPublicTip(n) }))
  // Featured order, read separately so the page still works if it can't be read
  // (for example before supabase/004_featured_tip_order.sql has been run).
  const { data: ranks, error: rankError } = await sb
    .from('notes')
    .select('id, web_featured_rank')
    .eq('published', true)
    .not('web_featured_rank', 'is', null)
  if (rankError) console.error('getPublishedTips (featured order)', rankError.message)
  else {
    const rankOf = new Map((ranks as { id: string; web_featured_rank: number }[]).map((r) => [r.id, r.web_featured_rank]))
    for (const t of tips) t.tip.featuredRank = rankOf.get(t.id) ?? null
  }
  return tips.map((t) => t.tip)
}

export async function getPublishedTip(slug: string): Promise<PublicTip | null> {
  const sb = serviceClient()
  if (!sb) return null
  const { data, error } = await sb
    .from('notes')
    .select('id, title, question, content, web_slug')
    .eq('web_slug', slug)
    .eq('published', true)
    .maybeSingle()
  if (error) { console.error('getPublishedTip', error.message); return null }
  return data ? toPublicTip(data as NoteRow) : null
}

// ── Addresses ──────────────────────────────────────────────────────────

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFKD').replace(/[̀-ͯ]/g, '')
    .replace(/['\u2019]/g, '')
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 70)
    .replace(/-+$/g, '') || 'item'
}
