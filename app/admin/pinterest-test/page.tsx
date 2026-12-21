// TEMPORARY — Pinterest proof of concept (Dec 2026). Preview branch only; not for production.
// Takes one published recipe (?slug=<recipe address>, default: the first featured recipe) and
// prepares a Pin: a search-friendly title, a description that starts with "Come explore the
// future of home cooking.", the existing 2:3 Pinterest picture and the recipe's own page. Then
// opens Pinterest's create-Pin form with what Pinterest's link accepts (url, media, description).
// Pinterest documents no title setting, so the title has a Copy button; the link also tries an
// undocumented title= value to find out whether Pinterest reads it.
// Read-only: shows public published content and changes nothing.

import type { Metadata } from 'next'
import { getPublishedRecipes, recipeTallImageUrl } from '@/lib/publishing'
import { tallVersion } from '@/lib/recipeCard/layout'
import PinTestPanel from './PinTestPanel'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Pinterest test — Admin', robots: { index: false, follow: false } }

const SITE = 'https://www.mycompanionapps.com'
const OPENING = 'Come explore the future of home cooking.'

/** Simple, predictable keyword rules (no AI): dish type and main ingredient words. */
const RULES: [RegExp, string[]][] = [
  [/pudding|cake|cookie|pie|cobbler|brownie|dessert|tart|crisp|custard/i, ['dessert recipe', 'homemade dessert', 'holiday dessert ideas']],
  [/chicken/i, ['chicken recipes', 'easy chicken dinner']],
  [/shrimp|fish|snapper|salmon|crab|scampi|seafood/i, ['seafood recipes', 'easy seafood dinner']],
  [/pasta|linguine|spaghetti|gnocchi|penne|fettuccine/i, ['pasta recipes', 'easy pasta dinner']],
  [/soup|stew|chili|stock/i, ['soup recipes', 'comfort food']],
  [/smoothie/i, ['smoothie recipes', 'healthy breakfast']],
  [/casserole|sheet pan|one[- ]pan|skillet/i, ['easy weeknight dinner', 'family dinner ideas']],
  [/banana/i, ['banana recipes']],
  [/southern/i, ['southern recipes']],
]

function keywordsFor(title: string, description: string): string[] {
  const text = `${title} ${description}`
  const words = [`${title.toLowerCase()} recipe`]
  for (const [re, kws] of RULES) if (re.test(text)) words.push(...kws)
  words.push('easy recipes', 'home cooking')
  return [...new Set(words)].slice(0, 8)
}

function pinTitle(title: string): string {
  const t = /recipe/i.test(title) ? title : `${title} Recipe`
  return t.length > 100 ? t.slice(0, 99).trimEnd() + '…' : t
}

function pinDescription(title: string, description: string, keywords: string[]): string {
  const desc = (description || '').replace(/\s+/g, ' ').trim()
  const shortDesc = desc.length > 180 ? desc.slice(0, 180).replace(/\s+\S*$/, '') + '…' : desc
  const parts = [
    OPENING,
    shortDesc ? `${title}: ${shortDesc}` : `${title}.`,
    `${keywords.join(', ')}.`,
    'Created by Chef Jen in Chef Jen’s Kitchen, your AI cooking companion.',
  ]
  let text = parts.join(' ')
  if (text.length > 500) text = text.slice(0, 499).trimEnd() + '…'
  return text
}

export default async function PinterestTest({ searchParams }: { searchParams: Promise<{ slug?: string }> }) {
  const { slug } = await searchParams
  const live = await getPublishedRecipes()
  const featured = live.filter((r) => r.featuredRank != null).sort((a, b) => (a.featuredRank as number) - (b.featuredRank as number))
  const recipe = (slug && live.find((r) => r.slug === slug)) || featured[0] || live[0]

  if (!recipe) return <p style={{ padding: 24, fontFamily: 'system-ui' }}>No published recipe found.</p>

  const keywords = keywordsFor(recipe.title, recipe.description)
  const title = pinTitle(recipe.title)
  const description = pinDescription(recipe.title, recipe.description, keywords)
  const media = recipeTallImageUrl(recipe.id, tallVersion(recipe.title, recipe.photo), 'pin')
  const url = `${SITE}/recipes/${recipe.slug}`
  const pinLink = 'https://www.pinterest.com/pin/create/button/?' + new URLSearchParams({ url, media, description, title }).toString()

  return (
    <PinTestPanel
      recipeTitle={recipe.title}
      title={title}
      description={description}
      keywords={keywords}
      media={media}
      url={url}
      pinLink={pinLink}
      others={live.map((r) => ({ slug: r.slug, title: r.title }))}
    />
  )
}
