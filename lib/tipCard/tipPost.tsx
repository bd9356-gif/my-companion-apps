// Cooking Questions pictures (Dec 2026 — Bill's "Chef Jen's Kitchen — Cooking Questions" artwork, k2).
// Every question gets its own picture, made from its question: the kitchen scene with the
// "Chef Jen's Kitchen / Cooking Questions" heading (assets/og-brand/tips-bg-*.jpg, made from Bill's
// blank 1122 × 1402 artwork; the Pinterest one has the table extended above and below), and the
// question written on the parchment card in Kaushan Script, sized to fit, with an orange swash.
//   Facebook: 1080 × 1350 (4:5). The orange "Chef Jen's answer is in the comments 👇" bar is
//             optional (off unless asked for).
//   Pinterest: 1000 × 1500 (2:3), never with the bar.
// Rendered with next/og (Satori: flexbox only, inline styles).

import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'
import { lineCount } from '../recipeCard/layout'
import { kaushanWidth } from '../recipeCard/fontMetrics'

// Bump when the design changes, so every tip gets a fresh picture address (CDN cache).
// Keep in step with the recipe site (jen-ai-companion lib/tip_picture.js).
export const TIP_DESIGN = 'k2'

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

export type TipFormat = 'fb' | 'pin'
export interface TipOptions { format?: TipFormat; bar?: boolean }

// Each background is the master scene scaled (s) and shifted (dx, dy); positions below are in
// the artwork's pixels (1122 × 1402) and mapped into each format.
const FORMATS = {
  fb: { w: 1080, h: 1350, s: 1080 / 1122, dx: 0, dy: 0, bg: 'tips-bg-fb.jpg' },
  pin: { w: 1000, h: 1500, s: 1000 / 1042, dx: -38, dy: 38, bg: 'tips-bg-pin.jpg' },
} as const

// Where the question goes on the parchment card (master pixels): left, top, right, bottom.
const CARD = [185, 655, 935, 1035]
const CARD_WITH_BAR = [185, 650, 935, 1000]
// The optional answer bar: centered across the card's lower edge.
const BAR = { cx: 565, cy: 1100, w: 900, h: 96 }

const C = { ink: '#2A1208', swash: '#F07814', answer: '#FFE45C' }

type Asset = { fonts: { name: string; data: Buffer; weight: 400 | 600; style: 'normal' }[]; point: string; bg: Record<TipFormat, string> }
let cache: Promise<Asset> | null = null
function assets(): Promise<Asset> {
  if (!cache) {
    const f = (n: string) => readFile(join(process.cwd(), 'assets/og-fonts', n))
    const b = (n: string) => readFile(join(process.cwd(), 'assets/og-brand', n))
    cache = Promise.all([f('KaushanScript-Regular.woff'), f('Oswald-SemiBold.woff'), b('point-down.png'), b(FORMATS.fb.bg), b(FORMATS.pin.bg)])
      .then(([kaushan, oswald, point, fb, pin]) => ({
        fonts: [
          { name: 'Kaushan', data: kaushan, weight: 400, style: 'normal' },
          { name: 'Oswald', data: oswald, weight: 600, style: 'normal' },
        ],
        point: `data:image/png;base64,${point.toString('base64')}`,
        bg: { fb: `data:image/jpeg;base64,${fb.toString('base64')}`, pin: `data:image/jpeg;base64,${pin.toString('base64')}` },
      }))
    cache.catch(() => { cache = null })
  }
  return cache
}

/** Largest size (124 down to 48 master px) whose lines fit the card, with room for the swash. */
function fitQuestion(q: string, boxW: number, boxH: number, s: number) {
  for (let m = 124; m >= 48; m -= 2) {
    const size = m * s
    const lines = lineCount(q, (boxW * 0.95) / size, kaushanWidth)
    if (lines * size * 1.14 + 44 * s <= boxH) return size
  }
  return 48 * s
}

const EMOJI = /[\p{Extended_Pictographic}\u{FE0F}\u{200D}]/gu

/**
 * Renders the tip's picture and returns PNG bytes. Emoji in the question are drawn from the
 * Noto emoji set (fetched online); if that fails, the picture is made without them.
 * Throws if anything else fails.
 */
export async function renderTipPost(question: string, opts: TipOptions = {}): Promise<ArrayBuffer> {
  try {
    return await render(question, opts)
  } catch (e) {
    const plain = question.replace(EMOJI, '').replace(/\s+/g, ' ').trim()
    if (plain === question || !plain) throw e
    return render(plain, opts)
  }
}

async function render(question: string, opts: TipOptions): Promise<ArrayBuffer> {
  const format: TipFormat = opts.format === 'pin' ? 'pin' : 'fb'
  const bar = format === 'fb' && !!opts.bar
  const F = FORMATS[format]
  const a = await assets()
  const X = (x: number) => Math.round(x * F.s + F.dx)
  const Y = (y: number) => Math.round(y * F.s + F.dy)

  const [l, t, r, b] = bar ? CARD_WITH_BAR : CARD
  const box = { left: X(l), top: Y(t), width: X(r) - X(l), height: Y(b) - Y(t) }
  const size = fitQuestion(question, box.width, box.height, F.s)
  const swashW = Math.round(400 * F.s)

  const el = (
    <div style={{ width: F.w, height: F.h, display: 'flex', position: 'relative' }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={a.bg[format]} alt="" width={F.w} height={F.h} style={{ position: 'absolute', left: 0, top: 0 }} />

      {/* The question on the parchment card */}
      <div style={{ position: 'absolute', left: box.left, top: box.top, width: box.width, height: box.height, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', textAlign: 'center', width: box.width, fontFamily: 'Kaushan', fontSize: size, lineHeight: 1.14, color: C.ink }}>{question}</div>
        <svg width={swashW} height={Math.round(24 * F.s)} viewBox="0 0 400 24" style={{ marginTop: Math.round(14 * F.s) }}>
          <path d="M8 18 C 120 12, 270 6, 392 6" stroke={C.swash} strokeWidth="9" fill="none" strokeLinecap="round" />
        </svg>
      </div>

      {/* Optional answer bar (Facebook only) */}
      {bar && (
        <div style={{
          position: 'absolute', left: X(BAR.cx - BAR.w / 2), top: Y(BAR.cy - BAR.h / 2), width: Math.round(BAR.w * F.s), height: Math.round(BAR.h * F.s),
          display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 999,
          backgroundImage: 'linear-gradient(90deg, #F76E1E 0%, #E2470A 100%)', boxShadow: '0 6px 14px rgba(60,20,5,0.4)',
        }}>
          <div style={{ fontFamily: 'Oswald', fontWeight: 600, fontSize: Math.round(48 * F.s), color: C.answer }}>Chef Jen’s answer</div>
          <div style={{ fontFamily: 'Oswald', fontWeight: 600, fontSize: Math.round(48 * F.s), color: '#FFFFFF', marginLeft: 12 }}>is in the comments</div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={a.point} alt="" width={Math.round(42 * F.s)} height={Math.round(51 * F.s)} style={{ marginLeft: 12 }} />
        </div>
      )}
    </div>
  )
  return new ImageResponse(el, { width: F.w, height: F.h, fonts: a.fonts, emoji: 'noto' }).arrayBuffer()
}
