import { AnimatePresence, motion } from 'framer-motion'
import { Check, ChevronDown } from 'lucide-react'
import { useEffect, useId, useLayoutEffect, useRef, useState, type AriaAttributes, type KeyboardEvent, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { cx } from './ui'

export interface Option {
  value: string
  label: string
  /** A second line and a small picture, for richer choices. */
  note?: string
  thumb?: ReactNode
}

interface SelectProps extends Pick<AriaAttributes, 'aria-invalid' | 'aria-required' | 'aria-describedby'> {
  /** Id of the visible label. */
  labelledBy: string
  id?: string
  name?: string
  value: string
  onChange: (value: string) => void
  onBlur?: () => void
  options: Option[]
  placeholder?: string
  disabled?: boolean
  /** Border colour, so the field can match the inputs beside it. */
  className?: string
}

const Rich = ({ o }: { o: Option }) => (
  <span className="flex min-w-0 items-center gap-3.5 py-1.5">
    <span className="shrink-0 overflow-hidden rounded-md ring-1 ring-ink/12">{o.thumb}</span>
    <span className="min-w-0 leading-snug">
      <span className="block font-semibold">{o.label}</span>
      {o.note && <span className="block truncate text-sm font-normal text-muted">{o.note}</span>}
    </span>
  </span>
)

const GAP = 8
/** Seven and a half rows, so it is clear the list goes on. */
const MAX_HEIGHT = 348

/**
 * The site's dropdown. Focus stays on the button while the list is open and the
 * highlighted option is announced from there, as with a native select. The list is
 * drawn outside its section (or inside the open popup), so nothing can clip it.
 */
export function Select({ labelledBy, id, name, value, onChange, onBlur, options, placeholder = 'Choose one', disabled, className, ...aria }: SelectProps) {
  const listId = useId()
  const button = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const typed = useRef({ text: '', at: 0 })
  const [host, setHost] = useState<HTMLElement | null>(null)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const selected = options.findIndex((o) => o.value === value)

  const show = (at = Math.max(selected, 0)) => {
    if (disabled || !options.length) return
    button.current?.focus({ preventScroll: true })
    setHost(button.current?.closest<HTMLElement>('[role="dialog"]') ?? document.body)
    setActive(at)
    setOpen(true)
  }
  const close = () => setOpen(false)
  const choose = (i: number) => {
    close()
    if (options[i] && options[i].value !== value) onChange(options[i].value)
  }

  // Opens below the button, or above it when the space below is too tight.
  useLayoutEffect(() => {
    if (!open || !host) return
    const place = () => {
      const b = button.current?.getBoundingClientRect()
      const p = panel.current
      if (!b || !p || !list.current) return
      const inPage = host === document.body
      const below = window.innerHeight - b.bottom - GAP * 2
      const above = b.top - GAP * 2 - (inPage ? 72 : 0)
      const wanted = Math.min(MAX_HEIGHT, list.current.scrollHeight + 14)
      const up = below < Math.min(wanted, 230) && above > below
      const height = Math.min(wanted, Math.max(up ? above : below, 150))
      const h = host.getBoundingClientRect()
      const origin = inPage ? { x: -window.scrollX, y: -window.scrollY } : { x: h.left + host.clientLeft, y: h.top + host.clientTop }
      Object.assign(p.style, {
        width: `${b.width}px`,
        height: `${height}px`,
        left: `${b.left - origin.x}px`,
        top: `${(up ? b.top - GAP - height : b.bottom + GAP) - origin.y}px`,
        transformOrigin: up ? '50% 100%' : '50% 0%',
      })
    }
    place()
    const outside = (e: PointerEvent) => {
      const t = e.target as Node
      if (!button.current?.contains(t) && !panel.current?.contains(t)) close()
    }
    window.addEventListener('resize', place)
    document.addEventListener('pointerdown', outside)
    return () => {
      window.removeEventListener('resize', place)
      document.removeEventListener('pointerdown', outside)
    }
  }, [open, host])

  // Keeps the highlighted option in view without moving the page.
  useEffect(() => {
    const ul = list.current
    const li = ul?.children[active] as HTMLElement | undefined
    if (!open || !ul || !li) return
    if (li.offsetTop < ul.scrollTop) ul.scrollTop = li.offsetTop
    else if (li.offsetTop + li.offsetHeight > ul.scrollTop + ul.clientHeight) ul.scrollTop = li.offsetTop + li.offsetHeight - ul.clientHeight
  }, [active, open])

  /** Typing jumps to the first option that starts with those letters. */
  const search = (char: string) => {
    const now = Date.now()
    typed.current = { text: (now - typed.current.at < 700 ? typed.current.text : '') + char.toLowerCase(), at: now }
    const { text } = typed.current
    const from = open ? active : Math.max(selected, 0)
    const order = options.map((_, i) => (from + i + (text.length === 1 ? 1 : 0)) % options.length)
    const hit = order.find((i) => options[i].label.toLowerCase().startsWith(text))
    if (!open) show(hit)
    else if (hit !== undefined) setActive(hit)
  }

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.ctrlKey || e.metaKey) return
    const last = options.length - 1
    const typing = Date.now() - typed.current.at < 700
    if (e.key.length === 1 && !e.altKey && (e.key !== ' ' || (open && typing))) {
      e.preventDefault()
      return search(e.key)
    }
    if (!open) {
      if (!['ArrowDown', 'ArrowUp', 'Enter', ' ', 'Home', 'End'].includes(e.key)) return
      e.preventDefault()
      return show(e.key === 'Home' ? 0 : e.key === 'End' ? last : undefined)
    }
    if (e.key === 'Tab') return choose(active)
    const to: Record<string, number> = {
      ArrowDown: Math.min(active + 1, last),
      ArrowUp: Math.max(active - 1, 0),
      PageDown: Math.min(active + 6, last),
      PageUp: Math.max(active - 6, 0),
      Home: 0,
      End: last,
    }
    if (e.key in to) setActive(to[e.key])
    else if (e.key === 'Enter' || e.key === ' ') choose(active)
    else if (e.key === 'Escape') {
      // Closes the list only, not the popup around it.
      e.stopPropagation()
      close()
    } else return
    e.preventDefault()
  }

  return (
    <>
      <button
        ref={button}
        type="button"
        role="combobox"
        id={id}
        name={name}
        disabled={disabled}
        aria-labelledby={labelledBy}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-activedescendant={open ? `${listId}-${active}` : undefined}
        {...aria}
        onClick={() => (open ? close() : show())}
        onKeyDown={onKeyDown}
        onKeyUp={(e) => e.key === ' ' && e.preventDefault()}
        onBlur={() => {
          close()
          onBlur?.()
        }}
        className={cx(
          'group/select flex min-h-13 w-full min-w-0 items-center justify-between gap-3 rounded-xl border bg-surface pr-2.5 pl-4 elite:rounded-2xl text-left text-base text-ink transition-[border-color,box-shadow] duration-300 focus:outline-none focus-visible:border-strong focus-visible:ring-4 focus-visible:ring-accent/15 disabled:opacity-60',
          open ? 'border-strong ring-4 ring-accent/15' : cx('hover:border-accent', className ?? 'border-line'),
        )}
      >
        {options[selected]?.thumb ? <Rich o={options[selected]} /> : <span className={cx('truncate', selected < 0 && 'text-muted')}>{options[selected]?.label ?? placeholder}</span>}
        <span
          aria-hidden="true"
          className={cx('grid size-8 shrink-0 place-items-center rounded-lg transition-colors duration-300', open ? 'bg-strong text-white' : 'bg-accent/10 text-link group-hover/select:bg-accent/18')}
        >
          <ChevronDown strokeWidth={2.4} className={cx('size-4 transition-transform duration-300 ease-out', open && 'rotate-180')} />
        </span>
      </button>
      {host &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                ref={panel}
                className="absolute z-[45] flex flex-col rounded-2xl border border-accent/30 bg-surface p-1.5 text-ink shadow-[0_28px_64px_-24px_rgb(4_24_36/0.5),0_6px_18px_-8px_rgb(4_24_36/0.2)]"
                initial={{ opacity: 0, y: -10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.985, transition: { duration: 0.16 } }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                // Keeps focus on the button while choosing.
                onMouseDown={(e) => e.preventDefault()}
              >
                <ul ref={list} role="listbox" id={listId} aria-labelledby={labelledBy} tabIndex={-1} className="slim-scrollbar relative min-h-0 flex-1 overflow-y-auto overscroll-contain">
                  {options.map((o, i) => (
                    <li
                      key={o.value}
                      id={`${listId}-${i}`}
                      role="option"
                      aria-selected={i === selected}
                      onMouseMove={() => i !== active && setActive(i)}
                      onClick={() => choose(i)}
                      className={cx(
                        'flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-[0.625rem] px-3 py-2 leading-snug transition-colors duration-150',
                        i === selected ? cx('font-semibold text-deep', i === active ? 'bg-accent/20' : 'bg-accent/12') : cx('text-ink', i === active && 'bg-accent/10'),
                      )}
                    >
                      {o.thumb ? <Rich o={o} /> : o.label}
                      {i === selected && <Check aria-hidden="true" strokeWidth={2.6} className="size-4 shrink-0 text-link" />}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>,
          host,
        )}
    </>
  )
}
