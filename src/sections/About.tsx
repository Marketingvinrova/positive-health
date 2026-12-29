import { motion } from 'framer-motion'
import { Eye, Target } from 'lucide-react'
import { Action, ease, LogoMark, Parallax, Photo, Reveal, Title } from '../components/ui'
import { useElite, useEntrance } from '../lib/look'

const purpose = [
  { icon: Target, title: 'Our mission', text: 'To give every patient skilled, honest care, explained in plain words and delivered with respect.' },
  { icon: Eye, title: 'Our vision', text: 'A healthier community where good care is close by, joined up and easy to trust.' },
]
const heading = 'Redefining Healthcare for a Better Tomorrow.'
const text =
  'Positive Health brings ten specialities, modern diagnostics and round-the-clock emergency care together in one hospital. Your doctors share one record and plan together, so you never have to repeat your story or carry your own files between departments.'
const corridor = { id: '1777269749032-d8d458ae594d', alt: 'A bright, clean hospital corridor with seating along the wall' }
const tablet = { id: '1758691463000-08b98131daf3', alt: 'A doctor showing a patient a scan on a tablet' }

export function About() {
  const elite = useElite()
  return (
    <section id="about" data-major className="section-pad overflow-x-clip">
      {elite ? <EliteAbout /> : <ClassicAbout />}
    </section>
  )
}

function ClassicAbout() {
  return (
    <div className="shell grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
      <div className="relative pb-16 sm:pr-16 lg:pb-20">
        <motion.div
          initial={useEntrance({ clipPath: 'inset(12% 12% 12% 0% round 28px)', opacity: 0 })}
          whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 28px)', opacity: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1.1, ease }}
          className="relative aspect-[4/5] w-full max-sm:aspect-square"
        >
          <Parallax by={34} className="rounded-[1.75rem]">
            <Photo {...corridor} sizes="(min-width: 1024px) 45vw, 100vw" />
          </Parallax>
        </motion.div>
        <Reveal delay={0.25} className="absolute right-0 bottom-0 w-[58%] sm:w-[52%]">
          <Photo {...tablet} sizes="(min-width: 1024px) 24vw, 55vw" className="aspect-[5/4] w-full rounded-[1.75rem] border-8 border-page object-[70%_50%] shadow-lift" />
        </Reveal>
        <Reveal delay={0.4} className="absolute top-6 right-0 hidden sm:block">
          <span className="on-dark grid size-28 place-items-center rounded-[1.75rem] bg-navy shadow-lift">
            <LogoMark className="size-14" />
          </span>
        </Reveal>
      </div>

      <Reveal>
        <Title>{heading}</Title>
        <p className="mt-6 text-lg text-muted">{text}</p>
        <dl className="mt-9 grid gap-6 sm:grid-cols-2">
          {purpose.map(({ icon: Icon, title, text }) => (
            <div key={title} className="border-t-2 border-accent pt-5">
              <dt className="flex items-center gap-2.5 font-display text-xl font-bold">
                <Icon aria-hidden="true" className="size-5 text-link" />
                {title}
              </dt>
              <dd className="mt-2 text-muted">{text}</dd>
            </div>
          ))}
        </dl>
        <Action to="/about/our-story" variant="navy" size="lg" arrow="right" className="mt-10">
          Learn More
        </Action>
      </Reveal>
    </div>
  )
}

/** A wide picture with the words on glass across its edge, and the smaller picture tucked underneath. */
function EliteAbout() {
  return (
    <div className="shell grid gap-y-6 lg:grid-cols-12 lg:gap-x-6">
      <motion.div
        initial={useEntrance({ clipPath: 'inset(18% 30% 18% 0% round 52px)', opacity: 0 })}
        whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 52px)', opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.3, ease }}
        className="relative h-80 sm:h-[28rem] lg:col-span-9 lg:col-start-1 lg:row-start-1 lg:h-[40rem]"
      >
        <Parallax by={56}>
          <Photo {...corridor} sizes="(min-width: 1024px) 70vw, 100vw" />
        </Parallax>
      </motion.div>
      <Reveal className="glass relative z-10 mx-3 -mt-24 rounded-[2.25rem] p-6 sm:mx-10 sm:p-10 lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:mx-0 lg:-mb-20 lg:self-end lg:rounded-[2.75rem] lg:p-12 xl:col-start-6">
        <Title>{heading}</Title>
        <p className="mt-6 text-lg text-muted">{text}</p>
        <Action to="/about/our-story" variant="navy" size="lg" arrow="right" className="mt-8">
          Learn More
        </Action>
      </Reveal>
      <Reveal delay={0.1} className="lg:col-span-5 lg:row-start-2 lg:-mt-28 lg:pl-14">
        <Photo {...tablet} sizes="(min-width: 1024px) 38vw, 100vw" className="relative z-20 aspect-[5/4] w-full rounded-[2.5rem] border-8 border-page object-[70%_50%] shadow-lift max-lg:aspect-[16/10] lg:rounded-br-[8rem]" />
      </Reveal>
      <dl className="grid gap-4 sm:grid-cols-2 lg:col-span-7 lg:col-start-6 lg:row-start-2 lg:pt-28">
        {purpose.map(({ icon: Icon, title, text }, i) => (
          <Reveal key={title} delay={0.12 * (i + 1)} className={i ? 'lg:translate-y-8' : undefined}>
            <div className={i ? 'pane h-full rounded-[2rem] p-7 lg:mt-8' : 'pane h-full rounded-[2rem] p-7'}>
              <dt className="flex items-center gap-3.5 font-display text-2xl font-medium tracking-tight">
                <span className="grid size-12 place-items-center rounded-full bg-chip text-deep">
                  <Icon aria-hidden="true" className="size-5.5" />
                </span>
                {title}
              </dt>
              <dd className="mt-4 text-muted">{text}</dd>
            </div>
          </Reveal>
        ))}
      </dl>
    </div>
  )
}
