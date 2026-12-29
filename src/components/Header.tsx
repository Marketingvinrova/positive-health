import { AnimatePresence, motion, type Variants } from 'framer-motion'
import { ChevronDown, Menu, Phone, X } from 'lucide-react'
import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { Link } from 'react-router-dom'
import { menu, moreMenu, site, tel } from '../data/site'
import { useDialog, useDismiss } from '../lib/hooks'
import { useElite } from '../lib/look'
import { useActiveMenu, useScrolledPast } from '../lib/scroll'
import { Customizer } from './Customizer'
import { Action, cx, ease, Logo } from './ui'

/** Variation One sits on the navy hero, Variation Two on light glass, so their link colours differ. */
const item = (on: boolean, elite: boolean) =>
  elite
    ? cx('relative isolate rounded-full px-4 py-2 font-medium whitespace-nowrap transition-colors duration-300', on ? 'text-deep' : 'text-ink/75 hover:text-ink')
    : cx(
        'relative rounded-md py-2.5 font-medium whitespace-nowrap transition-colors duration-300',
        'after:absolute after:inset-x-0 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-white/45 after:transition-transform after:duration-400 hover:after:scale-x-100',
        on ? 'text-white after:hidden' : 'text-white/80 hover:text-white',
      )
const inMore = (active: string) => moreMenu.some((m) => m.to === active)

/** Marks the current item, and slides from one item to the next: a line, or a soft pill. */
function Marker() {
  const elite = useElite()
  return (
    <motion.span
      layoutId={elite ? 'menu-pill' : 'menu-line'}
      className={elite ? 'absolute inset-0 -z-10 rounded-full bg-chip' : 'absolute inset-x-0 bottom-1 h-0.5 rounded-full bg-tint'}
      transition={{ type: 'spring', stiffness: 380, damping: 34 }}
    />
  )
}

export function Header() {
  const solid = useScrolledPast(24)
  const active = useActiveMenu()
  const elite = useElite()
  const [open, setOpen] = useState(false)

  return (
    <>
      <div
        className={
          elite
            ? 'fixed inset-x-0 top-0 z-50 px-3 pt-3 text-ink md:px-6'
            : cx(
                'on-dark fixed inset-x-0 top-0 z-50 text-white transition-[background-color,box-shadow,backdrop-filter] duration-500',
                solid ? 'bg-navy/95 shadow-[0_10px_40px_-18px_rgb(0_0_0/0.6)] backdrop-blur-xl' : 'bg-transparent',
              )
        }
      >
        <div
          className={
            elite
              ? cx('glass mx-auto flex items-center justify-between gap-4 rounded-full pr-2 pl-5 transition-[height,max-width] duration-700 ease-out sm:pl-6', solid ? 'h-15 max-w-[78rem]' : 'h-17 max-w-[1440px]')
              : cx('shell flex items-center justify-between gap-5 transition-[height] duration-500', solid ? 'h-18' : 'h-22')
          }
        >
          <Link to="/" aria-label={`${site.name}, home`} className="rounded-lg">
            <Logo />
          </Link>
          <nav aria-label="Main" className="hidden nav:block">
            <ul className={cx('flex items-center', elite ? 'gap-1' : 'gap-[clamp(1.5rem,2.8vw,3rem)]')}>
              {menu.map((m) => (
                <li key={m.to}>
                  <Link to={m.to} aria-current={active === m.to ? 'true' : undefined} className={cx('block', item(active === m.to, elite))}>
                    {m.label}
                    {active === m.to && <Marker />}
                  </Link>
                </li>
              ))}
              <MoreMenu active={active} />
            </ul>
          </nav>
          <div className="flex items-center gap-1 sm:gap-2">
            <Customizer />
            <Action to="/appointment" className="max-sm:hidden">
              Book an Appointment
            </Action>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className={cx('grid size-12 place-items-center rounded-xl transition-colors elite:rounded-full nav:hidden', elite ? 'hover:bg-ink/8' : 'hover:bg-white/12')}
            >
              <Menu aria-hidden="true" className="size-6" />
            </button>
          </div>
        </div>
      </div>
      <AnimatePresence>{open && <MobileMenu active={active} onClose={() => setOpen(false)} />}</AnimatePresence>
    </>
  )
}

const panel: Variants = {
  shut: { opacity: 0, y: -14, scale: 0.98 },
  open: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.3, ease, staggerChildren: 0.035, delayChildren: 0.04 } },
  leave: { opacity: 0, y: -8, scale: 0.985, transition: { duration: 0.16 } },
}
const row: Variants = { shut: { opacity: 0, y: -6 }, open: { opacity: 1, y: 0, transition: { duration: 0.28, ease } } }

/** "More" on wide screens: a floating panel of links. */
function MoreMenu({ active }: { active: string }) {
  const ref = useRef<HTMLLIElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const byKeyboard = useRef(false)
  const elite = useElite()
  const [open, setOpen] = useState(false)
  useDismiss(ref, open, () => setOpen(false))

  const links = () => [...(ref.current?.querySelectorAll('a') ?? [])]
  useEffect(() => {
    if (open && byKeyboard.current) links()[0]?.focus()
    byKeyboard.current = false
  }, [open])

  const closeAndReturn = () => {
    button.current?.focus({ preventScroll: true })
    setOpen(false)
  }
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && open) return closeAndReturn()
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) return
    if (!open) {
      if (e.key !== 'ArrowDown') return
      e.preventDefault()
      byKeyboard.current = true
      return setOpen(true)
    }
    e.preventDefault()
    const all = links()
    const at = all.indexOf(document.activeElement as HTMLAnchorElement)
    const to = e.key === 'Home' ? 0 : e.key === 'End' ? all.length - 1 : e.key === 'ArrowDown' ? at + 1 : at < 0 ? all.length - 1 : at - 1
    all[(to + all.length) % all.length].focus()
  }
  const current = inMore(active)

  return (
    <li ref={ref} className="relative" onKeyDown={onKeyDown} onBlur={(e) => e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}>
      <button ref={button} type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="more-menu" className={cx('flex items-center gap-1.5', item(current || open, elite))}>
        More
        <ChevronDown aria-hidden="true" strokeWidth={2.4} className={cx('size-4 transition-transform duration-300 ease-out', open && 'rotate-180', open && !elite && 'text-tint')} />
        {current && <Marker />}
      </button>
      <div id="more-menu" className="on-light pointer-events-none absolute top-full left-1/2 w-[21rem] -translate-x-1/2 pt-5.5">
        <AnimatePresence>
          {open && (
            <motion.ul
              className="pointer-events-auto divide-y divide-line rounded-2xl border border-accent/30 bg-surface px-2 text-ink shadow-[0_28px_64px_-24px_rgb(5_31_45/0.6),0_6px_18px_-8px_rgb(5_31_45/0.25)] elite:divide-transparent elite:rounded-[1.75rem] elite:py-1"
              style={{ transformOrigin: '50% 0%' }}
              variants={panel}
              initial="shut"
              animate="open"
              exit="leave"
            >
              {moreMenu.map(({ to, label, note, icon: Icon }) => {
                const on = active === to
                return (
                  <motion.li key={to} variants={row} className="py-1.5 elite:py-0.5">
                    <Link
                      to={to}
                      onClick={closeAndReturn}
                      aria-current={on ? 'true' : undefined}
                      className={cx('group/more flex items-center gap-3.5 rounded-xl p-2 transition-colors duration-200 elite:rounded-[1.25rem]', on ? 'bg-accent/14' : 'hover:bg-accent/9')}
                    >
                      <span
                        className={cx(
                          'grid size-11 shrink-0 place-items-center rounded-xl transition duration-300 group-hover/more:scale-105 elite:rounded-full',
                          on ? 'bg-strong text-white' : 'bg-chip text-deep group-hover/more:bg-strong group-hover/more:text-white',
                        )}
                      >
                        <Icon aria-hidden="true" strokeWidth={1.8} className="size-5" />
                      </span>
                      <span className="min-w-0">
                        <span className={cx('block leading-snug font-semibold transition-colors duration-200', on ? 'text-deep' : 'text-ink group-hover/more:text-deep')}>{label}</span>
                        <span className="block text-sm leading-snug text-muted">{note}</span>
                      </span>
                    </Link>
                  </motion.li>
                )
              })}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </li>
  )
}

function MobileMenu({ active, onClose }: { active: string; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const [more, setMore] = useState(inMore(active))
  useDialog(ref, onClose)
  const line = 'flex min-h-15 w-full items-center justify-between gap-4 text-left font-display text-[1.375rem] font-semibold'
  return (
    <motion.div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      tabIndex={-1}
      className="on-dark fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-navy text-white focus:outline-none elite:island nav:hidden"
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10, transition: { duration: 0.18 } }}
      transition={{ duration: 0.35, ease }}
    >
      <div className="flex h-22 shrink-0 items-center justify-between px-5 md:px-10">
        <Logo />
        <button type="button" onClick={onClose} aria-label="Close menu" className="grid size-12 place-items-center rounded-xl bg-white/10 hover:bg-white/20 elite:rounded-full">
          <X aria-hidden="true" className="size-6" />
        </button>
      </div>
      <nav aria-label="Mobile" className="flex-1 px-5 py-2 md:px-10">
        <ul className="divide-y divide-white/12">
          {menu.map((m) => (
            <li key={m.to}>
              <Link to={m.to} onClick={onClose} aria-current={active === m.to ? 'true' : undefined} className={cx(line, active === m.to && 'text-tint')}>
                {m.label}
              </Link>
            </li>
          ))}
          <li>
            <button type="button" onClick={() => setMore(!more)} aria-expanded={more} aria-controls="more-mobile" className={cx(line, inMore(active) && 'text-tint')}>
              More
              <span aria-hidden="true" className={cx('grid size-10 place-items-center rounded-xl transition-colors duration-300 elite:rounded-full', more ? 'bg-tint text-navy' : 'bg-white/10 text-white')}>
                <ChevronDown strokeWidth={2.4} className={cx('size-5 transition-transform duration-300 ease-out', more && 'rotate-180')} />
              </span>
            </button>
            <div id="more-mobile">
              <AnimatePresence initial={false}>
                {more && (
                  <motion.div className="overflow-hidden" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.32, ease }}>
                    <ul className="mb-4 divide-y divide-white/10 rounded-2xl border border-white/12 bg-white/6 px-2">
                      {moreMenu.map(({ to, label, icon: Icon }) => {
                        const on = active === to
                        return (
                          <li key={to} className="py-1">
                            <Link to={to} onClick={onClose} aria-current={on ? 'true' : undefined} className={cx('flex min-h-13 items-center gap-3.5 rounded-xl px-2 text-lg font-medium transition-colors', on ? 'bg-white/10 text-tint' : 'hover:bg-white/8')}>
                              <span className={cx('grid size-10 shrink-0 place-items-center rounded-xl elite:rounded-full', on ? 'bg-tint text-navy' : 'bg-white/10 text-tint')}>
                                <Icon aria-hidden="true" strokeWidth={1.8} className="size-5" />
                              </span>
                              {label}
                            </Link>
                          </li>
                        )
                      })}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </li>
        </ul>
      </nav>
      {/* The click bubbles up from the link, so the menu closes on the way to the form. */}
      <div className="grid shrink-0 gap-3 px-5 pt-4 pb-8 md:px-10" onClick={onClose}>
        <Action to="/appointment" size="lg" arrow="right">
          Book an Appointment
        </Action>
        <Action href={tel(site.emergencyPhone)} size="lg" variant="outlineLight">
          <Phone aria-hidden="true" className="size-5" /> Emergency {site.emergencyPhone}
        </Action>
      </div>
    </motion.div>
  )
}
