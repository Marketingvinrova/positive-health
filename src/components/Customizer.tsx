import { AnimatePresence, motion } from 'framer-motion'
import { Check, Moon, Palette, Pipette, RotateCcw, Sun, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { isHex } from '../lib/color'
import { isDialogOpen } from '../lib/hooks'
import { resetLook, setLook, themes, useLook, type Design, type Mode } from '../lib/look'
import { Select } from './Select'
import { cx } from './ui'

/** The palette button in the menu bar, and the floating panel it opens. */
export function Customizer() {
  const [open, setOpen] = useState(false)
  const button = useRef<HTMLButtonElement>(null)
  const close = () => {
    setOpen(false)
    button.current?.focus({ preventScroll: true })
  }
  return (
    <>
      <button
        ref={button}
        type="button"
        onClick={() => (open ? close() : setOpen(true))}
        aria-label="Customize appearance"
        aria-haspopup="dialog"
        aria-expanded={open}
        title="Customize appearance"
        className={cx('group/pal grid size-12 shrink-0 place-items-center rounded-xl transition-colors elite:rounded-full', open ? 'bg-accent/25' : 'hover:bg-current/10')}
      >
        <Palette aria-hidden="true" strokeWidth={1.9} className={cx('size-5.5 transition-transform duration-500', open ? 'rotate-45' : 'group-hover/pal:rotate-20')} />
      </button>
      {createPortal(<AnimatePresence>{open && <Panel onClose={close} />}</AnimatePresence>, document.body)}
    </>
  )
}

const modes: { id: Mode; label: string; icon: typeof Sun }[] = [
  { id: 'light', label: 'Light Mode', icon: Sun },
  { id: 'dark', label: 'Dark Mode', icon: Moon },
]

const designs = [
  { value: 'classic', label: 'Variation One', note: 'Premium Classic', thumb: <MiniPage design="classic" /> },
  { value: 'elite', label: 'Variation Two', note: 'Modern Elite', thumb: <MiniPage design="elite" /> },
]

/** Stays open while the visitor scrolls and browses, so every change can be judged on the real page. */
function Panel({ onClose }: { onClose: () => void }) {
  const look = useLook()
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    ref.current?.focus({ preventScroll: true })
    const key = (e: KeyboardEvent) => e.key === 'Escape' && !isDialogOpen() && onClose()
    document.addEventListener('keydown', key)
    return () => document.removeEventListener('keydown', key)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <motion.div
      ref={ref}
      role="dialog"
      aria-labelledby="customize-title"
      data-customizer
      tabIndex={-1}
      className={cx(
        'fixed z-[60] flex flex-col rounded-[1.75rem] border border-(--glass-line) bg-surface/84 text-ink shadow-[0_40px_100px_-30px_rgb(4_24_36/0.55),0_8px_24px_-12px_rgb(4_24_36/0.3)] backdrop-blur-2xl focus:outline-none',
        'inset-x-3 bottom-3 max-h-[min(78dvh,40rem)] sm:inset-x-auto sm:top-24 sm:right-[max(1.5rem,calc((100vw-1440px)/2))] sm:bottom-auto sm:max-h-[calc(100dvh-7.5rem)] sm:w-[23.5rem]',
      )}
      style={{ transformOrigin: '80% 0%' }}
      initial={{ opacity: 0, y: -18, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.97, transition: { duration: 0.18 } }}
      transition={{ type: 'spring', stiffness: 300, damping: 28 }}
    >
      <div className="flex items-start justify-between gap-4 px-6 pt-5 pb-4">
        <div>
          <h2 id="customize-title" className="text-[1.375rem] leading-tight font-bold! tracking-tight!">Customize Your Experience</h2>
          <p className="mt-1 text-sm leading-snug text-muted">Changes appear at once and are remembered on this device.</p>
        </div>
        <button type="button" onClick={onClose} aria-label="Close customization" className="-mt-1 -mr-2 grid size-11 shrink-0 place-items-center rounded-full bg-ink/6 transition-colors hover:bg-contrast hover:text-on-contrast">
          <X aria-hidden="true" className="size-5" />
        </button>
      </div>

      <div className="slim-scrollbar min-h-0 flex-1 space-y-6 overflow-y-auto overscroll-contain px-6 pt-1 pb-5">
        <fieldset>
          <legend className="mb-3 text-[0.9375rem] font-bold">Colour Theme</legend>
          <div className="grid grid-cols-3 gap-x-2 gap-y-4">
            {themes.map((t) => (
              <label key={t.id} className="group/swatch relative flex cursor-pointer flex-col items-center gap-2 text-center text-[0.8125rem] leading-tight font-medium text-muted has-checked:font-bold has-checked:text-ink">
                <input type="radio" name="colour-theme" value={t.id} checked={look.theme === t.id} onChange={() => setLook({ theme: t.id })} className="peer absolute inset-x-0 top-0 mx-auto size-12 cursor-pointer opacity-0" />
                <Swatch on={look.theme === t.id} color={t.hex}>
                  {look.theme === t.id && <Check aria-hidden="true" strokeWidth={3.2} className="size-5" />}
                </Swatch>
                {t.name}
              </label>
            ))}
          </div>
          <CustomColour />
        </fieldset>

        <fieldset>
          <legend className="mb-3 text-[0.9375rem] font-bold">Appearance</legend>
          <div className="grid grid-cols-2 gap-1 rounded-2xl bg-ink/7 p-1">
            {modes.map(({ id, label, icon: Icon }) => (
              <label key={id} className={cx('relative isolate flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl text-[0.9375rem] font-semibold transition-colors has-focus-visible:outline-3 has-focus-visible:outline-accent', look.mode === id ? 'text-on-contrast' : 'text-muted hover:text-ink')}>
                <input type="radio" name="appearance" value={id} checked={look.mode === id} onChange={() => setLook({ mode: id })} className="absolute inset-0 size-full cursor-pointer opacity-0" />
                {look.mode === id && <motion.span layoutId="mode-thumb" className="absolute inset-0 -z-10 rounded-xl bg-contrast shadow-soft" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
                <Icon aria-hidden="true" className="size-4.5" />
                {label}
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <span id="design-label" className="mb-3 block text-[0.9375rem] font-bold">Design Variation</span>
          <Select labelledBy="design-label" id="design-variation" value={look.design} onChange={(v) => setLook({ design: v as Design })} options={designs} className="border-accent/35" />
        </div>
      </div>

      <div className="border-t border-line p-4">
        <button
          type="button"
          onClick={resetLook}
          disabled={look.isDefault}
          className="flex min-h-12 w-full items-center justify-center gap-2.5 rounded-xl font-bold text-ink transition-colors hover:bg-ink/8 disabled:text-muted disabled:hover:bg-transparent"
        >
          <RotateCcw aria-hidden="true" className="size-4.5" />
          {look.isDefault ? 'Default settings in use' : 'Reset Settings'}
        </button>
      </div>
    </motion.div>
  )
}

function Swatch({ on, color, children }: { on: boolean; color: string; children?: React.ReactNode }) {
  return (
    <span
      className={cx(
        'grid size-12 place-items-center rounded-full text-white ring-offset-3 ring-offset-surface transition duration-300 peer-focus-visible:outline-3 peer-focus-visible:outline-offset-5 peer-focus-visible:outline-ink group-hover/swatch:scale-106',
        on ? 'ring-3' : 'ring-1 ring-ink/12',
      )}
      style={{ background: `linear-gradient(145deg, color-mix(in oklab, ${color} 78%, white), ${color} 46%, color-mix(in oklab, ${color} 84%, black))`, ...(on && { '--tw-ring-color': color }) }}
    >
      {children}
    </span>
  )
}

/** The browser's own colour picker, plus a box for an exact code. Applied while dragging. */
function CustomColour() {
  const { theme, custom } = useLook()
  const on = theme === 'custom'
  const [draft, setDraft] = useState(custom)
  const frame = useRef(0)
  useEffect(() => setDraft(custom), [custom])

  const pick = (value: string) => {
    setDraft(value)
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => setLook({ theme: 'custom', custom: value }, false))
  }
  const type = (value: string) => {
    setDraft(value)
    const hex = value.trim().startsWith('#') ? value.trim() : `#${value.trim()}`
    if (isHex(hex)) setLook({ theme: 'custom', custom: hex })
  }
  const hex = draft.trim().startsWith('#') ? draft.trim() : `#${draft.trim()}`

  return (
    <div className={cx('mt-5 flex items-center gap-3 rounded-2xl border p-2.5 transition-colors', on ? 'border-accent bg-accent/8' : 'border-line')}>
      <label className="group/swatch relative shrink-0">
        <span className="sr-only">Pick your own colour</span>
        <input type="color" value={custom.toLowerCase()} onChange={(e) => pick(e.target.value)} onClick={() => !on && setLook({ theme: 'custom' })} className="peer absolute inset-0 z-10 size-12 cursor-pointer opacity-0" />
        <Swatch on={on} color={custom}>
          <Pipette aria-hidden="true" className="size-5" />
        </Swatch>
      </label>
      <div className="min-w-0 flex-1">
        <label htmlFor="custom-hex" className="block text-sm leading-tight font-semibold">Your own colour</label>
        <input
          id="custom-hex"
          value={draft}
          onChange={(e) => type(e.target.value)}
          onBlur={() => setDraft(custom)}
          spellCheck={false}
          autoComplete="off"
          maxLength={7}
          aria-invalid={!isHex(hex)}
          aria-describedby="custom-hex-note"
          className="mt-1 h-9 w-full rounded-lg border border-line bg-surface px-2.5 font-mono text-sm uppercase focus:border-strong focus:outline-none focus-visible:ring-4 focus-visible:ring-accent/20"
        />
        <span id="custom-hex-note" className="sr-only">A six-digit colour code, such as #0DA99B</span>
      </div>
    </div>
  )
}

/** A tiny drawing of each variation, in the colours currently in use. */
function MiniPage({ design }: { design: Design }) {
  return design === 'classic' ? (
    <svg viewBox="0 0 72 48" className="h-12 w-18 rounded-md" aria-hidden="true">
      <rect width="72" height="48" fill="var(--color-surface)" />
      <rect width="72" height="32" fill="var(--t-navy)" />
      <path d="M44 32V13a6 6 0 0 1 12 0v3l7 5v11z" fill="var(--t-petrol)" />
      <path d="M6 5h10M44 5h5M52 5h5M60 5h6" stroke="#fff" strokeWidth="1.6" opacity=".7" />
      <path d="M6 14h22M6 19h16" stroke="#fff" strokeWidth="3.4" />
      <rect x="6" y="24" width="12" height="4" rx="1" fill="var(--color-accent)" />
      <rect x="5" y="30" width="62" height="9" rx="1.5" fill="var(--color-page)" stroke="var(--color-line)" strokeWidth=".6" />
      <path d="M17.500 32v5M30 32v5M42.500 32v5M55 32v5" stroke="var(--color-line)" strokeWidth=".8" />
    </svg>
  ) : (
    <svg viewBox="0 0 72 48" className="h-12 w-18 rounded-md" aria-hidden="true">
      <rect width="72" height="48" fill="var(--color-surface)" />
      <path d="M46 0h26v44H58a12 12 0 0 1-12-12z" fill="color-mix(in oklab, var(--t-tint) 70%, var(--color-surface))" />
      <rect x="4" y="3" width="64" height="5" rx="2.5" fill="var(--color-page)" stroke="var(--color-line)" strokeWidth=".6" />
      <path d="M7.5 17h17" stroke="var(--color-ink)" strokeWidth="3" strokeLinecap="round" />
      <path d="M7.5 22.500h22" stroke="var(--color-accent)" strokeWidth="3" strokeLinecap="round" />
      <path d="M7 28h20" stroke="var(--color-line)" strokeWidth="1.4" strokeLinecap="round" />
      <rect x="6" y="32" width="12" height="4.5" rx="2.25" fill="var(--color-accent)" />
      <rect x="20" y="32" width="11" height="4.5" rx="2.25" fill="none" stroke="var(--color-line)" />
      <rect x="39" y="12" width="26" height="29" rx="4.5" fill="var(--t-petrol)" />
      <path d="M45 41v-6a7 7 0 0 1 14 0v6z" fill="#fff" opacity=".92" />
      <circle cx="52" cy="22.5" r="4" fill="#fff" opacity=".92" />
      <rect x="34" y="32" width="13" height="7" rx="2" fill="var(--color-surface)" stroke="var(--color-line)" strokeWidth=".6" />
    </svg>
  )
}
