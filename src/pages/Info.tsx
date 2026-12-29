import type { ReactNode } from 'react'
import { Action, PageHeader, Photo, Reveal, SampleTag } from '../components/ui'
import { site } from '../data/site'
import { useTitle } from '../lib/hooks'
import { useElite } from '../lib/look'

const promises = [
  { title: 'We listen first', text: 'Every visit starts with your story, in your words. Tests and treatment come after we understand what matters to you.' },
  { title: 'We plan together', text: 'When your care needs more than one speciality, your doctors talk to each other so you get one plan instead of several.' },
  { title: 'We explain clearly', text: 'You will know what we recommend, why we recommend it and what the alternatives are, before anything begins.' },
  { title: 'We stay in touch', text: 'Going home is part of treatment. You leave with written instructions and a number to call if something doesn’t feel right.' },
]

export function StoryPage() {
  useTitle('Our story')
  return (
    <>
      <PageHeader title="A hospital that treats people, not only conditions." intro="What we believe, and how it shapes the care you receive." photo="1758691462666-6470b740f544" />
      <div className="shell section-pad grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <Reveal>
          <h2 className="h-section lg:sticky lg:top-32">Four promises we make to every patient.</h2>
        </Reveal>
        <ol className="space-y-10 elite:space-y-4 elite:lg:[&>li:nth-child(even)]:-translate-x-10">
          {promises.map((p) => (
            <li key={p.title}>
              <Reveal className="border-t border-ink/15 pt-7 elite:pane elite:rounded-[2rem] elite:p-7 elite:lg:p-9">
                <h3 className="text-[1.75rem]">{p.title}</h3>
                <p className="mt-3 text-lg text-muted">{p.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
      <div className="shell pb-20 lg:pb-32">
        <Reveal className="on-dark relative isolate overflow-hidden rounded-[2rem] bg-navy text-white elite:rounded-[2.5rem] elite:lg:rounded-[3.25rem] elite:lg:rounded-tl-[10rem]">
          <Photo id="1758691462814-485c3672e447" alt="A doctor writing notes on a clipboard" sizes="100vw" className="absolute inset-0 -z-20 size-full" />
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-navy via-navy/85 to-navy/40" />
          <div className="max-w-xl px-6 py-16 sm:px-12 lg:py-24 elite:lg:pl-24">
            <h2 className="text-[clamp(1.9rem,1.4rem+1.8vw,2.9rem)]">Come and meet the team.</h2>
            <p className="mt-4 text-lg text-white/85">Choose a doctor and a time that suits you.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Action to="/appointment" size="lg" arrow="right">
                Book an Appointment
              </Action>
              <Action to="/doctors" size="lg" variant="outlineLight">
                Our Doctors
              </Action>
            </div>
          </div>
        </Reveal>
      </div>
    </>
  )
}

function LegalPage({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  useTitle(title)
  return (
    <>
      <PageHeader title={title} intro={intro} />
      <div className="shell max-w-3xl space-y-10 py-16 text-lg text-muted lg:py-24 [&_h2]:mb-3 [&_h2]:text-[1.6rem] [&_h2]:text-ink">
        <SampleTag>Draft for legal review before launch</SampleTag>
        {children}
      </div>
    </>
  )
}

const Clause = ({ title, children }: { title: string; children: ReactNode }) => (
  <section>
    <h2>{title}</h2>
    <p>{children}</p>
  </section>
)

export function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" intro="How we handle the information you share through this website.">
      <Clause title="What we collect">When you fill in a form we receive the details you type: your name, phone number, email address, preferred date and time, and any message. Please don’t include private medical details in website forms.</Clause>
      <Clause title="How we use it">We use your details only to answer your request, arrange an appointment or demo, and contact you about it. We do not sell personal information.</Clause>
      <Clause title="Who can see it">Only staff who need your details to respond to you. Medical records are held separately from this website under stricter controls.</Clause>
      <Clause title="Services this site uses">Photographs load from Unsplash. If you open WhatsApp or Google Maps from a link here, their own privacy terms apply.</Clause>
      <Clause title="Your choices">You can ask to see, correct or delete the details you sent through this website by writing to {site.email}.</Clause>
    </LegalPage>
  )
}

export function TermsPage() {
  return (
    <LegalPage title="Terms & Conditions" intro="The basics of using this website.">
      <Clause title="Information, not medical advice">Articles and department pages are for general information. They don’t replace an examination or advice from a qualified doctor.</Clause>
      <Clause title="Emergencies">Don’t use this website, its forms or WhatsApp in an emergency. Call your local emergency number or go to the nearest emergency department.</Clause>
      <Clause title="Appointment requests">Sending a request does not guarantee a slot. An appointment is confirmed only once our team has contacted you.</Clause>
      <Clause title="Trials and demos">Trial and demo requests are subject to availability. We will explain any conditions before you begin.</Clause>
      <Clause title="Links to other websites">We link to other sites when they may be useful, but we aren’t responsible for what they publish.</Clause>
    </LegalPage>
  )
}

export function NotFound() {
  useTitle('Page not found')
  const elite = useElite()
  return (
    <PageHeader title="We couldn’t find that page." intro="The link may be old or mistyped. These will get you back on track.">
      <div className="mb-6 flex flex-wrap gap-3">
        <Action to="/" variant={elite ? 'accent' : 'tint'}>
          Go to the home page
        </Action>
        <Action to="/contact" variant={elite ? 'outline' : 'outlineLight'}>
          Contact us
        </Action>
      </div>
    </PageHeader>
  )
}
