import type { Metadata } from 'next'
import Link from 'next/link'
import { Fragment, type ReactNode } from 'react'
import { getPublishedRecipes } from '@/lib/publishing'
import { RecipeCard, type RecipeCardData } from './RecipeCard'
import ChefJenStoryStrip from './ChefJenStoryStrip'
import FacebookGroupCta from '../components/FacebookGroupCta'
import ComingSoonBanner from '../components/ComingSoonBanner'

// Live: the collection is exactly the recipes published in /admin (Supabase).
export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Chef Jen Recipes — Chef Jen’s Kitchen',
  description: 'Featured recipes created by Chef Jen, your AI cooking companion.',
  openGraph: {
    title: 'Chef Jen Recipes',
    description: 'Beautiful recipes created by Chef Jen, your AI cooking companion.',
    images: ['https://epgtahifcphwjifxmxst.supabase.co/storage/v1/object/public/personal_recipes/recipe-photos/1790286408639-gbgudepbf9a.jpg'],
    type: 'website',
    siteName: 'Chef Jen’s Kitchen',
  },
}

// `inserts` maps "after the Nth card of this section" -> a full-width element spliced
// into the grid. Positions are counted from the displayed list, not tied to any record.
function CollectionSection({ title, subtitle, recipes, inserts = {} }: { title: string; subtitle: string; recipes: RecipeCardData[]; inserts?: Record<number, ReactNode> }) {
  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px 60px' }}>
      <div style={{ marginBottom: 18 }}>
        <h2 style={{ fontSize: 'clamp(22px, 3vw, 30px)', fontWeight: 700, color: '#2C1810', margin: '0 0 4px' }}>{title}</h2>
        <p style={{ fontFamily: 'system-ui, sans-serif', fontSize: 15, color: '#78716C', margin: 0 }}>{subtitle}</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 28 }}>
        {recipes.map((recipe, i) => (
          <Fragment key={recipe.slug}>
            <RecipeCard {...recipe} />
            {inserts[i + 1]}
          </Fragment>
        ))}
      </div>
    </div>
  )
}

const MAX_FEATURED = 6  // featured recipes shown at a time
const STORY_AFTER = 6   // story strip appears after the 6th displayed recipe
const GROUP_AFTER = 12  // Facebook CTA appears later, after more cards

export default async function RecipesPage() {
  const live = await getPublishedRecipes()
  const card = ({ slug, title, description, photo }: RecipeCardData): RecipeCardData => ({ slug, title, description, photo })
  // Featured recipes only (December 2026): the recipes given a Featured Recipe Order in /admin,
  // in that order, at most MAX_FEATURED at a time. No search box and no other collections; every
  // published recipe keeps its own page (/recipes/<slug>), so shared links still work.
  const featured = live.filter((r) => r.featuredRank != null).sort((a, b) => (a.featuredRank as number) - (b.featuredRank as number))

  const sections = [
    { title: 'Featured Recipes', subtitle: 'Chef Jen’s picks right now.', recipes: featured.slice(0, MAX_FEATURED).map(card) },
  ]
  const total = sections.reduce((n, s) => n + s.recipes.length, 0)
  // Facebook CTA goes after more cards; with a short list it lands on the last card,
  // and it is skipped if that would put it right next to the story strip.
  const groupAt = Math.min(GROUP_AFTER, total)
  const showGroup = groupAt > STORY_AFTER

  // Translate global positions into per-section positions.
  let offset = 0
  const sectionInserts = sections.map((s) => {
    const inserts: Record<number, ReactNode> = {}
    const place = (globalPos: number, node: ReactNode) => {
      const local = globalPos - offset
      if (local >= 1 && local <= s.recipes.length) inserts[local] = node
    }
    if (total >= 1) place(Math.min(STORY_AFTER, total), <ChefJenStoryStrip key="story" />)
    if (showGroup) place(groupAt, <FacebookGroupCta key="group" variant="collection" sourceType="recipe_collection" ctaLocation="after_story" fullWidthInGrid />)
    offset += s.recipes.length
    return inserts
  })

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#FFFDF9', fontFamily: 'Georgia, serif' }}>
      <div style={{ backgroundColor: '#FFFDF9', borderBottom: '1px solid #F0EBE3', padding: '16px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link href="/" style={{ textDecoration: 'none' }}>
          <span style={{ fontSize: 20, fontFamily: 'Georgia, serif', fontWeight: 700, color: '#2C1810' }}>MyCompanionApps</span>
        </Link>
        <Link href="/" style={{ backgroundColor: '#C8401A', color: 'white', padding: '8px 18px', borderRadius: 10, textDecoration: 'none', fontFamily: 'system-ui, sans-serif', fontSize: 13, fontWeight: 700 }}>Chef Jen&rsquo;s Kitchen</Link>
      </div>

      {/* Opening: the Chef Jen AI logo says who made these recipes (approved Nov 2026, design D).
          Kept compact so the first recipe photo still shows on an iPhone's first screen. */}
      <div style={{ textAlign: 'center', padding: '18px 20px 20px' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/brand/chef-jen-ai-logo.webp"
          alt="Chef Jen — Your AI Cooking Companion"
          width={600}
          height={371}
          style={{ display: 'block', width: 'min(300px, 54vw)', height: 'auto', margin: '0 auto 10px' }}
        />
        <h1 style={{ fontSize: 'clamp(26px, 6.5vw, 46px)', fontWeight: 700, color: '#2C1810', margin: '0 0 8px', lineHeight: 1.2 }}>Chef Jen&rsquo;s Recipe Collection</h1>
        <p style={{ fontFamily: 'system-ui, sans-serif', fontSize: 16, color: '#78716C', maxWidth: 520, margin: '0 auto', lineHeight: 1.5 }}>Every recipe here was created by Chef Jen. Imagine what she could create for you.</p>
        <ComingSoonBanner />
      </div>

      <div>
        {/* Sections in order (Featured first when there is one), a thin line between them. */}
        {sections.map((s, i) => {
          if (s.recipes.length === 0) return null
          const lineBefore = sections.slice(0, i).some((p) => p.recipes.length > 0)
          return (
            <Fragment key={s.title}>
              {lineBefore && (
                <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px 48px' }}>
                  <hr style={{ border: 'none', borderTop: '1px solid #F0EBE3' }} />
                </div>
              )}
              <CollectionSection {...s} inserts={sectionInserts[i]} />
            </Fragment>
          )
        })}
      </div>

      <div style={{ backgroundColor: '#FEF3E8', borderTop: '1px solid #F5D9C0', padding: '48px 24px', textAlign: 'center' }}>
        <h2 style={{ fontSize: 'clamp(22px, 3vw, 32px)', fontWeight: 700, color: '#2C1810', marginBottom: 12 }}>Want Chef Jen to cook for you?</h2>
        <p style={{ fontFamily: 'system-ui, sans-serif', fontSize: 16, color: '#78716C', marginBottom: 28, maxWidth: 480, margin: '0 auto 28px' }}>Talk with Chef Jen, create any recipe you can imagine, and send it to the recipe app you already love. Chef Jen&rsquo;s Kitchen is coming soon to iPhone and the web.</p>
        <Link href="/#how-it-works" style={{ display: 'inline-block', backgroundColor: '#C8401A', color: 'white', padding: '14px 32px', borderRadius: 14, textDecoration: 'none', fontFamily: 'system-ui, sans-serif', fontSize: 16, fontWeight: 700, boxShadow: '0 4px 14px rgba(200,64,26,0.3)' }}>See How Chef Jen&rsquo;s Kitchen Works →</Link>
      </div>

      <div style={{ padding: '24px', textAlign: 'center', borderTop: '1px solid #F0EBE3' }}>
        <p style={{ fontFamily: 'system-ui, sans-serif', fontSize: 12, color: '#A89990', margin: 0 }}>
          © 2026 MyCompanionApps &nbsp;·&nbsp;
          <Link href="/privacy" style={{ color: '#A89990', textDecoration: 'none' }}>Privacy</Link>
          &nbsp;·&nbsp;
          <Link href="/terms" style={{ color: '#A89990', textDecoration: 'none' }}>Terms</Link>
        </p>
      </div>
    </div>
  )
}
