import { useState, useSyncExternalStore } from 'react'
import { flushSync } from 'react-dom'
import { isHex, palette } from './color'

/**
 * The visitor's appearance settings: accent colour, light or dark, and design
 * variation. They are kept on this device and applied as CSS variables plus two
 * attributes on <html> (data-mode, data-design), so nothing ever reloads.
 */

export const themes = [
  { id: 'teal', name: 'Ocean Teal', hex: '#0DA99B' },
  { id: 'blue', name: 'Royal Blue', hex: '#2563EB' },
  { id: 'emerald', name: 'Emerald Green', hex: '#059669' },
  { id: 'navy', name: 'Midnight Navy', hex: '#123B5D' },
  { id: 'purple', name: 'Premium Purple', hex: '#7656C9' },
  { id: 'rose', name: 'Rose Pink', hex: '#D65B86' },
]

export type Mode = 'light' | 'dark'
export type Design = 'classic' | 'elite'
interface Saved {
  /** One of the ids above, or "custom". */
  theme: string
  custom: string
  /** Left out until the visitor chooses, so the device's own setting is followed. */
  mode?: Mode
  design: Design
}
interface Look extends Saved {
  mode: Mode
  accent: string
  isDefault: boolean
}

const KEY = 'positive-health-look'
const initial: Saved = { theme: 'teal', custom: '#0EA5E9', design: 'classic' }
const system = window.matchMedia('(prefers-color-scheme: dark)')
const calm = window.matchMedia('(prefers-reduced-motion: reduce)')

function read(): Saved {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? '{}')
    return {
      theme: v.theme === 'custom' || themes.some((t) => t.id === v.theme) ? v.theme : initial.theme,
      custom: typeof v.custom === 'string' && isHex(v.custom) ? v.custom : initial.custom,
      mode: v.mode === 'light' || v.mode === 'dark' ? v.mode : undefined,
      design: v.design === 'elite' ? 'elite' : 'classic',
    }
  } catch {
    return initial
  }
}

const resolve = (s: Saved): Look => ({
  ...s,
  mode: s.mode ?? (system.matches ? 'dark' : 'light'),
  accent: s.theme === 'custom' ? s.custom : themes.find((t) => t.id === s.theme)!.hex,
  isDefault: s.theme === initial.theme && s.design === initial.design && !s.mode,
})

let saved = read()
let look = resolve(saved)
const listeners = new Set<() => void>()

function paint() {
  const root = document.documentElement
  root.dataset.mode = look.mode
  root.dataset.design = look.design
  const vars = palette(look.accent)
  for (const name in vars) root.style.setProperty(name, vars[name])
  const bar = look.design === 'elite' ? (look.mode === 'dark' ? vars['--t-page-dark'] : '#f2f7f8') : vars['--t-navy']
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', bar)
}

/** True while a new variation is being drawn: its sections should appear at once, not fade in. */
let swapping = false
/** An entrance's starting state, or false when the section arrives through a design switch. */
export const useEntrance = <T,>(from: T) => useState<T | false>(() => (swapping ? false : from))[0]

/** Variations differ in height. This keeps the section being read in the same place. */
function holdPlace() {
  if (window.scrollY < 80) return () => {}
  const parts = () => [...(document.querySelector('[data-flow]')?.children ?? []), document.querySelector('footer')!]
  const line = window.innerHeight * 0.35
  const at = parts().findIndex((el) => el.getBoundingClientRect().bottom > line)
  const before = parts()[at]?.getBoundingClientRect()
  return () => {
    const now = parts()[at]?.getBoundingClientRect()
    if (!before || !now) return
    const share = Math.max(0, (line - before.top) / before.height)
    window.scrollBy({ top: now.top + share * now.height - line, behavior: 'instant' })
  }
}

function commit(next: Saved, store = true) {
  const place = next.design !== saved.design ? holdPlace() : undefined
  saved = next
  look = resolve(next)
  if (store)
    try {
      localStorage.setItem(KEY, JSON.stringify(saved))
    } catch {
      // Private windows may refuse storage; the choice still applies to this visit.
    }
  swapping = !!place
  flushSync(() => {
    paint()
    listeners.forEach((tell) => tell())
  })
  swapping = false
  place?.()
}

/** Applies a choice at once. `smooth` cross-fades the page; the colour picker turns it off while dragging. */
export function setLook(change: Partial<Saved>, smooth = true) {
  const apply = () => commit({ ...saved, ...change })
  if (!smooth || calm.matches || !document.startViewTransition) return apply()
  const run = document.startViewTransition(apply)
  // A quick second choice cancels the first cross-fade, which is fine.
  run.ready.catch(() => {})
  run.finished.catch(() => {})
}
export const resetLook = () => setLook({ ...initial, mode: undefined })

const subscribe = (tell: () => void) => {
  listeners.add(tell)
  return () => listeners.delete(tell)
}
export const useLook = () => useSyncExternalStore(subscribe, () => look)
export const useElite = () => useLook().design === 'elite'

/** Called once, before the first render. */
export function startLook() {
  paint()
  system.addEventListener('change', () => !saved.mode && commit(saved, false))
  // Another tab of the site changed the settings.
  window.addEventListener('storage', (e) => e.key === KEY && commit(read(), false))
}
