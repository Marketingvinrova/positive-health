import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cx, Photo, Reveal, rise, spotlight, Stagger, Title } from '../components/ui'
import { departments, type Department } from '../data/departments'
import { useElite } from '../lib/look'

const heading = 'Comprehensive Healthcare Under One Roof.'
const intro = 'Ten specialities work side by side here. If your care needs more than one of them, the introductions are on us.'

export function Departments() {
  const elite = useElite()
  return (
    <section id="departments" data-major className="section-pad">
      <div className="shell">
        <Reveal className={elite ? 'mx-auto max-w-4xl text-center' : 'grid items-end gap-6 lg:grid-cols-[1.7fr_1fr] lg:gap-16'}>
          <Title tail={3}>{heading}</Title>
          <p className={cx('text-lg text-muted', elite && 'mx-auto mt-6 max-w-2xl')}>{intro}</p>
        </Reveal>
        {elite ? (
          <div {...spotlight}>
            <Stagger key="elite" gap={0.06} className="mt-12 grid gap-3 sm:grid-cols-2 lg:mt-16 lg:auto-rows-[23rem] lg:grid-cols-12 lg:gap-4">
              {departments.map((d, i) => (
                <Poster key={d.slug} d={d} span={spans[i]} />
              ))}
            </Stagger>
          </div>
        ) : (
          <Stagger key="classic" gap={0.07} className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {departments.map((d, i) => (
              <Card key={d.slug} d={d} wide={i === 0 || i === departments.length - 1} dark={d.slug === 'emergency-care'} />
            ))}
          </Stagger>
        )}
      </div>
    </section>
  )
}

/* ---------- Variation One: picture above, words below ---------- */

function Card({ d, wide, dark }: { d: Department; wide: boolean; dark: boolean }) {
  const Icon = d.icon
  return (
    <motion.li variants={rise} className={cx(wide && 'sm:col-span-2')}>
      <Link
        to={`/departments/${d.slug}`}
        className={cx(
          'group relative flex h-full flex-col overflow-hidden rounded-3xl border transition duration-500 hover:-translate-y-1.5 hover:shadow-lift',
          'after:absolute after:inset-x-0 after:bottom-0 after:h-1 after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-500 hover:after:scale-x-100',
          wide && 'lg:flex-row',
          dark ? 'on-dark border-navy bg-navy text-white dark:border-line' : 'border-line bg-surface hover:border-accent/40',
        )}
      >
        <div className={cx('relative overflow-hidden', wide && 'lg:w-1/2 lg:shrink-0')}>
          <Photo
            id={d.photo}
            alt={d.alt}
            sizes={wide ? '(min-width: 1024px) 22vw, 100vw' : '(min-width: 1024px) 22vw, (min-width: 640px) 50vw, 100vw'}
            className={cx('aspect-[4/3] w-full transition-transform duration-700 group-hover:scale-107', wide && 'lg:absolute lg:inset-0 lg:aspect-auto lg:h-full')}
          />
          <span className={cx('absolute bottom-4 left-4 grid size-12 place-items-center rounded-2xl transition duration-300 group-hover:-translate-y-1', dark ? 'bg-tint text-navy' : 'bg-surface text-link group-hover:bg-strong group-hover:text-white')}>
            <Icon aria-hidden="true" className="size-6" strokeWidth={1.8} />
          </span>
        </div>
        <div className={cx('flex flex-1 flex-col p-5 xl:p-6', wide && 'lg:p-7')}>
          <h3 className={cx('tracking-tight', wide ? 'text-[1.75rem]' : 'text-[1.375rem]')}>{d.name}</h3>
          <p className={cx('mt-2 leading-relaxed', wide ? 'text-base' : 'text-[0.9688rem]', dark ? 'text-white/80' : 'text-muted')}>{d.short}</p>
          {wide && (
            <ul className={cx('mt-5 space-y-2 border-t pt-5 max-lg:hidden', dark ? 'border-white/15' : 'border-line')}>
              {d.treats.slice(0, 4).map((t) => (
                <li key={t} className="flex items-center gap-2.5 text-[0.9688rem]">
                  <Check aria-hidden="true" strokeWidth={3} className={cx('size-4 shrink-0', dark ? 'text-tint' : 'text-link')} />
                  {t}
                </li>
              ))}
            </ul>
          )}
          <span className={cx('mt-auto inline-flex items-center gap-2 pt-5 font-bold', dark ? 'text-tint' : 'text-link')}>
            Explore More
            <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1.5" />
          </span>
        </div>
      </Link>
    </motion.li>
  )
}

/* ---------- Variation Two: full pictures in an uneven grid, words on glass ---------- */

const spans = ['lg:col-span-5', 'lg:col-span-4', 'lg:col-span-3', 'lg:col-span-3', 'lg:col-span-3', 'lg:col-span-3', 'lg:col-span-3', 'lg:col-span-4', 'lg:col-span-3', 'lg:col-span-5']

function Poster({ d, span }: { d: Department; span: string }) {
  const Icon = d.icon
  return (
    <motion.li variants={rise} className={cx('h-80 lg:h-auto', span)}>
      <Link to={`/departments/${d.slug}`} className="spot group isolate flex h-full flex-col justify-end overflow-hidden rounded-[2rem] p-3 transition-[border-radius,box-shadow] duration-700 hover:rounded-tr-[5.5rem] hover:shadow-lift lg:rounded-[2.5rem]">
        <Photo id={d.photo} alt={d.alt} sizes="(min-width: 1024px) 38vw, (min-width: 640px) 50vw, 100vw" className="absolute inset-0 -z-10 size-full transition-transform duration-1000 ease-out group-hover:scale-108" />
        <span className="glass absolute top-3 left-3 grid size-13 place-items-center rounded-full text-deep transition duration-500 group-hover:rotate-12">
          <Icon aria-hidden="true" className="size-6" strokeWidth={1.8} />
        </span>
        <div className="glass relative z-10 rounded-[1.4rem] p-4.5 lg:rounded-[1.8rem] lg:p-5">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-[1.35rem] leading-tight">{d.name}</h3>
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-contrast text-on-contrast transition duration-500 group-hover:rotate-45 group-hover:bg-strong group-hover:text-white">
              <ArrowUpRight aria-hidden="true" className="size-4.5" />
            </span>
          </div>
          <p className="mt-1.5 text-[0.9375rem] leading-snug text-ink/85">{d.short}</p>
          {/* Opens on hover and keyboard focus; always there for screen readers. */}
          <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-out group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr]">
            <span className="overflow-hidden font-semibold text-deep">
              <span className="block pt-2.5">Explore More</span>
            </span>
          </div>
        </div>
      </Link>
    </motion.li>
  )
}
