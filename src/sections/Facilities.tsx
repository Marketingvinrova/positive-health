import { motion } from 'framer-motion'
import { Check, Maximize2 } from 'lucide-react'
import { useState } from 'react'
import { Modal } from '../components/Modal'
import { Action, cx, ease, Photo, Reveal, Stagger, Title } from '../components/ui'
import { facilities, type Facility } from '../data/content'
import { useElite } from '../lib/look'

const intro = 'Everything your care may need is on one site. Open any picture to see inside.'
interface GridProps {
  onOpen: (f: Facility) => void
}

export function Facilities() {
  const elite = useElite()
  const [open, setOpen] = useState<Facility | null>(null)
  const [last, setLast] = useState<Facility>(facilities[0])
  const shown = open ?? last
  const onOpen = (f: Facility) => {
    setOpen(f)
    setLast(f)
  }

  return (
    <section id="facilities" data-major className="section-pad">
      {elite ? <Columns onOpen={onOpen} /> : <Mosaic onOpen={onOpen} />}
      <Modal open={!!open} onClose={() => setOpen(null)} label={shown.title} className="max-w-4xl overflow-hidden">
        <div className="grid md:grid-cols-2">
          <div className="relative md:min-h-[28rem]">
            <Photo id={shown.photo} alt={shown.alt} sizes="(min-width: 768px) 28rem, 100vw" className="aspect-[16/10] w-full md:absolute md:inset-0 md:aspect-auto md:h-full" />
          </div>
          <div className="p-6 sm:p-9 md:pt-16">
            <h3 className="text-[1.9rem]">{shown.title}</h3>
            <p className="mt-3 text-muted">{shown.text}</p>
            <ul className="mt-5 space-y-2.5">
              {shown.points.map((p) => (
                <li key={p} className="flex gap-3 font-medium">
                  <Check aria-hidden="true" className="mt-1 size-4.5 shrink-0 text-link" strokeWidth={3} />
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-8" onClick={() => setOpen(null)}>
              <Action to="/appointment" arrow="right">
                Book an Appointment
              </Action>
            </div>
          </div>
        </div>
      </Modal>
    </section>
  )
}

/** Variation One: a mosaic on a 4-column grid, 12 cells for 8 facilities, words on the pictures. */
const spans = ['lg:col-span-2 lg:row-span-2', '', '', 'lg:col-span-2', '', '', 'sm:col-span-2', 'sm:col-span-2 lg:col-span-4']

function Mosaic({ onOpen }: GridProps) {
  return (
    <div className="shell">
      <Reveal className="max-w-3xl">
        <Title>Built for recovery, equipped for anything.</Title>
        <p className="mt-5 text-lg text-muted">{intro}</p>
      </Reveal>
      <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:auto-rows-[17rem] lg:grid-cols-4">
        {facilities.map((f, i) => {
          const Icon = f.icon
          return (
            <motion.li key={f.title} variants={{ hidden: { opacity: 0, scale: 0.96 }, show: { opacity: 1, scale: 1, transition: { duration: 0.7, ease } } }} className={cx('max-lg:h-64', spans[i])}>
              <button type="button" onClick={() => onOpen(f)} aria-haspopup="dialog" className="on-dark group relative isolate block size-full overflow-hidden rounded-3xl text-left text-white">
                <Photo id={f.photo} alt={f.alt} sizes={spans[i] ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 25vw, 50vw'} className="absolute inset-0 -z-20 size-full transition-transform duration-900 group-hover:scale-106" />
                <span className="absolute inset-0 -z-10 bg-linear-to-t from-navy-deep/92 via-navy/35 via-55% to-navy/5" />
                <span className="absolute top-4 right-4 grid size-11 translate-y-1 place-items-center rounded-full bg-white text-navy opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:opacity-100 max-lg:opacity-100">
                  <Maximize2 aria-hidden="true" className="size-4" />
                </span>
                <span className="absolute inset-x-0 bottom-0 block p-5 transition-transform duration-500 group-hover:-translate-y-1.5 lg:p-6">
                  <Icon aria-hidden="true" className="mb-3 size-7 text-tint" strokeWidth={1.7} />
                  <span className="block font-display text-[1.375rem] leading-tight font-bold">{f.title}</span>
                  <span className="mt-1 block text-[0.9375rem] leading-snug text-white/85">{f.short}</span>
                </span>
              </button>
            </motion.li>
          )
        })}
      </Stagger>
    </div>
  )
}

/** Variation Two: the heading stays in view while two offset columns of pictures pass beside it. */
const corners = ['rounded-tl-[7rem]', 'rounded-br-[7rem]', 'rounded-tr-[7rem]', 'rounded-bl-[7rem]']

function Columns({ onOpen }: GridProps) {
  return (
    <div className="shell grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.75fr)] lg:gap-16">
      <Reveal className="lg:sticky lg:top-32 lg:self-start">
        <Title>Built for recovery, equipped for anything.</Title>
        <p className="mt-6 max-w-md text-lg text-muted">{intro}</p>
      </Reveal>
      <ul className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:pb-24">
        {facilities.map((f, i) => {
          const Icon = f.icon
          return (
            <li key={f.title} className={cx(i % 2 === 1 && 'sm:translate-y-24')}>
              <Reveal>
                <button type="button" onClick={() => onOpen(f)} aria-haspopup="dialog" className="group relative block w-full rounded-[2.25rem] text-left">
                  <span className={cx('relative block overflow-hidden rounded-[2.25rem] transition-[border-radius] duration-700 group-hover:rounded-[2.25rem]', i % 3 ? 'aspect-square' : 'aspect-[4/5]', corners[i % 4])}>
                    <Photo id={f.photo} alt={f.alt} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" className="size-full transition-transform duration-1000 ease-out group-hover:scale-106" />
                  </span>
                  <span className="glass relative z-10 mx-4 -mt-16 flex items-start gap-3.5 rounded-[1.6rem] p-4.5 transition duration-500 group-hover:-translate-y-2 lg:p-5">
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-chip text-deep transition-colors duration-300 group-hover:bg-strong group-hover:text-white">
                      <Icon aria-hidden="true" className="size-5.5" strokeWidth={1.8} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-[1.2rem] leading-tight font-semibold tracking-tight">{f.title}</span>
                      <span className="mt-1 block text-[0.9375rem] leading-snug text-ink/80">{f.short}</span>
                    </span>
                    <Maximize2 aria-hidden="true" className="mt-1 size-4 shrink-0 text-deep" />
                  </span>
                </button>
              </Reveal>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
