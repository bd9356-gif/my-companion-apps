// Opening of the two featured pages (December 29, 2026): the Chef Jen banner, then
// "ALWAYS SOMETHING NEW!" and one line explaining that the six featured items rotate.
// Same design on Featured Recipes (/recipes) and Featured Questions (/tips).
//
// ✏️ The wording is here — edit it and redeploy.
export const FEATURED_TEXT = {
  recipes: {
    banner: '/banners/featured-recipe-collection.webp',
    alt: 'Chef Jen — Featured Recipe Collection',
    headline: 'ALWAYS SOMETHING NEW!',
    line: 'Explore six featured recipes, with new ones added regularly. See something you love? Save it before it’s gone!',
  },
  questions: {
    banner: '/banners/featured-cooking-questions.webp',
    alt: 'Chef Jen — Featured Cooking Questions',
    headline: 'ALWAYS SOMETHING NEW!',
    line: 'Explore six featured cooking questions, with new ones added regularly. Find an answer you love? Save it before it’s gone!',
  },
} as const

const ORANGE = '#C8401A'   // Chef Jen orange
const DARK_GRAY = '#44403C'

export default function FeaturedIntro({ kind }: { kind: keyof typeof FEATURED_TEXT }) {
  const t = FEATURED_TEXT[kind]
  return (
    <>
      <h1 style={{ margin: 0 }}>
        {/* 3:1 banner, about 75% of a phone's width, at most 500px wide */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={t.banner}
          alt={t.alt}
          width={1200}
          height={400}
          style={{ display: 'block', width: 'min(75vw, 500px)', height: 'auto', aspectRatio: '3 / 1', margin: '0 auto' }}
        />
      </h1>
      <p style={{ fontFamily: 'system-ui, -apple-system, sans-serif', fontSize: 18, fontWeight: 800, color: ORANGE, letterSpacing: '0.02em', margin: '10px 0 4px' }}>
        {t.headline}
      </p>
      <p style={{ fontFamily: 'system-ui, -apple-system, sans-serif', fontSize: 16, color: DARK_GRAY, maxWidth: 520, margin: '0 auto', lineHeight: 1.5 }}>
        {t.line}
      </p>
    </>
  )
}
