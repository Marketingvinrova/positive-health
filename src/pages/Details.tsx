import { CalendarDays, Check, ChevronLeft, GraduationCap, Languages, Phone } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import { DoctorCard } from '../components/DoctorCard'
import { Action, cx, PageHeader, Photo, Reveal, SampleTag } from '../components/ui'
import { articles, findArticle, formatDate } from '../data/content'
import { departments, findDepartment } from '../data/departments'
import { doctorsIn, findDoctor } from '../data/sample'
import { site, tel } from '../data/site'
import { useTitle } from '../lib/hooks'
import { useElite } from '../lib/look'
import { ArticleCard } from '../sections/Blog'
import { NotFound } from './Info'

function Back({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className="mb-4 -ml-1 inline-flex min-h-11 items-center gap-1.5 font-semibold text-tint hover:text-white elite:text-link elite:hover:opacity-75">
      <ChevronLeft aria-hidden="true" className="size-4" />
      {children}
    </Link>
  )
}

function Ticks({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
      {items.map((t) => (
        <li key={t} className="flex gap-3">
          <Check aria-hidden="true" className="mt-1 size-4.5 shrink-0 text-link" strokeWidth={3} />
          {t}
        </li>
      ))}
    </ul>
  )
}

export function DepartmentPage() {
  const d = findDepartment(useParams().slug)
  useTitle(d?.name ?? 'Page not found')
  if (!d) return <NotFound />
  const urgent = d.slug === 'emergency-care'
  const others = departments.filter((o) => o.slug !== d.slug)
  return (
    <>
      <PageHeader title={d.name} intro={d.short} photo={d.photo}>
        <Back to="/departments">All departments</Back>
      </PageHeader>
      <div className="shell section-pad grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
        <div className="space-y-14">
          <Reveal>
            <p className="font-display text-[clamp(1.35rem,1.1rem+1vw,1.85rem)] leading-snug font-medium text-pretty">{d.intro}</p>
          </Reveal>
          <Reveal>
            <h2 className="text-[1.9rem]">What we help with</h2>
            <Ticks items={d.treats} />
          </Reveal>
          <Reveal>
            <h2 className="text-[1.9rem]">Tests and assessments</h2>
            <Ticks items={d.tests} />
          </Reveal>
        </div>
        <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
          <Reveal className="on-dark rounded-3xl bg-navy p-6 text-white sm:p-8 border border-transparent dark:border-line elite:island elite:rounded-[2.25rem]">
            <h2 className="text-2xl">{urgent ? 'In an emergency' : 'Before your visit'}</h2>
            <p className="mt-3 text-white/85">{d.visit}</p>
            {urgent ? (
              <Action href={tel(site.emergencyPhone)} variant="tint" size="lg" className="mt-6 w-full">
                <Phone aria-hidden="true" className="size-5" /> {site.emergencyPhone}
              </Action>
            ) : (
              <Action to={`/appointment?department=${d.slug}`} variant="tint" size="lg" arrow="right" className="mt-6 w-full">
                Book an Appointment
              </Action>
            )}
          </Reveal>
          {doctorsIn(d.slug).map((doc) => (
            <Reveal key={doc.slug}>
              <DoctorCard d={doc} />
              <SampleTag className="mt-3">Sample profile</SampleTag>
            </Reveal>
          ))}
        </aside>
      </div>
      <nav aria-label="Other departments" className="bg-mist py-16 elite:bg-transparent">
        <div className="shell">
          <h2 className="text-2xl">Other departments</h2>
          <ul className="mt-5 flex flex-wrap gap-2.5">
            {others.map((o) => (
              <li key={o.slug}>
                <Link to={`/departments/${o.slug}`} className="inline-flex min-h-11 items-center gap-2.5 rounded-xl border border-line bg-surface px-4 font-semibold transition-colors hover:border-contrast hover:bg-contrast hover:text-on-contrast elite:rounded-full elite:px-5">
                  <o.icon aria-hidden="true" className="size-4.5" />
                  {o.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  )
}

export function DoctorPage() {
  const d = findDoctor(useParams().slug)
  useTitle(d?.name ?? 'Page not found')
  if (!d) return <NotFound />
  const dept = findDepartment(d.department)
  const facts = [
    { icon: GraduationCap, label: 'Qualifications', value: d.qualifications },
    { icon: CalendarDays, label: 'In clinic', value: d.days.join(', ') },
    { icon: Languages, label: 'Languages', value: d.languages.join(', ') },
  ]
  return (
    <>
      {/* Variation Two sets the introduction in a rounded panel that the portrait rises out of. */}
      <header className="on-dark bg-navy text-white elite:bg-transparent elite:px-3 elite:pt-26 elite:md:px-6">
        <div className="shell grid gap-10 pt-32 pb-14 md:grid-cols-[1.2fr_1fr] md:items-end md:pb-0 lg:gap-20 lg:pt-40 elite:island elite:max-w-[1560px] elite:rounded-[2.5rem] elite:pt-10 elite:lg:rounded-[4rem] elite:lg:px-16 elite:lg:pt-16">
          <Reveal className="md:pb-16 lg:pb-24">
            <Back to="/doctors">All doctors</Back>
            <h1 className="text-[clamp(2.4rem,1.5rem+3.4vw,4.25rem)]">{d.name}</h1>
            <p className="mt-3 text-xl text-tint">{d.role}</p>
            <p className="mt-6 max-w-xl text-lg text-white/85">{d.bio}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Action to={`/appointment?doctor=${d.slug}`} size="lg" arrow="right">
                Book Appointment
              </Action>
              <SampleTag dark>Sample profile</SampleTag>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <Photo id={d.photo} alt={`Portrait of ${d.name}`} faces={0.9} eager widths={[400, 700, 1000]} sizes="(min-width: 768px) 40vw, 100vw" className="aspect-[0.9] w-full rounded-3xl md:rounded-b-none elite:rounded-t-[12rem] elite:rounded-b-[2rem] elite:md:rounded-b-none" />
          </Reveal>
        </div>
      </header>
      <div className="shell section-pad">
        <dl className="grid gap-8 md:grid-cols-3">
          {facts.map(({ icon: Icon, label, value }) => (
            <div key={label} className="border-t-2 border-accent pt-5 elite:pane elite:rounded-[2rem] elite:p-7">
              <dt className="flex items-center gap-2.5 font-display text-xl font-bold">
                <Icon aria-hidden="true" className="size-5 text-link" />
                {label}
              </dt>
              <dd className="mt-2 text-muted">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-16 grid gap-10 rounded-3xl bg-mist p-6 sm:p-10 lg:grid-cols-2 lg:gap-20 elite:pane elite:mt-8 elite:rounded-[2.5rem] elite:lg:p-14">
          <div>
            <h2 className="text-[1.9rem]">Areas of focus</h2>
            <Ticks items={d.focus} />
          </div>
          <div>
            <p className="font-display text-6xl font-extrabold tracking-tight text-link elite:font-light elite:tracking-[-0.06em] elite:lg:text-8xl">{d.years} years</p>
            <p className="mt-2 text-lg text-muted">of clinical experience</p>
            {dept && (
              <Action to={`/departments/${dept.slug}`} variant="outline" arrow="right" className="mt-6">
                About {dept.name}
              </Action>
            )}
          </div>
        </div>
      </div>
    </>
  )
}

export function ArticlePage() {
  const a = findArticle(useParams().slug)
  const elite = useElite()
  useTitle(a?.title ?? 'Page not found')
  if (!a) return <NotFound />
  const more = articles.filter((x) => x.slug !== a.slug).slice(0, 3)
  return (
    <>
      <article>
        <header className={elite ? 'pt-32 pb-12 text-center lg:pt-40 lg:pb-16' : 'on-dark bg-navy pt-32 pb-40 text-white lg:pt-40 lg:pb-56'}>
          <Reveal className={cx('shell', elite ? 'max-w-5xl' : 'max-w-4xl')}>
            <Back to="/blog">Health blog</Back>
            <h1 className="text-[clamp(2.1rem,1.4rem+2.9vw,3.75rem)] elite:text-[clamp(2.3rem,1.2rem+4.4vw,5.4rem)] elite:leading-[1.02]">{a.title}</h1>
            <p className={cx('mt-5', elite ? 'text-muted' : 'text-white/85')}>
              {a.category}, <time dateTime={a.date}>{formatDate(a.date)}</time>, {a.minutes} minute read
            </p>
          </Reveal>
        </header>
        <div className={cx('shell', !elite && '-mt-28 max-w-5xl lg:-mt-40')}>
          <Photo id={a.photo} alt={a.alt} eager sizes="(min-width: 1024px) 60rem, 100vw" className="aspect-[16/9] w-full rounded-3xl shadow-lift elite:rounded-[2.25rem] elite:rounded-br-[7rem] elite:lg:aspect-[21/9] elite:lg:rounded-[3.25rem] elite:lg:rounded-br-[12rem]" />
        </div>
        <div className="shell max-w-3xl py-14 lg:py-20">
          {a.body.map((b, i) => (
            <Reveal key={i} y={16} className="mt-9 first:mt-0">
              {b.heading && <h2 className="mb-3 text-[1.75rem]">{b.heading}</h2>}
              <p className={i === 0 ? 'text-xl leading-relaxed' : 'text-lg leading-relaxed text-muted'}>{b.text}</p>
              {b.list && (
                <ul className="mt-4 space-y-2.5 text-lg text-muted">
                  {b.list.map((t) => (
                    <li key={t} className="flex gap-3">
                      <Check aria-hidden="true" className="mt-1.5 size-4.5 shrink-0 text-link" strokeWidth={3} />
                      {t}
                    </li>
                  ))}
                </ul>
              )}
            </Reveal>
          ))}
          <p className="mt-12 rounded-2xl bg-mist p-5 text-[0.9375rem] text-muted elite:pane elite:rounded-[1.75rem] elite:p-6">
            This article is general information and doesn’t replace advice from your own doctor. In an emergency, call your local emergency number.
          </p>
          <Action to="/appointment" size="lg" arrow="right" className="mt-8">
            Book an Appointment
          </Action>
        </div>
      </article>
      <aside aria-label="More articles" className="bg-mist py-16 lg:py-24 elite:bg-transparent">
        <div className="shell">
          <h2 className="text-[1.9rem]">Keep reading</h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {more.map((x) => (
              <li key={x.slug}>
                <ArticleCard a={x} />
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </>
  )
}
