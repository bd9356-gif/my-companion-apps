// Tall recipe pictures for Facebook photo posts and Pinterest (Dec 2026, design t3 — Bill's
// approved watermark design). The recipe's own food photo fills the picture; the approved
// Chef Jen logo (02-watermark.png, transparent; trimmed only) sits small and semi-transparent
// in the bottom-right corner. No title, panel or other text. The original photo is never changed.
//   Facebook: 1080 × 1350 (4:5) — the default.
//   Pinterest: 1000 × 1500 (2:3).
// The photo keeps its proportions and fills as much of the picture as it can: it is cropped at
// most MAX_CROP of its width or height, centered on the dish. Any room left (a wide photo in a tall
// picture) is filled with a soft, blurred copy of the same photo, blended in at the edges.

import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import sharp from 'sharp'

export type TallFormat = 'fb' | 'pin'
export const TALL_SIZES: Record<TallFormat, { w: number; h: number }> = {
  fb: { w: 1080, h: 1350 },
  pin: { w: 1000, h: 1500 },
}

/** Most of the photo's width or height that may be cropped away (0.2 = 20%): more would start cutting into the dish on square photos in the 2:3 Pinterest picture. */
const MAX_CROP = 0.2
/** Watermark: width as a share of the picture's width, margin from the edges, opacity. */
const MARK = { width: 0.26, margin: 0.03, opacity: 0.88, halo: 0.55 }
/** Soft blend between the photo and the blurred fill, in pixels. */
const FEATHER = 110

let markCache: Promise<Buffer> | null = null
function watermark(): Promise<Buffer> {
  if (!markCache) {
    markCache = readFile(join(process.cwd(), 'assets/og-brand/chef-jen-watermark.png'))
    markCache.catch(() => { markCache = null })
  }
  return markCache
}

/**
 * The watermark at width `w`, with its opacity applied, on a faint soft light halo (a blurred
 * white copy of its own shape) so the dark lettering still reads on dark photos.
 */
async function markAt(w: number): Promise<{ data: Buffer; w: number; h: number }> {
  const pad = Math.round(w * 0.06)
  const art = await sharp(await watermark()).resize({ width: w }).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  const { width: aw, height: ah } = art.info
  // Halo: white, with the logo's own shape as its opacity, softened.
  const haloRaw = Buffer.alloc(aw * ah * 4)
  for (let i = 0; i < aw * ah; i++) {
    haloRaw[i * 4] = 255; haloRaw[i * 4 + 1] = 255; haloRaw[i * 4 + 2] = 255
    haloRaw[i * 4 + 3] = Math.round(art.data[i * 4 + 3] * MARK.halo)
  }
  const halo = await sharp(haloRaw, { raw: { width: aw, height: ah, channels: 4 } })
    .extend({ top: pad, bottom: pad, left: pad, right: pad, background: { r: 255, g: 255, b: 255, alpha: 0 } })
    .blur(pad / 2.5)
    .png()
    .toBuffer()
  const artPng = await sharp(art.data, { raw: { width: aw, height: ah, channels: 4 } }).png().toBuffer()
  const merged = await sharp(halo).composite([{ input: artPng, left: pad, top: pad }]).raw().toBuffer({ resolveWithObject: true })
  // Overall opacity.
  for (let i = 3; i < merged.data.length; i += 4) merged.data[i] = Math.round(merged.data[i] * MARK.opacity)
  const data = await sharp(merged.data, { raw: { width: merged.info.width, height: merged.info.height, channels: 4 } }).png().toBuffer()
  return { data, w: merged.info.width, h: merged.info.height }
}

/** Alpha mask that fades the photo's edges that meet the blurred fill. */
function featherMask(w: number, h: number, fadeTopBottom: boolean, fadeSides: boolean): Buffer {
  const f = FEATHER
  const v = fadeTopBottom
    ? `<linearGradient id="v" x1="0" y1="0" x2="0" y2="${h}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="${f / h}" stop-color="#fff"/><stop offset="${1 - f / h}" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>`
    : ''
  const s = fadeSides
    ? `<linearGradient id="s" x1="0" y1="0" x2="${w}" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="${f / w}" stop-color="#fff"/><stop offset="${1 - f / w}" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>`
    : ''
  const rectV = fadeTopBottom ? `<rect width="${w}" height="${h}" fill="url(#v)"/>` : `<rect width="${w}" height="${h}" fill="#fff"/>`
  const body = fadeSides ? `<mask id="m">${rectV}</mask><rect width="${w}" height="${h}" fill="url(#s)" mask="url(#m)"/>` : rectV
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><defs>${v}${s}</defs>${body}</svg>`)
}

/**
 * Plain strips along a photo's edges (a white or black border that came with the picture),
 * found row by row / column by column, up to 4% of the photo on each side.
 */
async function borderInsets(img: Buffer, w: number, h: number) {
  const g = await sharp(img).greyscale().raw().toBuffer()
  const plain = (vals: number[]) => {
    let sum = 0
    for (const v of vals) sum += v
    const mean = sum / vals.length
    let dev = 0
    for (const v of vals) dev += (v - mean) ** 2
    const sd = Math.sqrt(dev / vals.length)
    return sd < 14 && (mean > 232 || mean < 22)
  }
  const row = (y: number) => Array.from(g.subarray(y * w, (y + 1) * w))
  const col = (x: number) => { const out: number[] = []; for (let y = 0; y < h; y++) out.push(g[y * w + x]); return out }
  const maxY = Math.floor(h * 0.04)
  const maxX = Math.floor(w * 0.04)
  let top = 0, bottom = 0, left = 0, right = 0
  while (top < maxY && plain(row(top))) top++
  while (bottom < maxY && plain(row(h - 1 - bottom))) bottom++
  while (left < maxX && plain(col(left))) left++
  while (right < maxX && plain(col(w - 1 - right))) right++
  return { top, bottom, left, right }
}

/** Renders the tall picture from the recipe's photo bytes and returns JPEG bytes. */
export async function renderTallPicture(photo: Buffer, format: TallFormat = 'fb'): Promise<Buffer> {
  const { w: W, h: H } = TALL_SIZES[format]
  // Upright photo (respects camera orientation), as raw pixels to reuse below.
  const upright = await sharp(photo).rotate().toBuffer({ resolveWithObject: true })
  const b = await borderInsets(upright.data, upright.info.width, upright.info.height)
  const src = b.top || b.bottom || b.left || b.right
    ? await sharp(upright.data).extract({ left: b.left, top: b.top, width: upright.info.width - b.left - b.right, height: upright.info.height - b.top - b.bottom }).toBuffer({ resolveWithObject: true })
    : upright
  const w = src.info.width
  const h = src.info.height

  // Scale: fill the picture, but crop no more than MAX_CROP of the photo's width or height.
  const cover = Math.max(W / w, H / h)
  const fit = Math.min(W / w, H / h)
  const s = Math.max(fit, Math.min(cover, W / (w * (1 - MAX_CROP)), H / (h * (1 - MAX_CROP))))
  const pw = Math.round(w * s)
  const ph = Math.round(h * s)
  const cw = Math.min(pw, W)
  const ch = Math.min(ph, H)
  const fill = cw < W || ch < H

  // Centered crop: food photos are composed with the dish in the middle.
  let layer = sharp(src.data).resize(pw, ph).extract({ left: (pw - cw) >> 1, top: (ph - ch) >> 1, width: cw, height: ch })
  if (fill) {
    const masked = await layer.ensureAlpha().composite([{ input: featherMask(cw, ch, ch < H, cw < W), blend: 'dest-in' }]).png().toBuffer()
    layer = sharp(masked)
  }
  const photoLayer = await layer.png().toBuffer()

  const base = fill
    ? sharp(src.data).resize(W, H, { fit: 'cover' }).blur(36).modulate({ brightness: 0.88 })
    : sharp({ create: { width: W, height: H, channels: 3, background: '#000' } })

  const mark = await markAt(Math.round(W * MARK.width))
  const m = Math.round(W * MARK.margin)

  return base
    .composite([
      { input: photoLayer, left: (W - cw) >> 1, top: (H - ch) >> 1 },
      { input: mark.data, left: W - mark.w - m, top: H - mark.h - m },
    ])
    .jpeg({ quality: 86, mozjpeg: true })
    .toBuffer()
}
