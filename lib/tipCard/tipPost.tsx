// Chef Jen tip picture for Facebook posts (1080 × 1080) — Bill's design, Nov 2026 (p3: smaller logo).
// Every tip gets its own picture, made from its question: the Chef Jen AI logo with a
// "Cooking Tips" label, the question in large letters (sized to fit; emoji in the question
// are drawn), a gold swash, and an orange pill: "Chef Jen's answer is in the comments 👇".
// Rendered with next/og (Satori: flexbox only, inline styles).

import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'
import { lineCount } from '../recipeCard/layout'
import { serifWidth } from '../recipeCard/fontMetrics'
import { chefJenLogo } from '../recipeCard/brand'

// Bump when the design changes, so every tip gets a fresh picture address (CDN cache).
export const TIP_DESIGN = 'p3'

/** Short hash of the design and question, so an edited question gets a fresh picture. */
export function tipVersion(question: string): string {
  const s = JSON.stringify([TIP_DESIGN, question])
  let h = 0x811c9dc5
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) }
  return (h >>> 0).toString(36)
}

/** The question shown on the picture (same rule as the tip pages and their titles). */
export function tipQuestion(n: { question?: string | null; title?: string | null }): string {
  const q = (n.question || '').trim()
  return q && q.length <= 160 ? q : (n.title || 'Chef Jen Tip').trim()
}

const W = 1080
const H = 1080
const TEXT_W = 940
const C = { bg: '#FAF6F0', ink: '#2C1810', label: '#EE4F1C', gold: '#F5C518', answer: '#FFE45C' }

type Asset = { fonts: { name: string; data: Buffer; weight: 600 | 700; style: 'normal' }[]; point: string }
let cache: Promise<Asset> | null = null
function assets(): Promise<Asset> {
  if (!cache) {
    const f = (n: string) => readFile(join(process.cwd(), 'assets/og-fonts', n))
    const b = (n: string) => readFile(join(process.cwd(), 'assets/og-brand', n))
    cache = Promise.all([f('SourceSerif4-Bold.ttf'), f('Caveat-Bold.ttf'), f('Oswald-SemiBold.woff'), b('point-down.png')])
      .then(([serif, hand, oswald, point]) => ({
        fonts: [
          { name: 'Serif', data: serif, weight: 700, style: 'normal' },
          { name: 'Hand', data: hand, weight: 700, style: 'normal' },
          { name: 'Oswald', data: oswald, weight: 600, style: 'normal' },
        ],
        point: `data:image/png;base64,${point.toString('base64')}`,
      }))
    cache.catch(() => { cache = null })
  }
  return cache
}

// Height left for the question between "Cooking Tips" and the swash.
const QUESTION_H = 470

/** Largest size (112px down to 50px) whose lines fit the room for the question. */
function fitQuestion(q: string) {
  for (let size = 112; size >= 50; size -= 2) {
    const lines = lineCount(q, (TEXT_W * 0.95) / size, serifWidth)
    if (lines * size * 1.08 <= QUESTION_H) return size
  }
  return 50
}

const EMOJI = /[\p{Extended_Pictographic}\u{FE0F}\u{200D}]/gu

/**
 * Renders the tip's post picture and returns PNG bytes. Emoji in the question are drawn from
 * the Noto emoji set (fetched online); if that fails, the picture is made without them.
 * Throws if anything else fails.
 */
export async function renderTipPost(question: string): Promise<ArrayBuffer> {
  try {
    return await render(question)
  } catch (e) {
    const plain = question.replace(EMOJI, '').replace(/\s+/g, ' ').trim()
    if (plain === question || !plain) throw e
    return render(plain)
  }
}

async function render(question: string): Promise<ArrayBuffer> {
  const [a, logo] = await Promise.all([assets(), chefJenLogo()])
  const size = fitQuestion(question)
  const el = (
    <div style={{ width: W, height: H, display: 'flex', flexDirection: 'column', alignItems: 'center', backgroundColor: C.bg }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={logo} alt="" width={440} height={272} style={{ marginTop: 26 }} />
      <div style={{ display: 'flex', alignItems: 'center', marginTop: 2 }}>
        <div style={{ width: 110, height: 3, backgroundColor: C.label, marginRight: 26 }} />
        <div style={{ fontFamily: 'Hand', fontSize: 74, color: C.label }}>Cooking Tips</div>
        <div style={{ width: 110, height: 3, backgroundColor: C.label, marginLeft: 26 }} />
      </div>

      {/* The question */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: TEXT_W }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', textAlign: 'center', justifyContent: 'center', fontFamily: 'Serif', fontSize: size, lineHeight: 1.08, color: C.ink }}>{question}</div>
        <svg width="360" height="24" viewBox="0 0 360 24" style={{ marginTop: 22 }}>
          <path d="M10 16 C 110 6, 250 6, 350 13" stroke={C.gold} strokeWidth="9" fill="none" strokeLinecap="round" />
        </svg>
      </div>

      {/* Orange pill */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 1000, height: 112, marginBottom: 34, borderRadius: 56, backgroundImage: 'linear-gradient(180deg, #F76E1E 0%, #E2470A 100%)', boxShadow: '0 6px 16px rgba(180,60,10,0.35)' }}>
        <div style={{ fontFamily: 'Oswald', fontWeight: 600, fontSize: 56, color: C.answer }}>Chef Jen’s answer</div>
        <div style={{ fontFamily: 'Oswald', fontWeight: 600, fontSize: 56, color: '#FFFFFF', marginLeft: 14 }}>is in the comments</div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={a.point} alt="" width={50} height={61} style={{ marginLeft: 16 }} />
      </div>
    </div>
  )
  return new ImageResponse(el, { width: W, height: H, fonts: a.fonts, emoji: 'noto' }).arrayBuffer()
}
