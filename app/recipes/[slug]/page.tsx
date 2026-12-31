// Recipe pages served live from Supabase (MyRecipe Companion's own record).
// The address (web_slug) is fixed the first time a recipe is published and never
// changes, so edits in the app show up here at the same URL.
// Every recipe page on the site now comes from here — no hand-typed copies remain.

import type { Metadata } from 'next'
import RecipePage from '../RecipePage'
import RecipeUnavailable from '../RecipeUnavailable'
import { getPublishedRecipe, recipeCardImageUrl, recipeTallImageUrl, COLLECTIONS } from '@/lib/publishing'
import { cardVersion, tallVersion } from '@/lib/recipeCard/layout'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const recipe = await getPublishedRecipe(slug)
  if (!recipe) return { title: 'Recipe No Longer Available — Chef Jen’s Kitchen', robots: { index: false } }
  const mine = recipe.ownedByChefJen
  return {
    title: mine ? `${recipe.title} — Chef Jen | Chef Jen’s Kitchen` : `${recipe.title} — Chef Jen’s Kitchen`,
    description: recipe.description,
    // Recipes from other accounts are never offered to search engines.
    ...(mine ? {} : { robots: { index: false, follow: false } }),
    openGraph: {
      title: mine ? `${recipe.title} — Created by Chef Jen` : recipe.title,
      description: recipe.description,
      // Facebook preview: the recipe card (photo, title, facts, key ingredients), generated
      // automatically. Falls back to the photo itself if the card can't be made.
      images: [{
        url: recipeCardImageUrl(recipe.id, cardVersion(recipe.title, recipe.photo, recipe.ingredients, recipe.servings, recipe.prepMinutes, recipe.cookMinutes, recipe.totalMinutes, recipe.difficulty)),
        width: 1200,
        height: 630,
        alt: recipe.title,
      }],
      type: 'article',
      siteName: 'Chef Jen’s Kitchen',
    },
  }
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  const recipe = await getPublishedRecipe(slug)
  // Not Shared, deleted or unknown: the branded "no longer available" page (Phase 1 switch-over).
  if (!recipe) return <RecipeUnavailable recipeRef={slug} />

  const category = COLLECTIONS.find((c) => c.key === recipe.collection)?.title || 'Chef Jen Recipes'

  // Standard recipe data (schema.org Recipe, December 29, 2026). Recipe apps that import this page
  // (and Google, Pinterest) read it first: the plain food photo, ingredients, steps, servings and
  // times. Without it they fell back to the Facebook preview card (og:image) as the picture. The
  // Facebook preview itself is unchanged. Nothing on the page looks different.
  const iso = (m?: number | null) => (m && m > 0 ? `PT${Math.round(m)}M` : undefined)
  const site = 'https://mycompanionapps.com'
  const photo = recipe.photo ? new URL(recipe.photo, site).toString() : undefined
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Recipe',
    name: recipe.title,
    description: recipe.description || undefined,
    image: photo ? [photo] : undefined,
    recipeCategory: category,
    recipeYield: recipe.servings ? `${recipe.servings} servings` : undefined,
    prepTime: iso(recipe.prepMinutes),
    cookTime: iso(recipe.cookMinutes),
    totalTime: iso(recipe.totalMinutes || ((recipe.prepMinutes || 0) + (recipe.cookMinutes || 0)) || null),
    recipeIngredient: recipe.ingredients,
    recipeInstructions: recipe.instructions.map((text, i) => ({ '@type': 'HowToStep', position: i + 1, text })),
    // Chef Jen's Kitchen on Bill's recipes; other accounts keep their own authorship.
    author: recipe.ownedByChefJen ? { '@type': 'Organization', name: 'Chef Jen’s Kitchen', url: site } : { '@type': 'Organization', name: 'MyRecipe Companion' },
    publisher: recipe.ownedByChefJen ? { '@type': 'Organization', name: 'Chef Jen’s Kitchen', url: site } : undefined,
    url: `${site}/recipes/${recipe.slug}`,
  }

  return <>
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
  <RecipePage recipe={{
    slug: recipe.slug,
    title: recipe.title,
    description: recipe.description,
    photo: recipe.photo,
    category,
    shareUrl: '',
    ingredients: recipe.ingredients,
    instructions: recipe.instructions,
    prepMinutes: recipe.prepMinutes,
    cookMinutes: recipe.cookMinutes,
    totalMinutes: recipe.totalMinutes,
    servings: recipe.servings,
    // Pinterest: the tall recipe picture is what gets pinned from this page.
    pinImage: recipeTallImageUrl(recipe.id, tallVersion(recipe.title, recipe.photo), 'pin'),
  }} />
  </>
}
