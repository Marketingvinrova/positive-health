import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { useState } from 'react'
import { cx, ease, Photo, Reveal, TextLink, Title } from '../components/ui'
import { services } from '../data/content'
import { useElite } from '../lib/look'

const intro = 'Six services that take you from a first question to a full recovery.'
interface ListProps {
  active: number
  setActive: (i: number) => void
}

export function Services() {
  const elite = useElite()
  const [active, setActive] = useState(0)
  return (
    <section id="services" data-major className={cx('section-pad', !elite && 'bg-mist')}>
      <div className="shell">
        <Reveal className={elite ? 'grid items-end gap-6 lg:grid-cols-[2.2fr_1fr] lg:gap-16' : 'max-w-3xl'}>
          <Title tail={3}>Care for every step, not just the appointment.</Title>
          <p className={cx('text-lg text-muted', !elite && 'mt-5')}>{intro}</p>
        </Reveal>
        {elite ? <Panels active={Math.max(active, 0)} setActive={setActive} /> : <List active={active} setActive={setActive} />}
      </div>
    </section>
  )
}

/** Variation One: a large interactive list; the picture follows whichever service is open. */
function List({ active, setActive }: ListProps) {
  return (
    <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
      <Reveal className="relative hidden overflow-hidden rounded-[1.75rem] lg:block">
        {services.map((s, i) => (
          <motion.div key={s.title} aria-hidden={i !== active} initial={false} animate={{ opacity: i === active ? 1 : 0, scale: i === active ? 1 : 1.06 }} transition={{ duration: 0.7, ease }} className="absolute inset-0">
            <Photo id={s.photo} alt={i === active ? s.alt : ''} sizes="45vw" className="size-full" />
          </motion.div>
        ))}
      </Reveal>
      <ul className="border-t border-ink/15">
        {services.map((s, i) => {
          const on = i === active
          return (
            <li key={s.title} className="border-b border-ink/15">
              <h3 className="tracking-normal">
                <button type="button" id={`service-${i}`} aria-expanded={on} aria-controls={`service-panel-${i}`} onClick={() => setActive(on ? -1 : i)} className="group flex w-full items-center justify-between gap-6 py-5 text-left lg:py-6">
                  <span className={cx('text-[clamp(1.3rem,1rem+1.1vw,1.85rem)] leading-tight transition duration-300', on ? 'text-link' : 'group-hover:translate-x-1.5 group-hover:text-link')}>{s.title}</span>
                  <span className={cx('grid size-11 shrink-0 place-items-center rounded-full transition duration-400', on ? 'rotate-45 bg-contrast text-on-contrast' : 'bg-surface text-ink group-hover:bg-tint group-hover:text-navy')}>
                    <Plus aria-hidden="true" className="size-5" />
                  </span>
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {on && (
                  <motion.div
                    id={`service-panel-${i}`}
                    role="region"
                    aria-labelledby={`service-${i}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease }}
                    className="overflow-hidden"
                  >
                    <div className="pb-6 lg:pr-16">
                      <Photo id={s.photo} alt={s.alt} sizes="100vw" className="mb-5 aspect-[16/10] w-full rounded-2xl lg:hidden" />
                      <p className="max-w-lg text-lg text-muted">{s.text}</p>
                      <TextLink to={s.to} className="mt-2">
                        {s.cta}
                      </TextLink>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

/** Variation Two: six pictures side by side (stacked on phones). The chosen one opens out to show its details. */
function Panels({ active, setActive }: ListProps) {
  return (
    <Reveal className="mt-10 lg:mt-14">
      <ul className="flex h-[47rem] flex-col gap-2.5 lg:h-[36rem] lg:flex-row lg:gap-3">
        {services.map((s, i) => {
          const on = i === active
          return (
            <li
              key={s.title}
              onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)}
              className="on-dark group relative isolate min-h-0 min-w-0 basis-0 overflow-hidden rounded-[1.75rem] text-white transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:rounded-[2.25rem]"
              style={{ flexGrow: on ? 6.5 : 1 }}
            >
              <Photo id={s.photo} alt={on ? s.alt : ''} sizes="(min-width: 1024px) 50vw, 100vw" className="absolute top-1/2 left-1/2 -z-20 h-full w-full max-w-none -translate-1/2 transition-transform duration-1000 group-hover:scale-104 lg:w-[max(100%,44rem)]" />
              <span aria-hidden="true" className={cx('absolute inset-0 -z-10 transition-colors duration-500', on ? 'bg-navy/10' : 'bg-navy/64 group-hover:bg-navy/50')} />
              <span aria-hidden="true" className={cx('absolute inset-0 -z-10 bg-linear-to-t from-navy-deep/90 via-navy-deep/25 via-50% to-transparent transition-opacity duration-500', !on && 'opacity-60')} />
              <h3 className="contents">
                <button
                  type="button"
                  id={`service-${i}`}
                  aria-expanded={on}
                  aria-controls={`service-panel-${i}`}
                  onClick={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="absolute inset-0 z-10 rounded-[inherit] text-left -outline-offset-6"
                >
                  <span
                    className={cx(
                      'absolute left-5 font-display leading-tight font-semibold tracking-tight whitespace-nowrap transition duration-500',
                      'bottom-1/2 translate-y-1/2 text-lg',
                      'lg:bottom-7 lg:left-1/2 lg:-translate-x-1/2 lg:translate-y-0 lg:rotate-180 lg:[writing-mode:vertical-rl]',
                      on ? 'opacity-0' : 'opacity-100',
                    )}
                  >
                    {s.title}
                  </span>
                </button>
              </h3>
              <div id={`service-panel-${i}`} role="region" aria-labelledby={`service-${i}`} inert={!on} className={cx('pointer-events-none absolute inset-x-0 bottom-0 z-20 p-5 transition duration-500 sm:p-7 lg:w-[28rem] lg:p-8 xl:w-[34rem] xl:p-9', on ? 'opacity-100 delay-200' : 'translate-y-5 opacity-0')}>
                <p aria-hidden="true" className="font-display text-[clamp(1.6rem,1.1rem+1.7vw,2.6rem)] leading-tight font-medium tracking-[-0.035em]">{s.title}</p>
                <p className="mt-2.5 max-w-md text-white/88 lg:text-lg">{s.text}</p>
                <TextLink to={s.to} className="pointer-events-auto mt-4 rounded-full bg-white px-5 text-navy! hover:bg-tint">
                  {s.cta}
                </TextLink>
              </div>
            </li>
          )
        })}
      </ul>
    </Reveal>
  )
}
