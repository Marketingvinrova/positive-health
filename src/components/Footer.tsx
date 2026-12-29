import { Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { departments } from '../data/departments'
import { menu, moreMenu, site, tel } from '../data/site'
import { useElite } from '../lib/look'
import { usePopups } from './Popups'
import { Action, Logo, SampleTag } from './ui'

/** lucide no longer ships brand icons, so these four are drawn here. */
const social = [
  { name: 'Facebook', url: site.social.facebook, d: 'M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.3H8v3h2.4V21z' },
  { name: 'Instagram', url: site.social.instagram, d: 'M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3zm4 2.8a4.2 4.2 0 1 1 0 8.4 4.2 4.2 0 0 1 0-8.4zm0 2a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4zm4.6-3.2a1 1 0 1 1 0 2 1 1 0 0 1 0-2z' },
  { name: 'LinkedIn', url: site.social.linkedin, d: 'M4 9h3.5v11H4zm1.750-5.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM10 9h3.3v1.5c.5-.9 1.7-1.8 3.4-1.8 3.2 0 3.8 2 3.8 4.8V20H17v-5.8c0-1.4 0-2.8-1.7-2.8s-1.9 1.3-1.9 2.7V20H10z' },
  { name: 'YouTube', url: site.social.youtube, d: 'M21.6 7.7a2.5 2.5 0 0 0-1.8-1.8C18.3 5.5 12 5.5 12 5.5s-6.3 0-7.8.4a2.5 2.5 0 0 0-1.8 1.8C2 9.2 2 12 2 12s0 2.8.4 4.3a2.5 2.5 0 0 0 1.8 1.8c1.5.4 7.8.4 7.8.4s6.3 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.5.4-4.3.4-4.3s0-2.8-.4-4.3zM10 15V9l5.2 3z' },
]

const link = 'inline-flex min-h-9 items-center text-white/75 transition-colors hover:text-tint'

export function Footer() {
  const popups = usePopups()
  const elite = useElite()
  return (
    <footer className="on-dark overflow-x-clip bg-navy-deep text-white elite:mt-32 elite:rounded-t-[2.5rem] elite:lg:rounded-t-[4rem]">
      <div className="shell">
        {/* Variation Two lifts this invitation onto its own panel, half above the footer. */}
        <div className="flex flex-col justify-between gap-8 border-b border-white/12 py-14 lg:flex-row lg:items-center lg:py-20 elite:island elite:relative elite:-top-24 elite:-mb-24 elite:rounded-[2.25rem] elite:border-0 elite:p-8 elite:shadow-lift elite:lg:rounded-[3.25rem] elite:lg:px-16 elite:lg:py-20">
          <h2 className="max-w-2xl text-[clamp(1.9rem,1.3rem+2.2vw,3.25rem)] elite:text-[clamp(2.2rem,1.2rem+3.2vw,4.2rem)] elite:leading-[1.02]">Your health can’t wait. Neither should you.</h2>
          <div className="flex flex-wrap gap-3">
            <Action to="/appointment" size="lg" variant="tint" arrow="right">
              Book an Appointment
            </Action>
            <Action size="lg" variant="outlineLight" onClick={() => popups.open('demo')}>
              Book a Demo
            </Action>
          </div>
        </div>
      </div>
      <div className="shell grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.5fr_1.3fr] lg:py-20">
        <div>
          <Logo />
          <p className="mt-5 max-w-sm text-white/75">
            A multispeciality hospital where expert doctors, modern technology and compassionate care come together, at any hour of the day.
          </p>
          <ul className="mt-6 flex gap-2.5">
            {social.map((s) => (
              <li key={s.name}>
                <a href={s.url} target="_blank" rel="noreferrer" aria-label={s.name} className="grid size-11 place-items-center rounded-xl border border-white/20 elite:rounded-full transition-colors hover:border-tint hover:bg-tint hover:text-navy">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-5">
                    <path fillRule="evenodd" d={s.d} />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <nav aria-label="Quick links">
          <h3 className="text-lg tracking-normal">Quick links</h3>
          <ul className="mt-3">
            {[...menu, ...moreMenu].map((m) => (
              <li key={m.to}>
                <Link to={m.to} className={link}>{m.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Medical departments">
          <h3 className="text-lg tracking-normal">Departments</h3>
          <ul className="mt-3 grid gap-x-6 min-[26rem]:grid-cols-2">
            {departments.map((d) => (
              <li key={d.slug}>
                <Link to={`/departments/${d.slug}`} className={link}>{d.name}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h3 className="text-lg tracking-normal">Contact</h3>
          <address className="mt-4 space-y-3.5 text-white/75 not-italic">
            <p className="flex gap-3">
              <MapPin aria-hidden="true" className="mt-1 size-4.5 shrink-0 text-tint" />
              <span>{site.address.join(', ')}</span>
            </p>
            <p className="flex gap-3">
              <Phone aria-hidden="true" className="mt-1 size-4.5 shrink-0 text-tint" />
              <a href={tel(site.phone)} className="hover:text-tint">{site.phone}</a>
            </p>
            <p className="flex gap-3">
              <Mail aria-hidden="true" className="mt-1 size-4.5 shrink-0 text-tint" />
              <a href={`mailto:${site.email}`} className="min-w-0 break-words hover:text-tint">{site.email}</a>
            </p>
          </address>
          <SampleTag dark className="mt-5">Sample contact details</SampleTag>
        </div>
      </div>
      {elite && (
        <p aria-hidden="true" className="pointer-events-none -mb-[0.16em] text-center font-display text-[13.4vw] leading-none font-semibold tracking-[-0.06em] whitespace-nowrap text-white/6 select-none">
          {site.name}
        </p>
      )}
      <div className="relative border-t border-white/12 elite:bg-navy-deep">
        <div className="shell flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-6 pr-24 text-[0.9375rem] text-white/70 sm:pr-52">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-7">
            <li><Link to="/privacy" className={link}>Privacy Policy</Link></li>
            <li><Link to="/terms" className={link}>Terms & Conditions</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
