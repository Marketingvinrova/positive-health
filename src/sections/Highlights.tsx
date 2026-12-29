import { motion } from 'framer-motion'
import { cx, rise, spotlight, Stagger } from '../components/ui'
import { highlights } from '../data/content'
import { useElite } from '../lib/look'

/** Variation One: one strip that overlaps the hero. Variation Two: five loose cards at different heights. */
export function Highlights() {
  const elite = useElite()
  return (
    <section aria-label="Healthcare highlights" className="relative z-20">
      <div className={cx('shell', elite ? 'pt-6 lg:pt-8' : '-mt-2 lg:-mt-16')} {...(elite && spotlight)}>
        <Stagger
          gap={0.09}
          amount={0.2}
          className={
            elite
              ? 'grid gap-3 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4 lg:pb-12'
              : 'grid overflow-hidden rounded-[1.75rem] bg-surface shadow-lift max-lg:divide-y max-lg:divide-line max-lg:border max-lg:border-line lg:grid-cols-5 lg:divide-x lg:divide-line'
          }
        >
          {highlights.map(({ icon: Icon, title, text }) =>
            elite ? (
              <motion.li key={title} variants={rise} className="sm:last:col-span-2 lg:last:col-span-1 lg:even:translate-y-10">
                <div className="spot pane group flex h-full gap-4 rounded-[1.75rem] p-5 transition duration-500 hover:-translate-y-1.5 lg:flex-col lg:gap-10 lg:p-6">
                  <span className="grid size-13 shrink-0 place-items-center rounded-full bg-linear-to-br from-strong to-strong-hover text-white shadow-[0_12px_26px_-10px_var(--color-accent)] transition-transform duration-500 group-hover:rotate-8">
                    <Icon aria-hidden="true" strokeWidth={1.7} className="size-6" />
                  </span>
                  <div>
                    <h2 className="text-[1.125rem] leading-snug font-semibold tracking-tight">{title}</h2>
                    <p className="mt-1.5 text-[0.9375rem] leading-normal text-muted">{text}</p>
                  </div>
                </div>
              </motion.li>
            ) : (
              <motion.li key={title} variants={rise} className="group flex gap-4 p-5 transition-colors duration-300 hover:bg-navy hover:text-white lg:flex-col lg:gap-5 lg:p-6 xl:p-7">
                <Icon aria-hidden="true" strokeWidth={1.6} className="size-9 shrink-0 text-link transition duration-300 group-hover:-translate-y-1 group-hover:text-tint" />
                <div>
                  <h2 className="text-[1.0625rem] leading-snug tracking-normal">{title}</h2>
                  <p className="mt-1 text-[0.9375rem] leading-normal text-muted transition-colors duration-300 group-hover:text-white/80">{text}</p>
                </div>
              </motion.li>
            ),
          )}
        </Stagger>
      </div>
    </section>
  )
}
