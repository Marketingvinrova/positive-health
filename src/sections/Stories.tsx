import { AnimatePresence, motion, type Variants } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { useState } from 'react'
import { cx, ease, Photo, Reveal, SampleTag, Title } from '../components/ui'
import { stories } from '../data/sample'
import { useElite } from '../lib/look'

const arrow = 'grid size-14 place-items-center rounded-full bg-contrast text-on-contrast transition-colors hover:bg-strong hover:text-white'
const slide: Variants = {
  enter: (d: number) => ({ opacity: 0, x: 70 * d }),
  rest: { opacity: 1, x: 0 },
  leave: (d: number) => ({ opacity: 0, x: -70 * d }),
}
/** Swiping works in both variations. */
const swipe = (go: (d: 1 | -1) => void) => ({
  drag: 'x' as const,
  dragConstraints: { left: 0, right: 0 },
  dragElastic: 0.14,
  onDragEnd: (_: unknown, info: { offset: { x: number } }) => {
    if (Math.abs(info.offset.x) > 60) go(info.offset.x < 0 ? 1 : -1)
  },
})
/** Where each portrait lies in Variation Two's stack: front, second, third, then out of sight. */
const deck = [
  { x: '0%', y: '0%', rotate: -2, scale: 1, opacity: 1 },
  { x: '15%', y: '-3%', rotate: 7, scale: 0.92, opacity: 1 },
  { x: '-13%', y: '5%', rotate: -10, scale: 0.87, opacity: 1 },
  { x: '0%', y: '8%', rotate: 0, scale: 0.8, opacity: 0 },
]

const Stars = ({ rating }: { rating: number }) => (
  <div role="img" aria-label={`${rating} out of 5 stars`} className="flex gap-1">
    {[1, 2, 3, 4, 5].map((n) => (
      <Star key={n} aria-hidden="true" className={cx('size-6 text-deep', n <= rating && 'fill-deep')} strokeWidth={1.6} />
    ))}
  </div>
)

export function Stories() {
  const elite = useElite()
  const [[at, dir], setAt] = useState<[number, 1 | -1]>([0, 1])
  const go = (d: 1 | -1) => setAt(([i]) => [(i + d + stories.length) % stories.length, d])
  const s = stories[at]

  const dots = (
    <div className="flex">
      {stories.map((x, i) => (
        <button key={x.name} type="button" onClick={() => setAt([i, i > at ? 1 : -1])} aria-label={`Story ${i + 1} of ${stories.length}`} aria-current={i === at ? 'true' : undefined} className="grid h-11 min-w-6 place-items-center px-1">
          <span className={cx('block h-2 rounded-full bg-contrast transition-all duration-400', i === at ? 'w-9' : 'w-2 opacity-35')} />
        </button>
      ))}
    </div>
  )
  const arrows = (
    <div className="flex gap-2">
      <button type="button" onClick={() => go(-1)} aria-label="Previous story" className={arrow}>
        <ChevronLeft aria-hidden="true" className="size-5" />
      </button>
      <button type="button" onClick={() => go(1)} aria-label="Next story" className={arrow}>
        <ChevronRight aria-hidden="true" className="size-5" />
      </button>
    </div>
  )

  return (
    <section id="stories" data-major className="section-pad overflow-hidden">
      <div className="shell">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <Title className="max-w-3xl elite:max-w-4xl">Stories from the people we care for.</Title>
          <SampleTag>Sample stories. Replace with genuine reviews.</SampleTag>
        </Reveal>
        <Reveal className="mt-12 lg:mt-16">
          <div
            role="group"
            aria-roledescription="carousel"
            aria-label="Patient stories"
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') go(1)
              if (e.key === 'ArrowLeft') go(-1)
            }}
            className={elite ? 'grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:items-center lg:gap-24' : 'relative overflow-hidden rounded-[2rem] bg-chip border border-transparent dark:border-line dark:bg-surface'}
          >
            {elite ? (
              <>
                <div className="relative mx-auto aspect-[4/5] w-[min(68vw,24rem)] lg:w-[78%] lg:max-w-[27rem]">
                  {stories.map((x, i) => {
                    const depth = Math.min((i - at + stories.length) % stories.length, 3)
                    return (
                      <motion.div key={x.name} aria-hidden={depth > 0} initial={false} animate={deck[depth]} transition={{ duration: 0.8, ease }} className="absolute inset-0" style={{ zIndex: 4 - depth }}>
                        <Photo id={x.photo} alt={depth ? '' : `Portrait representing ${x.name}`} faces={0.8} widths={[400, 600, 900]} sizes="(min-width: 1024px) 27rem, 68vw" className="size-full rounded-[2.25rem] border-6 border-surface bg-chip shadow-lift" />
                      </motion.div>
                    )
                  })}
                </div>
                <div>
                  <div className="lg:min-h-[23rem]">
                    <AnimatePresence mode="popLayout" initial={false} custom={dir}>
                      <motion.figure key={at} custom={dir} variants={slide} initial="enter" animate="rest" exit="leave" transition={{ duration: 0.6, ease }} {...swipe(go)} className="cursor-grab touch-pan-y active:cursor-grabbing" aria-live="polite">
                        <Stars rating={s.rating} />
                        <blockquote className="mt-7 font-display text-[clamp(1.5rem,1rem+2.1vw,2.9rem)] leading-[1.18] font-medium tracking-[-0.04em]">{s.quote}</blockquote>
                        <figcaption className="mt-8">
                          <span className="block font-display text-xl font-semibold tracking-tight">{s.name}</span>
                          <span className="text-deep">{s.detail}</span>
                        </figcaption>
                      </motion.figure>
                    </AnimatePresence>
                  </div>
                  <div className="mt-8 flex items-center justify-between gap-6 border-t border-ink/12 pt-6">
                    {dots}
                    {arrows}
                  </div>
                </div>
              </>
            ) : (
              <>
                <AnimatePresence mode="popLayout" initial={false} custom={dir}>
                  <motion.figure
                    key={at}
                    custom={dir}
                    variants={slide}
                    initial="enter"
                    animate="rest"
                    exit="leave"
                    transition={{ duration: 0.5, ease }}
                    {...swipe(go)}
                    className="grid cursor-grab touch-pan-y active:cursor-grabbing md:grid-cols-[minmax(0,24rem)_1fr] lg:min-h-[32rem]"
                    aria-live="polite"
                  >
                    <div className="relative md:min-h-[28rem]">
                      <Photo
                        id={s.photo}
                        alt={`Portrait representing ${s.name}`}
                        faces={0.85}
                        widths={[400, 600, 900]}
                        sizes="(min-width: 768px) 24rem, 100vw"
                        className="pointer-events-none aspect-[5/4] w-full select-none md:absolute md:inset-0 md:aspect-auto md:h-full"
                      />
                    </div>
                    <div className="flex flex-col justify-center p-6 pb-32 sm:p-10 sm:pb-32 lg:p-16 lg:pb-32">
                      <Stars rating={s.rating} />
                      <blockquote className="mt-6 font-display text-[clamp(1.35rem,1rem+1.5vw,2.15rem)] leading-snug font-semibold tracking-tight">{s.quote}</blockquote>
                      <figcaption className="mt-7">
                        <span className="block font-display text-lg font-bold">{s.name}</span>
                        <span className="text-deep">{s.detail}</span>
                      </figcaption>
                    </div>
                  </motion.figure>
                </AnimatePresence>
                <div className="absolute right-6 bottom-6 left-6 flex items-center justify-between gap-6 max-md:flex-row-reverse md:left-auto lg:right-12 lg:bottom-10">
                  {dots}
                  {arrows}
                </div>
              </>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
