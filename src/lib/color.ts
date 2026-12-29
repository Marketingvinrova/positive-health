/**
 * Turns one accent colour into every shade the site needs, for light and dark
 * surfaces, and keeps text readable whichever colour a visitor picks.
 */

type Lch = { l: number; c: number; h: number }

const toLinear = (v: number) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
const toGamma = (v: number) => (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055)
const linear = (hex: string) => [1, 3, 5].map((i) => toLinear(parseInt(hex.slice(i, i + 2), 16) / 255))

function toLch(hex: string): Lch {
  const [r, g, b] = linear(hex)
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b)
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b)
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)
  const x = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s
  const y = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s
  return { l: 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, c: Math.hypot(x, y), h: (Math.atan2(y, x) * 180) / Math.PI }
}

/** Colours outside the screen's range lose a little strength until they fit. */
function fromLch({ l, c, h }: Lch): string {
  for (; ; c = Math.max(0, c - 0.004)) {
    const x = c * Math.cos((h * Math.PI) / 180)
    const y = c * Math.sin((h * Math.PI) / 180)
    const L = (l + 0.3963377774 * x + 0.2158037573 * y) ** 3
    const M = (l - 0.1055613458 * x - 0.0638541728 * y) ** 3
    const S = (l - 0.0894841775 * x - 1.291485548 * y) ** 3
    const rgb = [4.0767416621 * L - 3.3077115913 * M + 0.2309699292 * S, -1.2684380046 * L + 2.6097574011 * M - 0.3413193965 * S, -0.0041960863 * L - 0.7034186147 * M + 1.707614701 * S]
    if (c > 0 && rgb.some((v) => v < -0.0005 || v > 1.0005)) continue
    return '#' + rgb.map((v) => Math.round(toGamma(Math.min(1, Math.max(0, v))) * 255).toString(16).padStart(2, '0')).join('')
  }
}

const luminance = (hex: string) => {
  const [r, g, b] = linear(hex)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
export function contrast(a: string, b: string) {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p)
  return (x + 0.05) / (y + 0.05)
}
export const isHex = (v: string) => /^#[0-9a-f]{6}$/i.test(v)

/** Moves a colour lighter or darker, a step at a time, until it is readable enough. */
function until(hex: string, step: 1 | -1, ok: (hex: string) => boolean) {
  const at = toLch(hex)
  let out = hex
  while (!ok(out) && (step < 0 ? at.l > 0.03 : at.l < 0.97)) out = fromLch({ ...at, l: (at.l += step * 0.006) })
  return out
}
const turn = (from: number, to: number, by: number) => from + (((to - from + 540) % 360) - 180) * by

const DEFAULT = '#0da99b'
const NAVY = '#082d40'

/** Every themed value, as the CSS variables that index.css reads. */
export function palette(input: string): Record<string, string> {
  const accent = input.toLowerCase()
  const original = accent === DEFAULT
  const a = toLch(accent)
  const base = toLch(NAVY)
  // Deep surfaces lean gently towards the accent, so each theme feels like one family.
  const hue = original ? base.h : turn(base.h, a.h, Math.min(0.35, a.c * 4))
  const dark = (l: number, c: number) => fromLch({ l, c, h: hue })

  const navy = original ? NAVY : dark(base.l, base.c)
  const strong = original ? '#0a8076' : until(accent, -1, (x) => contrast(x, '#ffffff') >= 4.7)
  const s = toLch(strong)
  const petrol = original ? '#0b5360' : fromLch({ l: 0.41, c: Math.min(0.1, Math.max(a.c * 0.8, 0.03)), h: turn(base.h, a.h, 0.75) })
  const strongDark = until(strong, 1, (x) => contrast(x, navy) >= 2.3)
  const surfaceDark = dark(0.275, 0.042)
  return {
    '--t-accent': until(accent, -1, (x) => contrast(x, '#ffffff') >= 2.8),
    '--t-strong': strong,
    '--t-strong-hover': original ? petrol : fromLch({ ...s, l: Math.max(s.l - 0.09, 0.2) }),
    '--t-link': until(strong, -1, (x) => contrast(x, '#eaf4f4') >= 5),
    '--t-deep': until(petrol, -1, (x) => contrast(x, '#ffffff') >= 7),
    '--t-accent-dark': until(accent, 1, (x) => contrast(x, navy) >= 3.4),
    '--t-strong-dark': strongDark,
    '--t-strong-hover-dark': fromLch({ ...toLch(strongDark), l: toLch(strongDark).l - 0.06 }),
    '--t-link-dark': until(fromLch({ l: Math.max(a.l, 0.79), c: Math.min(a.c, 0.12), h: a.h }), 1, (x) => contrast(x, surfaceDark) >= 6),
    '--t-tint': original ? '#b9f2e8' : fromLch({ l: 0.92, c: Math.min(a.c * 0.5, 0.058), h: a.h }),
    '--t-bright': original ? '#45d3c3' : fromLch({ l: 0.8, c: Math.min(Math.max(a.c, 0.05), 0.12), h: a.h }),
    '--t-navy': navy,
    '--t-navy-deep': original ? '#051f2d' : dark(0.225, 0.042),
    '--t-petrol': petrol,
    '--t-page-dark': dark(0.195, 0.032),
    '--t-mist-dark': original ? '#082730' : dark(0.235, 0.036),
    '--t-surface-dark': surfaceDark,
    '--t-line-dark': dark(0.385, 0.044),
  }
}
