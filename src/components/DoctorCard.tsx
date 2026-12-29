import { findDepartment } from '../data/departments'
import type { Doctor } from '../data/sample'
import { useElite } from '../lib/look'
import { Action, Photo } from './ui'

export function DoctorCard({ d }: { d: Doctor }) {
  return useElite() ? <Portrait d={d} /> : <Card d={d} />
}

function Card({ d }: { d: Doctor }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-transparent bg-surface shadow-soft transition duration-500 hover:-translate-y-1.5 hover:border-accent/35 hover:shadow-lift dark:border-line">
      <div className="relative overflow-hidden">
        <Photo
          id={d.photo}
          alt={`Portrait of ${d.name}`}
          faces={4 / 4.4}
          widths={[320, 480, 640, 900]}
          sizes="(min-width: 1280px) 20rem, (min-width: 640px) 45vw, 85vw"
          className="aspect-[4/4.4] w-full transition-transform duration-700 group-hover:scale-105"
        />
        <span aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-navy/45 to-transparent to-45% opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="font-semibold text-link">{findDepartment(d.department)?.name}</p>
        <h3 className="mt-1 text-[1.4rem]">{d.name}</h3>
        <p className="mt-2 text-[0.9375rem] leading-normal text-muted">{d.qualifications}</p>
        <p className="mt-1 text-[0.9375rem] text-muted">
          <strong className="font-bold text-ink">{d.years} years</strong> of experience
        </p>
        <div className="mt-auto grid gap-2 pt-5">
          <Action to={`/appointment?doctor=${d.slug}`}>Book Appointment</Action>
          <Action to={`/doctors/${d.slug}`} variant="outline">
            View Profile
          </Action>
        </div>
      </div>
    </article>
  )
}

/** Full portrait with a glass name plate. Details and buttons open on hover or focus, and always show on touch screens. */
function Portrait({ d }: { d: Doctor }) {
  return (
    <article className="group relative isolate flex h-[33rem] flex-col justify-end overflow-hidden rounded-[2.25rem] p-3 shadow-soft transition-[box-shadow,border-radius] duration-700 hover:rounded-tl-[6rem] hover:shadow-lift">
      <Photo
        id={d.photo}
        alt={`Portrait of ${d.name}`}
        faces={0.68}
        widths={[320, 480, 640, 900]}
        sizes="(min-width: 1280px) 22rem, (min-width: 640px) 45vw, 85vw"
        className="absolute inset-0 -z-20 size-full transition-transform duration-1000 ease-out group-hover:scale-105"
      />
      <span aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-navy/40 to-transparent to-55%" />
      <div className="glass rounded-[1.6rem] p-5">
        <p className="text-[0.9375rem] font-semibold text-deep">{findDepartment(d.department)?.name}</p>
        <h3 className="mt-0.5 text-[1.4rem] leading-tight">{d.name}</h3>
        <div className="grid grid-rows-[1fr] transition-[grid-template-rows] duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)]:grid-rows-[0fr] [@media(hover:hover)]:group-focus-within:grid-rows-[1fr] [@media(hover:hover)]:group-hover:grid-rows-[1fr]">
          {/* Side padding keeps focus outlines from being cut by the clip. */}
          <div className="-mx-2 overflow-hidden px-2">
            <p className="pt-2.5 text-[0.9375rem] leading-normal text-ink/85">{d.qualifications}</p>
            <p className="mt-0.5 text-[0.9375rem] text-ink/85">
              <strong className="font-bold text-ink">{d.years} years</strong> of experience
            </p>
            <div className="grid gap-2 pt-4 pb-1">
              <Action to={`/appointment?doctor=${d.slug}`}>Book Appointment</Action>
              <Action to={`/doctors/${d.slug}`} variant="outline">
                View Profile
              </Action>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
