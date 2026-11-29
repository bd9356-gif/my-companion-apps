// Chef Jen tip picture for Facebook posts (1080 × 1350, 4:5) — approved Nov 2026.
// Every tip gets its own picture, made from its question: the Chef Jen AI logo with a
// "Cooking Tips" label, the question in large letters (sized to fit), the kitchen scene
// from the Cooking Tips artwork, and an orange band: "Chef Jen's answer is in the comments 👇".
// Rendered with next/og (Satori: flexbox only, inline styles).

import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'
import { lineCount } from '../recipeCard/layout'
import { serifWidth } from '../recipeCard/fontMetrics'
import { chefJenLogo } from '../recipeCard/brand'

// Bump when the design changes, so every tip gets a fresh picture address (CDN cache).
export const TIP_DESIGN = 'p1'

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
const H = 1350
const TEXT_W = 920
const STRIP_H = 214
const BAND_H = 118
const C = { cream: '#FBF4E6', ink: '#2C1810', orange: '#C8401A', orangeDark: '#A8320F', gold: '#E8A317' }

type Asset = { fonts: { name: string; data: Buffer; weight: 700 | 800; style: 'normal' }[]; strip: string; point: string }
let cache: Promise<Asset> | null = null
function assets(): Promise<Asset> {
  if (!cache) {
    const f = (n: string) => readFile(join(process.cwd(), 'assets/og-fonts', n))
    const b = (n: string) => readFile(join(process.cwd(), 'assets/og-brand', n))
    cache = Promise.all([f('SourceSerif4-Bold.ttf'), f('Caveat-Bold.ttf'), f('Inter-ExtraBold.ttf'), b('tip-strip.jpg'), b('point-down.png')])
      .then(([serif, hand, inter, strip, point]) => ({
        fonts: [
          { name: 'Serif', data: serif, weight: 700, style: 'normal' },
          { name: 'Hand', data: hand, weight: 700, style: 'normal' },
          { name: 'Inter', data: inter, weight: 800, style: 'normal' },
        ],
        strip: `data:image/jpeg;base64,${strip.toString('base64')}`,
        point: `data:image/png;base64,${point.toString('base64')}`,
      }))
    cache.catch(() => { cache = null })
  }
  return cache
}

/** Largest size (96px down to 54px) that fits the question in 5 lines. */
function fitQuestion(q: string) {
  for (let size = 96; size >= 54; size -= 2) {
    if (lineCount(q, (TEXT_W * 0.95) / size, serifWidth) <= 5) return size
  }
  return 54
}

/** Renders the tip's post picture and returns PNG bytes. Throws if anything fails. */
export async function renderTipPost(question: string): Promise<ArrayBuffer> {
  const [a, logo] = await Promise.all([assets(), chefJenLogo()])
  const size = fitQuestion(question)
  const el = (
    <div style={{ width: W, height: H, display: 'flex', flexDirection: 'column', alignItems: 'center', backgroundColor: C.cream, backgroundImage: 'radial-gradient(ellipse 80% 60% at 50% 30%, #FFFDF8 0%, #FBF4E6 70%)' }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={logo} alt="" width={560} height={346} style={{ marginTop: 48 }} />
      <div style={{ display: 'flex', alignItems: 'center', marginTop: 4 }}>
        <div style={{ width: 90, height: 3, backgroundColor: C.orange, opacity: 0.6, marginRight: 22 }} />
        <div style={{ fontFamily: 'Hand', fontSize: 64, color: C.orange }}>Cooking Tips</div>
        <div style={{ width: 90, height: 3, backgroundColor: C.orange, opacity: 0.6, marginLeft: 22 }} />
      </div>

      {/* The question */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: TEXT_W }}>
        <div style={{ display: 'flex', textAlign: 'center', justifyContent: 'center', fontFamily: 'Serif', fontSize: size, lineHeight: 1.12, color: C.ink }}>{question}</div>
        <svg width="300" height="22" viewBox="0 0 300 22" style={{ marginTop: 22 }}>
          <path d="M10 15 C 90 4, 210 4, 290 12" stroke={C.gold} strokeWidth="7" fill="none" strokeLinecap="round" />
        </svg>
      </div>

      {/* Kitchen scene from the Cooking Tips artwork, fading into the cream */}
      <div style={{ display: 'flex', position: 'relative', width: W, height: STRIP_H }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={a.strip} alt="" width={W} height={STRIP_H} style={{ objectFit: 'cover' }} />
        <div style={{ position: 'absolute', left: 0, top: 0, width: W, height: 70, backgroundImage: 'linear-gradient(180deg, #FBF4E6 0%, rgba(251,244,230,0) 100%)' }} />
      </div>

      <div style={{ width: W, height: BAND_H, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: C.orange, borderTop: `5px solid ${C.orangeDark}` }}>
        <div style={{ fontFamily: 'Inter', fontWeight: 800, fontSize: 46, color: '#FFFFFF' }}>Chef Jen’s answer is in the comments</div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={a.point} alt="" width={44} height={54} style={{ marginLeft: 16 }} />
      </div>
    </div>
  )
  return new ImageResponse(el, { width: W, height: H, fonts: a.fonts }).arrayBuffer()
}
