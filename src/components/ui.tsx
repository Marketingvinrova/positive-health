import { motion, useReducedMotion, useScroll, useTransform, type HTMLMotionProps, type Variants } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Cross } from 'lucide-react'
import { useRef, useState, type ButtonHTMLAttributes, type PointerEvent, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { site } from '../data/site'
import { useElite, useEntrance } from '../lib/look'

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ')
export { cx }

/* ---------- Brand ---------- */

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <path d="M15.5 3h9a2 2 0 0 1 2 2v8.5H35a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-8.5V35a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-8.5H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h8.5V5a2 2 0 0 1 2-2z" fill="var(--color-accent)" />
      <path d="M6.5 20.8h7.8l3.1-7 5 12.6 3.3-5.6h7.8" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cx('inline-flex items-center gap-2.5 whitespace-nowrap font-display text-[1.3rem] font-bold tracking-tight max-[24rem]:gap-2 max-[24rem]:text-[1.1rem]', className)}>
      <LogoMark className="size-9 max-[24rem]:size-8" />
      {site.name}
    </span>
  )
}

/* ---------- Buttons ---------- */

const variants = {
  accent: 'bg-strong text-white hover:bg-strong-hover shadow-[0_14px_30px_-14px_var(--color-accent)] elite:bg-linear-to-r elite:from-strong-hover elite:to-strong',
  navy: 'bg-contrast text-on-contrast hover:bg-strong hover:text-white',
  tint: 'bg-tint text-navy hover:bg-white',
  outlineLight: 'border border-white/70 text-white hover:bg-white hover:text-navy elite:border-white/35 elite:bg-white/10 elite:backdrop-blur-md',
  outline: 'border border-ink/25 text-ink hover:border-contrast hover:bg-contrast hover:text-on-contrast elite:bg-surface/50',
}
type Variant = keyof typeof variants
const arrows = { right: ArrowRight, up: ArrowUpRight }

interface ActionProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: 'md' | 'lg'
  arrow?: keyof typeof arrows
  /** A page or section on this site. */
  to?: string
  /** A phone, email or outside address. */
  href?: string
  children: ReactNode
}

/** Variation One: a firm rounded rectangle. Variation Two: a pill whose arrow sits in its own circle. */
export function Action({ variant = 'accent', size = 'md', arrow, to, href, className, children, ...rest }: ActionProps) {
  const Arrow = arrow && arrows[arrow]
  const cls = cx(
    'group/btn sheen inline-flex items-center justify-center gap-3 rounded-xl font-bold whitespace-nowrap transition duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] disabled:opacity-60 elite:rounded-full elite:font-semibold',
    size === 'lg' ? 'min-h-14 px-7 text-[1.0625rem]' : 'min-h-12 px-5 text-[0.9688rem]',
    arrow && (size === 'lg' ? 'elite:pr-2' : 'elite:pr-1.5'),
    variants[variant],
    className,
  )
  const body = (
    <>
      {children}
      {Arrow && (
        <span aria-hidden="true" className={cx('elite:grid elite:place-items-center elite:rounded-full elite:bg-current/14', size === 'lg' ? 'elite:size-10' : 'elite:size-9')}>
          <Arrow className={cx('size-[1.15em] transition-transform duration-300', arrow === 'up' ? 'group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5' : 'group-hover/btn:translate-x-1 elite:group-hover/btn:-rotate-45 elite:group-hover/btn:translate-x-0')} />
        </span>
      )}
    </>
  )
  if (to) return <Link to={to} className={cls}>{body}</Link>
  if (href) return <a href={href} className={cls}>{body}</a>
  return <button type="button" className={cls} {...rest}>{body}</button>
}

export function TextLink({ to, children, className }: { to: string; children: ReactNode; className?: string }) {
  return (
    <Link to={to} className={cx('group/link inline-flex min-h-11 items-center gap-2 font-bold text-link transition-colors hover:text-ink', className)}>
      {children}
      <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover/link:translate-x-1" />
    </Link>
  )
}

/* ---------- Photos ---------- */

/** Unsplash image address. Pass `ratio` (width / height) to have the crop follow faces. */
export const photoUrl = (id: string, w: number, ratio?: number) =>
  `https://images.unsplash.com/photo-${id}?w=${w}${ratio ? `&h=${Math.round(w / ratio)}&fit=crop&crop=faces` : ''}&q=75&auto=format`

interface PhotoProps {
  /** An Unsplash photo ID, or a function that gives the address for a width. */
  id: string | ((w: number) => string)
  alt: string
  className?: string
  /** How wide the picture is drawn, so phones fetch a small file. */
  sizes: string
  faces?: number
  widths?: number[]
  eager?: boolean
  onReady?: () => void
}

/** Responsive photo. A dropped request is tried twice more; after that a branded panel takes its place. */
export function Photo({ id, alt, className, sizes, faces, widths = [400, 700, 1000, 1500], eager, onReady }: PhotoProps) {
  const [attempt, setAttempt] = useState(0)
  const url = (w: number) => (typeof id === 'string' ? photoUrl(id, w, faces) : id(w))
  if (attempt > 2)
    return (
      <span role={alt ? 'img' : undefined} aria-label={alt || undefined} className={cx('grid place-items-center bg-linear-to-br from-petrol to-navy', className)}>
        <Cross aria-hidden="true" className="size-10 text-tint/40" />
      </span>
    )
  return (
    <img
      key={attempt}
      src={url(widths[1])}
      srcSet={widths.map((w) => `${url(w)} ${w}w`).join(', ')}
      sizes={sizes}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
      className={cx(!className?.includes('bg-') && 'bg-navy/10', 'object-cover text-transparent', className)}
      onLoad={onReady}
      onError={() => {
        setTimeout(() => setAttempt(attempt + 1), 700 * (attempt + 1))
        if (attempt === 2) onReady?.()
      }}
    />
  )
}

/* ---------- Motion ---------- */

export const ease = [0.22, 1, 0.36, 1] as const

export function Reveal({ delay = 0, y = 28, ...rest }: HTMLMotionProps<'div'> & { delay?: number; y?: number }) {
  return (
    <motion.div
      initial={useEntrance({ opacity: 0, y })}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, ease, delay }}
      {...rest}
    />
  )
}

/** A list whose items arrive one after another. Give each item `variants={rise}`. */
export function Stagger({ gap = 0.08, amount = 0.05, ...rest }: HTMLMotionProps<'ul'> & { gap?: number; amount?: number }) {
  return <motion.ul initial={useEntrance('hidden')} whileInView="show" viewport={{ once: true, amount }} variants={{ hidden: {}, show: { transition: { staggerChildren: gap } } }} {...rest} />
}
export const rise: Variants = { hidden: { opacity: 0, y: 34 }, show: { opacity: 1, y: 0, transition: { duration: 0.75, ease } } }

/** Uncovers a picture from the bottom up while it settles into place. The outer box is what is
    watched: a picture that is still fully covered would never count as being in view. */
export function Unveil({ className, delay = 0, children }: { className?: string; delay?: number; children: ReactNode }) {
  return (
    <motion.div className={cx('overflow-hidden', className)} initial={useEntrance('hidden')} whileInView="show" viewport={{ once: true, amount: 0.2 }}>
      <motion.div className="size-full" variants={{ hidden: { clipPath: 'inset(100% 0% 0% 0%)' }, show: { clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 1.1, ease, delay } } }}>
        <motion.div className="size-full" variants={{ hidden: { scale: 1.16 }, show: { scale: 1, transition: { duration: 1.5, ease, delay } } }}>
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

/** Fills its (positioned) parent and drifts a little slower than the page. */
export function Parallax({ by = 48, className, children }: { by?: number; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], still ? [0, 0] : [-by, by])
  return (
    <div ref={ref} className={cx('absolute inset-0 overflow-hidden', className)}>
      <motion.div className="absolute inset-x-0 [&>*]:size-full" style={{ y, top: -by, bottom: -by }}>
        {children}
      </motion.div>
    </div>
  )
}

/** Moves the light in `.spot` cards to the pointer. Put it on the list that holds them. */
export const spotlight = {
  onPointerMove: (e: PointerEvent<HTMLElement>) => {
    const card = (e.target as Element).closest<HTMLElement>('.spot')
    if (!card || e.pointerType !== 'mouse') return
    const b = card.getBoundingClientRect()
    card.style.setProperty('--x', `${e.clientX - b.left}px`)
    card.style.setProperty('--y', `${e.clientY - b.top}px`)
  },
}

/**
 * Section heading. Variation One rises as one block with its section. Variation Two
 * lifts each word into place and closes in the accent colour (`tail` = how many words).
 */
export function Title({ children, tail = 2, className }: { children: string; tail?: number; className?: string }) {
  const elite = useElite()
  const start = useEntrance('hidden')
  if (!elite) return <h2 className={cx('h-section', className)}>{children}</h2>
  const words = children.split(' ')
  return (
    <motion.h2 className={cx('h-section', className)} initial={start} whileInView="show" viewport={{ once: true, amount: 0.4 }} variants={{ hidden: {}, show: { transition: { staggerChildren: 0.045 } } }}>
      {words.map((w, i) => (
        <span key={i}>
          {/* The clip needs room for descenders, taken back with a negative margin. */}
          <span className="-mb-[0.18em] inline-block overflow-hidden pb-[0.18em] align-bottom">
            <motion.span className={cx('inline-block', i >= words.length - tail && 'text-link')} variants={{ hidden: { y: '115%' }, show: { y: 0, transition: { duration: 0.85, ease } } }}>
              {w}
            </motion.span>
          </span>{' '}
        </span>
      ))}
    </motion.h2>
  )
}

/* ---------- Honest labels ---------- */

/** Marks invented people and details. Disappears once `site.verified` is true. */
export function SampleTag({ children, dark, className }: { children: ReactNode; dark?: boolean; className?: string }) {
  if (site.verified) return null
  return (
    <span className={cx('inline-flex items-center rounded-full border px-3 py-1 text-[0.8125rem] leading-snug font-medium', dark ? 'border-white/30 text-white/85' : 'border-ink/20 text-muted', className)}>
      {children}
    </span>
  )
}

/* ---------- Page header for inner pages ---------- */

export function PageHeader({ title, intro, photo, alt, children }: { title: string; intro?: string; photo?: string; alt?: string; children?: ReactNode }) {
  const elite = useElite()
  if (elite)
    return (
      <header className="shell grid items-center gap-10 pt-32 pb-10 lg:min-h-[34rem] lg:grid-cols-12 lg:pt-36">
        <Reveal className={cx('relative z-10', photo ? 'lg:col-span-7' : 'lg:col-span-10')}>
          {children}
          <h1 className="text-[clamp(2.7rem,1.3rem+5vw,6rem)] leading-[0.98]">{title}</h1>
          {intro && <p className="mt-6 max-w-xl text-lg text-muted lg:text-xl">{intro}</p>}
        </Reveal>
        {photo && (
          <Unveil className="relative h-72 rounded-[2.5rem] rounded-tl-[7rem] shadow-lift sm:h-96 lg:col-span-5 lg:h-[27rem] lg:rounded-tl-[11rem]">
            <Photo id={photo} alt={alt ?? ''} eager sizes="(min-width: 1024px) 40vw, 100vw" widths={[600, 900, 1400]} className="size-full" />
          </Unveil>
        )}
      </header>
    )
  return (
    <header className="on-dark relative isolate overflow-hidden bg-navy text-white">
      {photo && (
        <>
          <Parallax by={40} className="-z-20">
            <Photo id={photo} alt={alt ?? ''} eager sizes="100vw" widths={[800, 1200, 1800, 2400]} />
          </Parallax>
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-navy via-navy/90 to-navy/35 max-md:to-navy/80" />
        </>
      )}
      <div className="shell flex min-h-[26rem] flex-col justify-end pt-36 pb-14 lg:min-h-[32rem] lg:pb-20">
        <Reveal className="max-w-3xl">
          {children}
          <h1 className="text-[clamp(2.4rem,1.5rem+3.4vw,4.25rem)]">{title}</h1>
          {intro && <p className="mt-5 max-w-2xl text-lg text-white/85">{intro}</p>}
        </Reveal>
      </div>
    </header>
  )
}
