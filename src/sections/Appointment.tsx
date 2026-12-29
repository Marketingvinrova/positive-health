import { CalendarCheck, Clock3, Phone, UserRoundSearch } from 'lucide-react'
import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Field, SubmitButton, Success } from '../components/fields'
import { Parallax, Photo, Reveal, Title } from '../components/ui'
import { departments, findDepartment } from '../data/departments'
import { doctors, doctorsIn, findDoctor } from '../data/sample'
import { site, tel } from '../data/site'
import { clinicDate, email, niceDate, phone, required, TIMES, tomorrow, useForm } from '../lib/forms'
import { useElite } from '../lib/look'

const steps = [
  { icon: UserRoundSearch, title: 'Choose who to see', text: 'Pick a department, then a doctor.' },
  { icon: CalendarCheck, title: 'Pick a day and time', text: 'Clinics run Monday to Saturday.' },
  { icon: Clock3, title: 'We confirm with you', text: 'Our desk calls to agree the final slot.' },
]
const heading = 'Book your visit in two minutes.'
const intro = 'Tell us who you would like to see and when. No account needed.'

const Urgent = ({ className }: { className: string }) => (
  <p className={className}>
    For an emergency, please don’t book online. Call{' '}
    <a href={tel(site.emergencyPhone)} className="inline-flex items-center gap-1.5 font-bold whitespace-nowrap text-tint underline-offset-4 hover:underline">
      <Phone aria-hidden="true" className="size-4" />
      {site.emergencyPhone}
    </a>
  </p>
)

export function Appointment() {
  const elite = useElite()
  const [params] = useSearchParams()
  const form = useForm(
    'appointment',
    { name: '', phone: '', email: '', department: '', doctor: '', date: '', time: '', message: '' },
    {
      name: required('Enter the patient’s name.'),
      phone,
      email,
      department: required('Choose a department.'),
      doctor: required('Choose a doctor.'),
      date: clinicDate,
      time: required('Choose a time.'),
    },
  )
  const v = form.values
  const { set, reset } = form

  // "Book Appointment" on a doctor or department page arrives with the choice made.
  const wantDoctor = params.get('doctor')
  const wantDept = params.get('department')
  useEffect(() => {
    const doc = findDoctor(wantDoctor ?? undefined)
    const dept = findDepartment(doc?.department ?? wantDept ?? undefined)
    if (!dept) return
    set('department', dept.slug)
    set('doctor', doc?.slug ?? doctorsIn(dept.slug)[0]?.slug ?? '')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wantDoctor, wantDept])

  const chooseDepartment = {
    ...form,
    set: (key: string, value: string) => {
      set(key, value)
      if (findDoctor(v.doctor)?.department !== value) set('doctor', '')
    },
  }
  const chooseDoctor = {
    ...form,
    set: (key: string, value: string) => {
      set(key, value)
      const own = findDoctor(value)?.department
      if (own) set('department', own)
    },
  }
  const doctor = findDoctor(v.doctor)

  // Both variations share this form, and what has been typed survives a switch.
  const booking =
    form.status === 'success' ? (
      <Success
        title="Appointment requested."
        text={`Thank you, ${v.name.trim()}. We will call you to confirm the exact time.`}
        rows={[
          ['Doctor', doctor?.name ?? ''],
          ['Department', findDepartment(v.department)?.name ?? ''],
          ['Date', niceDate(v.date)],
          ['Time', v.time],
        ]}
        onDone={reset}
        doneLabel="Book another appointment"
      />
    ) : (
      <form ref={form.formRef} onSubmit={form.onSubmit} noValidate aria-label="Book an appointment" className="grid gap-4 sm:grid-cols-2">
        <Field form={form} name="name" label="Patient Name" autoComplete="name" />
        <Field form={form} name="phone" label="Phone Number" type="tel" autoComplete="tel" />
        <Field form={form} name="email" label="Email Address" type="email" autoComplete="email" className="sm:col-span-2" />
        <Field form={chooseDepartment} name="department" label="Select Department" placeholder="Choose a department" options={departments.map((d) => ({ value: d.slug, label: d.name }))} />
        <Field
          form={chooseDoctor}
          name="doctor"
          label="Select Doctor"
          placeholder="Choose a doctor"
          options={(v.department ? doctorsIn(v.department) : doctors).map((d) => ({ value: d.slug, label: d.name }))}
          hint={doctor && doctor.days.length > 1 ? `Usually in clinic ${doctor.days.join(', ')}` : undefined}
        />
        <Field form={form} name="date" label="Preferred Date" type="date" min={tomorrow()} />
        <Field form={form} name="time" label="Preferred Time" placeholder="Choose a time" options={TIMES.map((t) => ({ value: t, label: t }))} />
        <Field form={form} name="message" label="Message" multiline optional placeholder="Anything we should know before your visit" className="sm:col-span-2" />
        <SubmitButton form={form} className="mt-1 sm:col-span-2">
          Confirm Appointment
        </SubmitButton>
      </form>
    )
  const picture = <Photo id="1788715532273-f4ebc9d27b5d" alt="" sizes="100vw" widths={[800, 1400, 2000, 2800]} />

  if (elite)
    return (
      <section id="appointment" className="section-pad">
        <div className="shell">
          <Reveal className="grid items-end gap-6 lg:grid-cols-[2.2fr_1fr] lg:gap-16">
            <Title>{heading}</Title>
            <p className="text-lg text-muted">{intro}</p>
          </Reveal>
          <div className="mt-10 grid lg:mt-14 lg:grid-cols-12">
            {/* The picture runs behind the form's edge; the steps wait on its open side. */}
            <div className="on-dark relative isolate flex flex-col justify-end overflow-hidden rounded-[2.25rem] text-white max-lg:pb-28 lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:rounded-[3.25rem] lg:rounded-tr-[9rem]">
              <Parallax by={50} className="-z-20">{picture}</Parallax>
              <div className="absolute inset-0 -z-10 bg-linear-to-t from-navy/95 via-navy/60 to-navy/15" />
              <Reveal className="p-6 pt-40 sm:p-10 sm:pt-56 lg:ml-auto lg:w-[76%] lg:p-10">
                <ol className="space-y-2.5">
                  {steps.map(({ icon: Icon, title, text }) => (
                    <li key={title} className="glass-dark flex items-center gap-4 rounded-[1.5rem] p-3.5">
                      <span className="grid size-12 shrink-0 place-items-center rounded-full bg-tint text-navy">
                        <Icon aria-hidden="true" className="size-5.5" strokeWidth={1.9} />
                      </span>
                      <div>
                        <h3 className="text-lg">{title}</h3>
                        <p className="leading-snug text-white/85">{text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                <Urgent className="mt-6 text-white/90" />
              </Reveal>
            </div>
            <Reveal delay={0.12} className="glass relative z-10 mx-3 -mt-20 rounded-[2.25rem] p-5 sm:mx-8 sm:p-9 lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:mx-0 lg:my-14 lg:rounded-[2.75rem] lg:p-10">
              {booking}
            </Reveal>
          </div>
        </div>
      </section>
    )

  return (
    <section id="appointment" className="on-dark relative isolate overflow-hidden bg-navy text-white">
      <Parallax by={60} className="-z-20">{picture}</Parallax>
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-navy/95 via-navy/80 to-petrol/55" />
      <div className="shell section-pad grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <Reveal className="lg:pt-8">
          <Title>{heading}</Title>
          <p className="mt-5 max-w-md text-lg text-white/85">{intro}</p>
          <ol className="mt-10 space-y-7">
            {steps.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-4">
                <span className="glass-dark grid size-13 shrink-0 place-items-center rounded-2xl">
                  <Icon aria-hidden="true" className="size-6 text-tint" strokeWidth={1.8} />
                </span>
                <div>
                  <h3 className="text-lg tracking-normal">{title}</h3>
                  <p className="text-white/80">{text}</p>
                </div>
              </li>
            ))}
          </ol>
          <Urgent className="mt-10 border-t border-white/20 pt-6 text-white/85" />
        </Reveal>

        <Reveal delay={0.12} className="on-light rounded-[1.75rem] bg-surface p-5 text-ink shadow-lift sm:p-8">
          {booking}
        </Reveal>
      </div>
    </section>
  )
}
