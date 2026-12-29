import { motion, type Variants } from 'framer-motion'
import { Activity, HeartPulse, Phone, Plus, ScanHeart, Siren, Stethoscope, ShieldCheck, UserRoundCheck } from 'lucide-react'
import type { ReactNode } from 'react'
import { markHeroReady } from '../components/Loader'
import { usePopups } from '../components/Popups'
import { Action, cx, ease, Photo } from '../components/ui'
import { site, stats, tel } from '../data/site'
import { useElite, useEntrance } from '../lib/look'

const trust = [
  { icon: ShieldCheck, label: ['Trusted', 'Healthcare'] },
  { icon: Stethoscope, label: ['Expert Doctors', '& Specialists'] },
  { icon: Siren, label: ['24/7', 'Emergency Care'] },
]
const intro = 'Experience world-class healthcare with expert doctors, advanced medical technology and compassionate care. Your journey towards better health begins here.'
const photo = {
  id: '1758691463582-11aea602cd4a',
  alt: 'A smiling doctor in a white coat with a stethoscope, arms folded, in a modern clinic',
  eager: true,
  widths: [900, 1400, 2000, 2800, 3840],
  onReady: markHeroReady,
}

const group: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.11, delayChildren: 0.7 } } }
const item: Variants = { hidden: { opacity: 0, y: 32 }, show: { opacity: 1, y: 0, transition: { duration: 0.95, ease } } }
const small: Variants = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } } }
const inner: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } }
const line: Variants = { hidden: { y: '108%', opacity: 0 }, show: { y: 0, opacity: 1, transition: { duration: 1.15, ease } } }

/** One line of the heading, rising out of a hidden edge. */
const Line = ({ children, className }: { children: ReactNode; className?: string }) => (
  <span className="-mb-[0.24em] block overflow-hidden pb-[0.24em]">
    <motion.span variants={line} className={cx('block', className)}>
      {children}
    </motion.span>
  </span>
)

function Buttons() {
  const popups = usePopups()
  return (
    <motion.div variants={item} className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4">
      <Action size="lg" arrow="up" onClick={() => popups.open('trial')} className="xl:min-h-16 xl:px-8 xl:text-lg">
        Start a Free Trial
      </Action>
      <Action size="lg" arrow="right" variant="outlineLight" onClick={() => popups.open('demo')} className="xl:min-h-16 xl:px-8 xl:text-lg">
        Book a Demo
      </Action>
    </motion.div>
  )
}

export function Hero() {
  return useElite() ? <EliteHero /> : <ClassicHero />
}

/* ---------- Variation One: words on a navy backdrop, the doctor fading in from the right ---------- */

function ClassicHero() {
  const start = useEntrance('hidden')
  return (
    <section id="home" data-major className="hero-backdrop on-dark relative isolate flex flex-col overflow-hidden text-white lg:min-h-[clamp(46rem,100svh,60rem)]">
      {/* Photo: above the text on phones. On wide screens it is placed from the centre, so the
          doctor stays in the right column, and both sides fade into the backdrop. */}
      <div
        className={cx(
          'absolute inset-x-0 top-0 -z-20 h-[31rem] overflow-hidden [mask-image:linear-gradient(0deg,transparent,black_14%)] sm:h-[38rem]',
          'lg:right-auto lg:left-[calc(50%+19.75rem)] lg:aspect-[3/2] lg:h-full lg:-translate-x-[55%] xl:left-[calc(50%+min(23vw,21.5rem))]',
          'lg:[mask-image:linear-gradient(90deg,transparent_6%,rgb(0_0_0/0.55)_25%,black_44%,black_80%,transparent_100%)]',
        )}
      >
        <Photo {...photo} sizes="(min-width: 1024px) 1440px, 150vw" className="hero-drift size-full object-[56%_0%]" />
        <div className="hero-veil absolute -inset-1 lg:inset-0" />
      </div>
      {/* A slow wash of the accent colour across the backdrop. */}
      <div aria-hidden="true" className="glow-drift absolute top-[-10%] left-[-10%] -z-10 h-[70%] w-[60%] max-lg:top-[45%] max-lg:h-[45%] max-lg:w-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-accent)_24%,transparent),transparent)]" />
      {/* Shading for the menu and the lower edge, across the full width. */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-28 bg-linear-to-b from-navy-deep/60 to-transparent lg:h-40" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 hidden h-56 bg-linear-to-t from-navy-deep/75 to-transparent lg:block" />

      {/* Two columns on wide screens: the words, then the doctor with the information card. */}
      <div className="shell grid flex-1 gap-y-12 pt-[21rem] pb-10 sm:pt-[27rem] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-x-10 lg:pt-28 lg:pb-26">
        <motion.div variants={group} initial={start} animate="show" className="self-center">
          <motion.p variants={item} className="text-sm font-bold tracking-[0.14em] text-tint uppercase sm:text-base">
            Multispeciality Hospital
          </motion.p>
          <h1 className="mt-5 text-[clamp(2.55rem,1.3rem+4.4vw,5.3rem)] leading-[1.06] font-extrabold tracking-[-0.03em] whitespace-nowrap lg:text-[clamp(3.7rem,min(6.5vw,13svh),6.1rem)]">
            <Line>Your Health,</Line>
            <Line className="text-tint-gradient pb-[0.12em]">Our Priority.</Line>
          </h1>
          <motion.p variants={item} className="mt-5 max-w-[34rem] text-lg leading-relaxed text-white/90 xl:text-xl xl:leading-relaxed">
            {intro}
          </motion.p>
          <Buttons />
          <motion.ul variants={inner} className="mt-10 flex flex-col gap-y-3 sm:flex-row sm:divide-x sm:divide-white/20">
            {trust.map(({ icon: Icon, label: [first, second] }) => (
              <motion.li key={second} variants={small} className="flex items-center gap-2.5 leading-snug font-medium text-white/90 sm:px-5 sm:text-[0.9375rem] sm:first:pl-0 sm:last:pr-0 lg:px-3 lg:text-sm lg:whitespace-nowrap xl:gap-3.5 xl:px-7 xl:text-base">
                <Icon aria-hidden="true" strokeWidth={1.8} className="size-5 shrink-0 text-tint sm:size-6 xl:size-7" />
                <span>
                  <span className="sm:block">{first} </span>
                  <span className="sm:block">{second}</span>
                </span>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>
        <InfoCard className="lg:mb-6 lg:w-[17.5rem] lg:self-end lg:justify-self-end min-[90rem]:w-[20rem]" />
      </div>

      {/* Quiet floating details around the doctor. */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block">
        <span aria-hidden="true" className="glass-dark float-y absolute top-[23%] left-[calc(50%+2.5rem)] grid size-16 place-items-center rounded-2xl">
          <HeartPulse className="size-7 text-tint" />
        </span>
        <TeamCard className="absolute top-[33%] right-[max(2.5rem,calc((100%-1440px)/2))] max-xl:hidden" />
        <Plus aria-hidden="true" className="float-y absolute top-[58%] left-[calc(50%+4.5rem)] size-6 text-tint/50 [animation-delay:-3.5s]" strokeWidth={3} />
      </div>
    </section>
  )
}

/* ---------- Variation Two: words and a framed portrait side by side, on a bright page ---------- */

const portrait = {
  // Pexels photo 6749777, by Antoni Shkraba.
  id: (w: number) => `https://images.pexels.com/photos/6749777/pexels-photo-6749777.jpeg?auto=compress&cs=tinysrgb&w=${w}`,
  alt: 'A smiling doctor in a white coat with a blue stethoscope, in a bright clinic',
  eager: true,
  widths: [500, 800, 1200, 1700],
  onReady: markHeroReady,
}
const promises = [
  { icon: Stethoscope, label: ['Expert', 'Medical Team'] },
  { icon: ScanHeart, label: ['Advanced', 'Technology'] },
  { icon: Siren, label: ['24/7', 'Emergency Care'] },
]

const calm: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.6 } } }
const lift: Variants = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } } }
const settle: Variants = { hidden: { opacity: 0, y: 28, scale: 0.98 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.9, ease } } }

function EliteHero() {
  const popups = usePopups()
  return (
    <section id="home" data-major className="hero-wash relative isolate overflow-clip">
      <motion.div
        variants={calm}
        initial={useEntrance('hidden')}
        animate="show"
        className="shell grid gap-y-12 pt-30 pb-6 sm:pt-34 lg:min-h-[clamp(40rem,100svh,58rem)] lg:grid-cols-[minmax(0,1.04fr)_minmax(0,1fr)] lg:grid-rows-[1fr_auto] lg:gap-x-12 lg:gap-y-5 lg:pt-28 lg:pb-5 xl:gap-x-16"
      >
        <div className="lg:self-center">
          <motion.p variants={lift} className="text-[0.6875rem] font-bold tracking-[0.08em] whitespace-nowrap text-deep uppercase max-[22rem]:tracking-normal sm:text-xs sm:tracking-[0.14em] xl:text-[0.8125rem]">
            {site.name} <span aria-hidden="true" className="mx-1 font-normal text-ink/35 sm:mx-1.5">|</span> {site.tagline}
          </motion.p>
          <h1 className="mt-5 text-[clamp(2.125rem,9.6vw,2.5rem)] leading-[1.1] font-semibold tracking-[-0.04em] sm:text-[clamp(2.625rem,5.8vw,3rem)] lg:mt-6 lg:text-[clamp(3.25rem,4.15vw,3.75rem)]">
            <motion.span variants={lift} className="block">
              Advanced Care.
            </motion.span>
            <motion.span variants={lift} className="block">
              A <span className="text-accent-gradient">Healthier Tomorrow.</span>
            </motion.span>
          </h1>
          <motion.p variants={lift} className="mt-5 max-w-[33rem] text-base leading-relaxed text-muted sm:text-[1.0625rem] lg:mt-6 xl:text-lg xl:leading-relaxed">
            Experience exceptional healthcare with expert specialists, advanced medical technology and compassionate care designed around you.
          </motion.p>
          <motion.div variants={lift} className="mt-8 flex flex-col gap-3 sm:flex-row lg:mt-9">
            <Action to="/appointment" arrow="right" className="elite:min-h-13 elite:text-[0.9375rem]">
              Book an Appointment
            </Action>
            <Action to="/services" variant="outline" className="elite:min-h-13 elite:px-6 elite:text-[0.9375rem]">
              Explore Our Services
            </Action>
          </motion.div>
          <motion.ul variants={lift} className="mt-9 grid max-w-[36rem] grid-cols-3 gap-x-3 border-t border-ink/10 pt-6 sm:gap-x-6 lg:mt-9 xl:mt-11">
            {promises.map(({ icon: Icon, label: [first, second] }) => (
              <li key={second} className="flex flex-col gap-2.5 text-[0.8125rem] leading-snug font-semibold sm:flex-row sm:items-center sm:gap-3 sm:text-sm lg:max-xl:flex-col lg:max-xl:items-start">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-chip text-deep">
                  <Icon aria-hidden="true" strokeWidth={1.8} className="size-5" />
                </span>
                <span>
                  <span className="block">{first} </span>
                  <span className="block whitespace-nowrap">{second}</span>
                </span>
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div variants={settle} className="relative lg:self-center">
          {/* A field of mint and light blue behind the portrait, running off the edge of the page. */}
          <div aria-hidden="true" className="absolute top-[-2.5rem] bottom-[-1.5rem] left-[24%] -z-10 w-screen sm:left-[34%] lg:top-[-12rem] lg:bottom-[-2rem] lg:left-[38%]">
            <div className="hero-field absolute inset-0 overflow-hidden rounded-l-[6rem] lg:rounded-tl-none lg:rounded-bl-[15rem] lg:[mask-image:radial-gradient(36rem_28rem_at_0%_0%,transparent_52%,black)]">
              <div className="hero-glow glow-drift absolute top-[18%] left-[8%] size-[46rem]" />
            </div>
            <div className="absolute inset-0 -bottom-8 -left-8 hidden rounded-bl-[17rem] border-b border-l border-accent/35 [mask-image:linear-gradient(0deg,black_12%,transparent_36%)] lg:block" />
          </div>

          <div className="rounded-[2.25rem] border border-(--glass-line) bg-(--glass) p-2 shadow-lift lg:rounded-[2.75rem] lg:p-2.5">
            <Photo
              {...portrait}
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="h-[25rem] w-full rounded-[1.75rem] object-[50%_12%] sm:h-[34rem] lg:h-[clamp(27rem,calc(100svh-13rem),42rem)] lg:rounded-[2.15rem]"
            />
          </div>
          <CareCard className="absolute inset-x-5 -bottom-7 sm:right-auto sm:bottom-10 sm:-left-4 lg:-left-6 xl:-left-10" />
          <TeamNote className="absolute top-3.5 left-3.5 max-[22rem]:hidden sm:top-10 sm:-right-3 sm:left-auto lg:-right-4" />
        </motion.div>

        <motion.div variants={lift} className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-1 text-sm text-muted sm:-mt-4 lg:col-span-2 lg:mt-0">
          <button
            type="button"
            onClick={() => document.getElementById('home')?.nextElementSibling?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })}
            className="hidden min-h-11 items-center gap-3 font-medium transition-colors hover:text-ink lg:inline-flex"
          >
            <span aria-hidden="true" className="flex h-8 w-5 justify-center rounded-full border border-current pt-1.5">
              <span className="scroll-cue h-1.5 w-0.5 rounded-full bg-current" />
            </span>
            Scroll to explore
          </button>
          <span aria-hidden="true" className="hidden h-4 w-px bg-ink/15 lg:block" />
          <p>
            Running a hospital?{' '}
            <button type="button" onClick={() => popups.open('trial')} className="inline-flex min-h-11 items-center font-semibold text-link underline decoration-current/30 underline-offset-4 transition-colors hover:text-ink">
              Start a free trial
            </button>
          </p>
        </motion.div>
      </motion.div>
    </section>
  )
}

/** Emergency line, on glass over the corner of the portrait. */
function CareCard({ className }: { className?: string }) {
  return (
    <aside aria-label="Emergency care" className={className}>
      <div className="glass float-y rounded-3xl p-4 [--float:3px] sm:w-[15.5rem]">
        <div className="flex items-center gap-3">
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-strong text-white">
            <HeartPulse aria-hidden="true" strokeWidth={1.9} className="size-5.5" />
          </span>
          <p className="leading-snug">
            <span className="block font-display font-semibold tracking-tight">Emergency is open</span>
            <span className="block text-sm text-muted">24 hours, every day</span>
          </p>
        </div>
        <a href={tel(site.emergencyPhone)} className="mt-3.5 flex min-h-11 items-center justify-center gap-2.5 rounded-full bg-contrast text-[0.9375rem] font-semibold text-on-contrast transition-colors hover:bg-strong hover:text-white">
          <Phone aria-hidden="true" className="size-4" />
          {site.emergencyPhone}
        </a>
      </div>
    </aside>
  )
}

function TeamNote({ className }: { className?: string }) {
  const { value, suffix, label } = stats[1]
  return (
    <p className={cx('glass rounded-2xl px-3.5 py-2.5 leading-tight sm:px-4.5 sm:py-3', className)}>
      <span className="block font-display text-xl font-semibold tracking-tight sm:text-2xl">{value}{suffix}</span>
      <span className="text-[0.8125rem] font-medium text-muted">{label}</span>
    </p>
  )
}

/* ---------- Variation One: floating information cards ---------- */

function TeamCard({ className }: { className?: string }) {
  const { value, suffix, label } = stats[1]
  return (
    <motion.div initial={useEntrance({ opacity: 0, scale: 0.9 })} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 1.55, ease }} className={className}>
      <div className="glass-dark float-y flex items-center gap-3 rounded-2xl py-3 pr-5 pl-3 text-white [animation-delay:-2s]">
        <span className="grid size-11 place-items-center rounded-xl bg-tint text-navy">
          <UserRoundCheck aria-hidden="true" className="size-5.5" strokeWidth={2} />
        </span>
        <p className="leading-tight">
          <span className="block font-display text-xl font-bold">{value}{suffix}</span>
          <span className="text-sm text-white/85">{label}</span>
        </p>
      </div>
    </motion.div>
  )
}

function InfoCard({ className }: { className?: string }) {
  return (
    <motion.aside
      aria-label="Emergency and clinic hours"
      initial={useEntrance({ opacity: 0, y: 40 })}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 1.35, ease }}
      className={className}
    >
      <div className="rounded-3xl p-5 glass-dark">
        <div className="flex items-center justify-between gap-4">
          <p className="flex items-center gap-2.5 font-display text-lg font-bold">
            <span className="relative grid size-3 place-items-center">
              <span className="absolute size-3 animate-ping rounded-full bg-tint/60" />
              <span className="size-2.5 rounded-full bg-tint" />
            </span>
            Emergency is open
          </p>
          <Activity aria-hidden="true" className="size-5 text-tint" />
        </div>
        <svg viewBox="0 0 300 48" fill="none" aria-hidden="true" className="mt-3 w-full">
          <path d="M0 28h92l9-7 9 7h14l8-22 13 38 10-22 7 6h138" stroke="currentColor" strokeOpacity="0.18" strokeWidth="2" strokeLinejoin="round" />
          <path d="M0 28h92l9-7 9 7h14l8-22 13 38 10-22 7 6h138" pathLength={100} className="pulse-run" stroke="var(--color-tint)" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
        <p className="mt-3 text-[0.9375rem] text-white/85">Outpatient clinics run {site.hours[0].value}.</p>
        <a
          href={tel(site.emergencyPhone)}
          className="sheen mt-4 flex min-h-12 items-center justify-center gap-2.5 rounded-xl bg-tint font-bold text-navy transition-colors hover:bg-white"
        >
          <Phone aria-hidden="true" className="size-4.5" />
          {site.emergencyPhone}
        </a>
      </div>
    </motion.aside>
  )
}
