import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Action, cx, ease, Photo, Reveal, Title } from '../components/ui'
import { articles, formatDate, type Article } from '../data/content'
import { useElite } from '../lib/look'

const card = 'group flex h-full flex-col overflow-hidden rounded-3xl bg-surface shadow-soft transition duration-500 hover:-translate-y-1 hover:shadow-lift border border-transparent dark:border-line'

/** Variation One: a white card. Variation Two: no card at all, just a rounded picture and its words. */
export function ArticleCard({ a, row }: { a: Article; row?: boolean }) {
  const elite = useElite()
  if (elite)
    return (
      <Link to={`/blog/${a.slug}`} className={cx('group grid h-full content-start gap-5 rounded-[2rem]', row && 'sm:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] sm:content-stretch lg:gap-7')}>
        <div className={cx('relative overflow-hidden rounded-[2rem] transition-[border-radius] duration-700 group-hover:rounded-tr-[5rem]', row && 'sm:min-h-56')}>
          <Photo id={a.photo} alt={a.alt} sizes={row ? '(min-width: 1024px) 18rem, (min-width: 640px) 45vw, 100vw' : '(min-width: 1024px) 28rem, 100vw'} className={cx('aspect-[16/11] w-full transition-transform duration-1000 ease-out group-hover:scale-107', row && 'sm:absolute sm:inset-0 sm:aspect-auto sm:h-full')} />
        </div>
        <div className="flex flex-col items-start justify-center pr-2">
          <Meta a={a} />
          <h3 className="mt-2.5 text-[1.45rem] leading-[1.18] transition-colors group-hover:text-link">{a.title}</h3>
          <p className="mt-2.5 text-muted">{a.short}</p>
          <More />
        </div>
      </Link>
    )
  return (
    <Link to={`/blog/${a.slug}`} className={cx(card, row && 'sm:flex-row')}>
      <div className={cx('relative overflow-hidden', row && 'sm:w-[42%] sm:shrink-0')}>
        <Photo id={a.photo} alt={a.alt} sizes={row ? '(min-width: 640px) 20rem, 100vw' : '(min-width: 1024px) 26rem, 100vw'} className={cx('aspect-[16/10] w-full transition-transform duration-700 group-hover:scale-105', row && 'sm:absolute sm:inset-0 sm:aspect-auto sm:h-full')} />
      </div>
      <Body a={a} />
    </Link>
  )
}

const Meta = ({ a, className }: { a: Article; className?: string }) => (
  <p className={cx('text-[0.9375rem] text-muted', className)}>
    <span className="font-semibold text-link">{a.category}</span>
    <span aria-hidden="true" className="mx-2">·</span>
    <time dateTime={a.date}>{formatDate(a.date)}</time>
  </p>
)
const More = ({ className = 'pt-4 text-link' }: { className?: string }) => (
  <span className={cx('mt-auto inline-flex items-center gap-2 font-bold', className)}>
    Read More
    <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1.5" />
  </span>
)

function Body({ a, big }: { a: Article; big?: boolean }) {
  return (
    <div className={cx('flex flex-1 flex-col', big ? 'p-6 lg:p-9' : 'p-5 lg:p-6')}>
      <Meta a={a} />
      <h3 className={cx('mt-3 transition-colors group-hover:text-link', big ? 'text-[clamp(1.6rem,1.2rem+1.3vw,2.3rem)]' : 'text-[1.3125rem] leading-snug')}>{a.title}</h3>
      <p className={cx('mt-2.5 text-muted', big && 'text-lg')}>{a.short}</p>
      <More className="pt-5 text-link" />
    </div>
  )
}

/** Variation Two's lead story: the picture fills the space and the words sit on glass at its foot. */
function Cover({ a }: { a: Article }) {
  return (
    <Link to={`/blog/${a.slug}`} className="group relative isolate flex h-full min-h-[34rem] flex-col justify-end overflow-hidden rounded-[2.25rem] rounded-bl-[6rem] p-3.5 transition-[border-radius] duration-700 hover:rounded-bl-[2.25rem] lg:min-h-[44rem] lg:rounded-[3.25rem] lg:rounded-bl-[10rem] lg:p-5 lg:hover:rounded-bl-[3.25rem]">
      <Photo id={a.photo} alt={a.alt} sizes="(min-width: 1024px) 45rem, 100vw" className="absolute inset-0 -z-10 size-full transition-transform duration-1000 ease-out group-hover:scale-105" />
      <div className="glass ml-auto rounded-[1.8rem] p-6 lg:w-[86%] lg:rounded-[2.4rem] lg:p-9">
        <div className="flex items-start justify-between gap-5">
          <Meta a={a} className="[&>span]:text-deep" />
          <span className="-mt-1 grid size-11 shrink-0 place-items-center rounded-full bg-contrast text-on-contrast transition duration-500 group-hover:rotate-45 group-hover:bg-strong group-hover:text-white">
            <ArrowUpRight aria-hidden="true" className="size-5" />
          </span>
        </div>
        <h3 className="mt-2 text-[clamp(1.6rem,1.1rem+1.6vw,2.6rem)] leading-[1.08] font-medium! tracking-[-0.04em]!">{a.title}</h3>
        <p className="mt-3 text-ink/85 lg:text-lg">{a.short}</p>
        <More className="pt-4 text-ink" />
      </div>
    </Link>
  )
}

export function Blog() {
  const elite = useElite()
  const [all, setAll] = useState(false)
  const [lead, ...rest] = articles
  return (
    <section id="blog" data-major className={cx('section-pad', !elite && 'bg-mist')}>
      <div className="shell">
        <Reveal className={elite ? 'grid items-end gap-6 lg:grid-cols-[2.2fr_1fr] lg:gap-16' : 'max-w-3xl'}>
          <Title>Small reads for healthier days.</Title>
          <p className={cx('text-lg text-muted', !elite && 'mt-5')}>Clear, practical guidance you can use this week.</p>
        </Reveal>
        <div className={cx('mt-12 grid lg:mt-16', elite ? 'gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-x-14' : 'gap-5 lg:grid-cols-2')}>
          <Reveal className="lg:row-span-2">
            {elite ? (
              <Cover a={lead} />
            ) : (
              <Link to={`/blog/${lead.slug}`} className={card}>
                <div className="relative overflow-hidden lg:min-h-80 lg:flex-1">
                  <Photo id={lead.photo} alt={lead.alt} sizes="(min-width: 1024px) 40rem, 100vw" className="aspect-[16/10] w-full transition-transform duration-700 group-hover:scale-105 lg:absolute lg:inset-0 lg:aspect-auto lg:h-full" />
                </div>
                <div className="flex">
                  <Body a={lead} big />
                </div>
              </Link>
            )}
          </Reveal>
          {rest.slice(0, 2).map((a, i) => (
            <Reveal key={a.slug} delay={0.1 * (i + 1)}>
              <ArticleCard a={a} row />
            </Reveal>
          ))}
        </div>
        <AnimatePresence initial={false}>
          {all && (
            <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5, ease }} className="-mx-4 grid gap-5 overflow-hidden px-4 md:grid-cols-3 elite:gap-10">
              {rest.slice(2).map((a) => (
                <li key={a.slug} className="pt-5 pb-4 elite:pt-10">
                  <ArticleCard a={a} />
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
        <Action variant="outline" size="lg" aria-expanded={all} onClick={() => setAll(!all)} className="mt-10">
          {all ? 'Show fewer articles' : 'Show all articles'}
        </Action>
      </div>
    </section>
  )
}
