import { animate, useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { cx, Reveal } from '../components/ui'
import { stats } from '../data/site'
import { useElite, useEntrance } from '../lib/look'

function Counter({ value, suffix, className }: { value: number; suffix: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const seen = useInView(ref, { once: true, amount: 0.6 })
  const still = useReducedMotion()
  // Counts once per visit to the page, not again when the design changes.
  const count = useEntrance(true) && !still
  useEffect(() => {
    if (!seen || !count) return
    const run = animate(0, value, {
      duration: 1.9,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (n) => {
        if (ref.current) ref.current.textContent = String(Math.round(n))
      },
    })
    return () => run.stop()
  }, [seen, count, value])
  return (
    <>
      <span aria-hidden="true" className="tabular-nums">
        <span ref={ref}>{count ? 0 : value}</span>
        <span className={className}>{suffix}</span>
      </span>
      <span className="sr-only">
        {value}
        {suffix}
      </span>
    </>
  )
}

const beat = 'M0 286h420l20-9 20 9h36l18-42 30 62 24-34 16 14h856'

export function Stats() {
  return useElite() ? <EliteStats /> : <ClassicStats />
}

function ClassicStats() {
  return (
    <section aria-label="Positive Health in numbers" className="on-dark relative isolate overflow-hidden bg-navy py-20 text-white lg:py-28">
      <div aria-hidden="true" className="glow-drift absolute inset-y-[-30%] right-[-10%] -z-10 w-[55%] bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-petrol)_75%,transparent),transparent)]" />
      <svg viewBox="0 0 1440 320" preserveAspectRatio="none" fill="none" aria-hidden="true" className="absolute inset-0 -z-10 size-full">
        <path d={beat} stroke="var(--color-tint)" strokeOpacity="0.09" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        <path d={beat} pathLength={100} className="pulse-run" stroke="var(--color-accent)" strokeOpacity="0.6" strokeWidth="2.5" />
      </svg>
      <div className="shell">
        <ul className="grid gap-y-12 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-white/15">
          {stats.map((s, i) => (
            <li key={s.label} className="lg:px-8 lg:first:pl-0 lg:last:pr-0">
              <Reveal delay={i * 0.1}>
                <p className="font-display text-[clamp(3.75rem,2.5rem+3.6vw,5.75rem)] leading-none font-extrabold tracking-[-0.04em]">
                  <Counter value={s.value} suffix={s.suffix} className="text-accent" />
                </p>
                <p className="mt-4 font-display text-xl font-bold">{s.label}</p>
                <p className="mt-1 text-white/75">{s.note}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** An inset gradient panel: one figure fills the left side, the others step around it on glass. */
function EliteStats() {
  const places = ['lg:col-span-5 lg:row-span-2', 'lg:col-span-3', 'lg:col-span-4', 'lg:col-span-7']
  return (
    <section aria-label="Positive Health in numbers" className="px-3 md:px-6">
      <div className="on-dark island relative isolate mx-auto max-w-[1560px] overflow-hidden rounded-[2.5rem] py-10 text-white lg:rounded-[4rem] lg:py-16">
        <div aria-hidden="true" className="glow-drift absolute top-[-20%] left-[20%] -z-10 h-[90%] w-[60%] bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-bright)_30%,transparent),transparent)]" />
        <ul className="shell grid gap-3 sm:grid-cols-2 lg:grid-cols-12 lg:grid-rows-2 lg:gap-4">
          {stats.map((s, i) => (
            <li key={s.label} className={places[i]}>
              <Reveal delay={i * 0.1} className={cx('relative flex h-full flex-col justify-between gap-8 overflow-hidden rounded-[1.9rem] border border-white/16 p-6 lg:rounded-[2.5rem] lg:p-9', i === 0 ? 'bg-white/14' : 'bg-white/8', i === 3 && 'lg:flex-row lg:items-end')}>
                <p className={cx('font-display leading-[0.85] font-light tracking-[-0.07em]', i === 0 ? 'text-[clamp(5.5rem,3rem+10vw,13rem)] lg:mt-auto' : 'text-[clamp(4rem,2.6rem+3.6vw,6.5rem)]')}>
                  <Counter value={s.value} suffix={s.suffix} className="text-tint" />
                </p>
                <div className={cx(i === 3 && 'lg:max-w-64 lg:text-right')}>
                  <p className="font-display text-xl font-semibold tracking-tight lg:text-2xl">{s.label}</p>
                  <p className="mt-1 text-white/95">{s.note}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
