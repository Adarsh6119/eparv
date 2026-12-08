/**
 * Builds the studio-style hero images used by the homepage HeroShowcase.
 *
 * The original product photos are small (≈460–680 px wide) and some still carry a
 * "Colors ●●●" swatch label from the source catalogue. Rendered at hero size they
 * were upscaled by the browser and looked blurry. This script:
 *
 *   1. flattens each photo onto pure white (fixes half-finished alpha cutouts),
 *   2. paints over the catalogue swatch label and stray specks where present,
 *   3. trims surrounding whitespace so every bike is framed the same way,
 *   4. upscales with a Lanczos-3 kernel plus a mild unsharp mask (much crisper than
 *      the browser's bilinear upscale),
 *   5. centres the bike on a uniform 1400×800 white canvas, and
 *   6. writes high-quality WebP files to public/cycles/hero/<id>.webp, plus
 *      <id>-card.webp (700 px, product cards) and <id>-thumb.webp (280 px, switchers).
 *
 * The hero renders these with `mix-blend-mode: multiply` on a light stage, so the
 * white canvas disappears and the bike sits directly on the stage background.
 *
 * When sharper originals become available (≥ 1600 px wide), point `src` at them and
 * re-run:  node scripts/build-hero-images.mjs
 */
import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import sharp from 'sharp'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const OUT_DIR = path.join(ROOT, 'public', 'cycles', 'hero')

const CANVAS = { width: 1400, height: 800 }
const CARD = { width: 700, height: 400 }
const THUMB = { width: 280, height: 160 }
/** Max size of the bike inside the canvas — leaves a little breathing room. */
const FIT = { width: 1320, height: 740 }
/** Top-left catalogue swatch label ("Colors ●●●") found in some source photos. */
const LABEL = { left: 0, top: 0, width: 84, height: 16 }

/** `whiteout` rects are painted white (source-pixel coordinates) before trimming. */
const SOURCES = [
  {
    id: 'visalka',
    src: 'public/media/01-visakka-side-profile.png',
    whiteout: [{ left: 130, top: 297, width: 24, height: 5 }], // dust speck under the floor shadow
  },
  { id: 'panther', src: 'public/media/02-panther-angled-view.png', whiteout: [LABEL] },
  { id: 'lahari', src: 'public/media/02-lahari-angled-view.png', whiteout: [LABEL] },
  { id: 'savitri', src: 'public/cycles/savitri.png', whiteout: [LABEL] },
  { id: 'satya', src: 'public/media/01-satya-side-profile.png' },
]

const WHITE = { r: 255, g: 255, b: 255, alpha: 1 }

/**
 * The source photos sit on a grey "floor" band with hard left/right ends. Fade only
 * the light, neutral-grey shadow pixels in the bottom of the frame towards white as
 * they approach the edges, so the band reads as a soft studio shadow. Dark tyre and
 * frame pixels are never touched.
 */
function softenFloorShadow(data, { width, height, channels }) {
  const bandTop = Math.round(height * 0.78)
  const cx = width / 2
  const smoothstep = (t) => t * t * (3 - 2 * t)

  for (let y = bandTop; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const o = (y * width + x) * channels
      const r = data[o]
      const g = data[o + 1]
      const b = data[o + 2]
      const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b
      const chroma = Math.max(r, g, b) - Math.min(r, g, b)
      if (lum < 165 || chroma > 14) continue

      const edge = Math.min(Math.max((Math.abs(x - cx) / cx - 0.5) / 0.42, 0), 1)
      const fade = smoothstep(edge)
      if (fade === 0) continue

      data[o] = Math.round(r + (255 - r) * fade)
      data[o + 1] = Math.round(g + (255 - g) * fade)
      data[o + 2] = Math.round(b + (255 - b) * fade)
    }
  }
}

async function buildOne({ id, src, whiteout = [] }) {
  let buffer = await sharp(path.join(ROOT, src)).flatten({ background: WHITE }).png().toBuffer()

  if (whiteout.length > 0) {
    const patches = whiteout.map(({ left, top, width, height }) => ({
      input: Buffer.from(
        `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="100%" height="100%" fill="#fff"/></svg>`,
      ),
      left,
      top,
    }))
    buffer = await sharp(buffer).composite(patches).png().toBuffer()
  }

  const trimmed = await sharp(buffer).trim({ background: '#ffffff', threshold: 18 }).png().toBuffer()

  const { data: resized, info } = await sharp(trimmed)
    .resize(FIT.width, FIT.height, {
      fit: 'inside',
      kernel: sharp.kernel.lanczos3,
      withoutEnlargement: false,
    })
    .sharpen({ sigma: 1.1, m1: 0.4, m2: 2.4 })
    .png()
    .toBuffer({ resolveWithObject: true })

  const padX = CANVAS.width - info.width
  const padY = CANVAS.height - info.height
  const outFile = path.join(OUT_DIR, `${id}.webp`)

  const { data: canvas, info: canvasInfo } = await sharp(resized)
    .extend({
      left: Math.floor(padX / 2),
      right: Math.ceil(padX / 2),
      top: Math.floor(padY / 2),
      bottom: Math.ceil(padY / 2),
      background: WHITE,
    })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })

  softenFloorShadow(canvas, canvasInfo)

  await sharp(canvas, { raw: canvasInfo })
    .webp({ quality: 90, smartSubsample: true, effort: 6 })
    .toFile(outFile)

  // Card-sized companion for product grids (paired with the full size in a srcset).
  await sharp(canvas, { raw: canvasInfo })
    .resize(CARD.width, CARD.height, { kernel: sharp.kernel.lanczos3 })
    .webp({ quality: 86, effort: 6 })
    .toFile(path.join(OUT_DIR, `${id}-card.webp`))

  // Small companion for the model switcher (≈2× its on-screen size).
  await sharp(canvas, { raw: canvasInfo })
    .resize(THUMB.width, THUMB.height, { kernel: sharp.kernel.lanczos3 })
    .webp({ quality: 82, effort: 6 })
    .toFile(path.join(OUT_DIR, `${id}-thumb.webp`))

  return { id, src, bike: `${info.width}x${info.height}`, out: path.relative(ROOT, outFile) }
}

await mkdir(OUT_DIR, { recursive: true })
for (const source of SOURCES) {
  const result = await buildOne(source)
  console.log(`✓ ${result.id.padEnd(8)} ${result.src} → ${result.out} (bike ${result.bike})`)
}
