import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { DoctorCard } from '../components/DoctorCard'
import { Select } from '../components/Select'
import { cx, Reveal, SampleTag, Title } from '../components/ui'
import { departments } from '../data/departments'
import { doctors } from '../data/sample'
import { useElite } from '../lib/look'

const specialities = [{ value: '', label: 'All Specialities' }, ...departments.map((d) => ({ value: d.slug, label: d.name }))]
const arrow = 'grid size-13 place-items-center rounded-full border border-ink/25 text-ink transition-colors hover:bg-contrast hover:text-on-contrast disabled:pointer-events-none disabled:opacity-30 elite:bg-surface/60'

export function Doctors() {
  const elite = useElite()
  const [dept, setDept] = useState('')
  const [edge, setEdge] = useState({ start: true, end: false })
  const track = useRef<HTMLUListElement>(null)
  const list = dept ? doctors.filter((d) => d.department === dept) : doctors

  const measure = () => {
    const t = track.current
    if (t) setEdge({ start: t.scrollLeft < 8, end: t.scrollLeft + t.clientWidth > t.scrollWidth - 8 })
  }
  useEffect(() => {
    track.current?.scrollTo({ left: 0 })
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [dept, elite])

  const move = (dir: 1 | -1) => {
    const t = track.current
    const card = t?.querySelector('li')
    if (!t || !card) return
    const step = card.offsetWidth + 20
    t.scrollBy({ left: dir * step * Math.max(1, Math.floor(t.clientWidth / step)), behavior: 'smooth' })
  }

  return (
    <section id="doctors" data-major className={cx('section-pad overflow-x-clip', !elite && 'bg-mist')}>
      <div className="shell">
        <Reveal className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl elite:max-w-4xl">
            <Title>Meet the doctors who will know your name.</Title>
            <SampleTag className="mt-5">Sample profiles. Replace with your own doctors.</SampleTag>
          </div>
          <div className="flex flex-wrap items-end gap-3">
            <div className="min-w-64 flex-1">
              <span id="doctor-filter-label" className="mb-1.5 block text-[0.9375rem] font-semibold">
                Speciality
              </span>
              <Select id="doctor-filter" labelledBy="doctor-filter-label" value={dept} onChange={setDept} options={specialities} className="border-accent/35 shadow-soft" />
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => move(-1)} disabled={edge.start} aria-label="Previous doctors" className={arrow}>
                <ChevronLeft aria-hidden="true" className="size-5" />
              </button>
              <button type="button" onClick={() => move(1)} disabled={edge.end} aria-label="Next doctors" className={arrow}>
                <ChevronRight aria-hidden="true" className="size-5" />
              </button>
            </div>
          </div>
        </Reveal>
        <ul
          ref={track}
          onScroll={measure}
          aria-label="Doctors"
          className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pt-2 pb-10 md:-mx-10 md:scroll-px-10 md:px-10 lg:mt-12"
        >
          {list.map((d, i) => (
            <li
              key={d.slug}
              className={cx(
                'w-[min(82vw,20rem)] shrink-0 snap-start sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]',
                // Variation Two shows a slice of the next portrait and lets every other card sit lower.
                elite ? 'xl:w-[calc((100%-3.75rem)/3.6)] lg:even:pt-10' : 'xl:w-[calc((100%-3.75rem)/4)]',
              )}
            >
              <Reveal delay={Math.min(i, 3) * 0.08} className="h-full">
                <DoctorCard d={d} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
