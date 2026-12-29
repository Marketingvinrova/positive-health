import { ArrowUpRight, Clock3, Mail, MapPin, Phone } from 'lucide-react'
import { Field, SubmitButton, Success } from '../components/fields'
import { cx, LogoMark, Reveal, SampleTag, Title } from '../components/ui'
import { mapsLink, site, tel } from '../data/site'
import { email, phone, required, useForm } from '../lib/forms'
import { useElite } from '../lib/look'

const link = 'font-semibold underline-offset-4 hover:text-link hover:underline'

/** The hospital's Google map once site.mapEmbedUrl is filled in, and a drawn one until then. */
function MapPanel({ className, pin }: { className: string; pin: string }) {
  if (site.mapEmbedUrl) return <iframe src={site.mapEmbedUrl} title={`Map showing ${site.name}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className={cx('w-full border-0', className)} />
  return (
    <div className={cx('relative isolate overflow-hidden bg-[color-mix(in_oklab,var(--color-accent)_11%,var(--color-surface))]', className)}>
      <svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="absolute inset-0 -z-10 size-full">
        <path d="M430-20c-30 90 40 130 10 210s-70 110-40 230h240V-20z" fill="color-mix(in oklab, var(--color-accent) 24%, var(--color-surface))" />
        <path d="M40 40h120v90H40zM190 250h130v110H190z" fill="color-mix(in oklab, var(--color-accent) 19%, var(--color-surface))" />
        <g stroke="color-mix(in oklab, var(--color-surface) 92%, var(--color-ink))" fill="none">
          <path strokeWidth="16" d="M-20 170 620 120M170-20l30 440" />
          <path strokeWidth="9" d="M-20 60 420 20M-20 290l640-50M330-20l40 440M60-20l20 440M500-20l20 440" />
          <path strokeWidth="5" d="M-20 230l400-34M110 0l14 400M250 0l24 400M-20 350l640-42" />
        </g>
      </svg>
      <span aria-hidden="true" className={cx('absolute -translate-1/2', pin)}>
        <span className="absolute inset-0 animate-ping rounded-2xl bg-accent/30 [animation-duration:2.5s]" />
        <span className="relative grid size-16 place-items-center rounded-2xl bg-navy shadow-lift">
          <LogoMark className="size-9" />
        </span>
      </span>
    </div>
  )
}

/** Shown beside the drawn map only. */
const MapNote = ({ className }: { className: string }) =>
  site.mapEmbedUrl ? null : (
    <div className={cx('flex flex-wrap items-center justify-between gap-x-3', className)}>
      <p className="text-[0.9375rem] text-muted">Map preview. Add your address to show the live map.</p>
      <a href={mapsLink} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-1.5 font-bold text-link hover:text-ink">
        Open Google Maps <ArrowUpRight aria-hidden="true" className="size-4" />
      </a>
    </div>
  )

const details = (
  <address className="grid gap-x-8 gap-y-7 not-italic sm:grid-cols-2">
    <div>
      <MapPin aria-hidden="true" className="size-6 text-link" />
      <h3 className="mt-2.5 text-lg tracking-normal">Visit</h3>
      <p className="text-muted">
        {site.address.map((l) => (
          <span key={l} className="block">{l}</span>
        ))}
      </p>
    </div>
    <div>
      <Phone aria-hidden="true" className="size-6 text-link" />
      <h3 className="mt-2.5 text-lg tracking-normal">Call</h3>
      <p><a href={tel(site.phone)} className={link}>{site.phone}</a></p>
      <p className="text-muted">
        Emergency <a href={tel(site.emergencyPhone)} className={`${link} text-ink`}>{site.emergencyPhone}</a>
      </p>
    </div>
    <div>
      <Mail aria-hidden="true" className="size-6 text-link" />
      <h3 className="mt-2.5 text-lg tracking-normal">Write</h3>
      <p className="break-words"><a href={`mailto:${site.email}`} className={link}>{site.email}</a></p>
    </div>
    <div>
      <Clock3 aria-hidden="true" className="size-6 text-link" />
      <h3 className="mt-2.5 text-lg tracking-normal">Working hours</h3>
      <ul className="space-y-1.5 text-muted">
        {site.hours.map((h) => (
          <li key={h.label} className="leading-snug">
            <span className="block font-semibold text-ink">{h.label}</span>
            {h.value}
          </li>
        ))}
      </ul>
    </div>
  </address>
)

export function Contact() {
  const elite = useElite()
  const form = useForm(
    'contact',
    { name: '', email: '', phone: '', message: '' },
    { name: required('Enter your name.'), email, phone, message: required('Tell us how we can help.') },
  )
  const v = form.values

  const enquiry =
    form.status === 'success' ? (
      <Success
        title={`Thank you, ${v.name.trim().split(' ')[0]}.`}
        text="We have your question and aim to reply within one working day."
        rows={[
          ['Email', v.email],
          ['Phone', v.phone],
        ]}
        onDone={form.reset}
        doneLabel="Send another message"
      />
    ) : (
      <>
        <h3 className="text-[1.75rem]">Send an enquiry</h3>
        <p className="mt-2 text-muted">Please don’t include private medical details here.</p>
        <form ref={form.formRef} onSubmit={form.onSubmit} noValidate aria-label="Contact enquiry" className="mt-6 grid gap-5">
          <Field form={form} name="name" label="Your Name" autoComplete="name" />
          <Field form={form} name="email" label="Email Address" type="email" autoComplete="email" />
          <Field form={form} name="phone" label="Phone Number" type="tel" autoComplete="tel" />
          <Field form={form} name="message" label="How can we help?" multiline />
          <SubmitButton form={form}>Send Enquiry</SubmitButton>
        </form>
      </>
    )

  return (
    <section id="contact" className="section-pad">
      <div className="shell">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-3xl elite:max-w-5xl">
            <Title>We are here when you need us.</Title>
            <p className="mt-5 text-lg text-muted">Ask a question, plan a visit or simply find your way to us.</p>
          </div>
          <SampleTag>Sample contact details</SampleTag>
        </Reveal>

        {elite ? (
          // One large map with the details and the form laid over it.
          <div className="relative mt-10 grid lg:mt-14 lg:grid-cols-12 lg:items-end lg:pb-10">
            <Reveal className="lg:absolute lg:inset-x-0 lg:top-0 lg:bottom-0">
              <MapPanel className="h-96 rounded-[2.25rem] lg:h-full lg:rounded-[3.25rem]" pin="top-[34%] left-1/2 lg:top-24 lg:left-[26%]" />
            </Reveal>
            <Reveal delay={0.1} className="glass relative z-10 mx-3 -mt-36 rounded-[2.25rem] p-6 sm:mx-8 sm:p-9 lg:col-span-6 lg:col-start-1 lg:mr-0 lg:mt-44 lg:ml-10 lg:rounded-[2.5rem]">
              {details}
              <MapNote className="mt-7 border-t border-ink/12 pt-4" />
            </Reveal>
            <Reveal delay={0.2} className="glass relative z-10 mx-3 mt-4 rounded-[2.25rem] p-6 sm:mx-8 sm:p-9 lg:col-span-5 lg:col-start-8 lg:mt-14 lg:mr-10 lg:-mb-24 lg:ml-0 lg:rounded-[2.5rem]">
              {enquiry}
            </Reveal>
          </div>
        ) : (
          <div className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-2">
            <div className="grid gap-6 lg:grid-rows-[auto_1fr]">
              <Reveal className="rounded-3xl bg-mist p-6 sm:p-8">{details}</Reveal>
              <Reveal delay={0.08} className="relative">
                <MapPanel className="h-80 rounded-3xl lg:h-full lg:min-h-80" pin="top-[36%] left-1/2" />
                <MapNote className="absolute inset-x-4 bottom-4 rounded-2xl bg-surface/92 p-3.5 pl-4 backdrop-blur-md" />
              </Reveal>
            </div>
            <Reveal delay={0.12} className="rounded-3xl border border-line bg-surface p-6 shadow-soft sm:p-9">
              {enquiry}
            </Reveal>
          </div>
        )}
      </div>
    </section>
  )
}
