import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react'
import { departments } from '../data/departments'
import { email, futureDate, niceDate, phone, required, TIMES, tomorrow, useForm } from '../lib/forms'
import { Field, SubmitButton, Success } from './fields'
import { Modal } from './Modal'

type Kind = 'demo' | 'trial'

interface Popups {
  open: (kind: Kind) => void
  /** Opens the demo popup unless this visit has already shown it. */
  suggestDemo: () => void
}

const Ctx = createContext<Popups | null>(null)
export const usePopups = () => useContext(Ctx)!

export function PopupProvider({ children }: { children: ReactNode }) {
  const [kind, setKind] = useState<Kind | null>(null)
  const [busy, setBusy] = useState(false)
  // Kept in memory on purpose: one automatic popup per page visit.
  const shown = useRef(false)

  const open = useCallback((k: Kind) => {
    shown.current = true
    setKind(k)
  }, [])
  const suggestDemo = useCallback(() => {
    if (!shown.current) open('demo')
  }, [open])
  const close = useCallback(() => setKind(null), [])
  const api = useMemo(() => ({ open, suggestDemo }), [open, suggestDemo])

  return (
    <Ctx.Provider value={api}>
      {children}
      <Modal open={kind === 'demo'} onClose={close} busy={busy} label="Book a demo" className="max-w-2xl">
        <DemoForm onClose={close} onBusy={setBusy} />
      </Modal>
      <Modal open={kind === 'trial'} onClose={close} busy={busy} label="Start a free trial" className="max-w-lg">
        <TrialForm onClose={close} onBusy={setBusy} />
      </Modal>
    </Ctx.Provider>
  )
}

interface PopupFormProps {
  onClose: () => void
  onBusy: (busy: boolean) => void
}

function useBusySubmit(form: ReturnType<typeof useForm>, onBusy: (b: boolean) => void) {
  return async (e: React.FormEvent) => {
    onBusy(true)
    try {
      await form.onSubmit(e)
    } finally {
      onBusy(false)
    }
  }
}

const name = required('Enter your full name.')

function DemoForm({ onClose, onBusy }: PopupFormProps) {
  const form = useForm(
    'demo',
    { name: '', email: '', phone: '', hospital: '', department: '', date: '', time: '' },
    {
      name,
      email,
      phone,
      hospital: required('Enter your hospital’s name.'),
      department: required('Choose a department.'),
      date: futureDate,
      time: required('Choose a time.'),
    },
  )
  const submit = useBusySubmit(form, onBusy)
  const v = form.values

  if (form.status === 'success')
    return (
      <div className="p-6 sm:p-9">
        <Success
          title={`Thank you, ${v.name.trim().split(' ')[0]}.`}
          text="Here is the demo you asked for. Our team will confirm the time with you by email or phone."
          rows={[
            ['Hospital', v.hospital],
            ['Department', departments.find((d) => d.slug === v.department)?.name ?? ''],
            ['Date', niceDate(v.date)],
            ['Time', v.time],
          ]}
          onDone={onClose}
          doneLabel="Back to the website"
        />
      </div>
    )

  return (
    <div className="p-6 sm:p-9">
      <h2 className="pr-12 text-[clamp(1.75rem,1.4rem+1.4vw,2.35rem)]">Book a Demo</h2>
      <p className="mt-2 max-w-md pr-6 text-muted">See how Positive Health works for your hospital. Choose a time and we will walk you through it.</p>
      <form ref={form.formRef} onSubmit={submit} noValidate className="mt-6 grid gap-x-4 gap-y-4 sm:grid-cols-2">
        <Field form={form} name="name" label="Full Name" autoComplete="name" />
        <Field form={form} name="email" label="Email Address" type="email" autoComplete="email" />
        <Field form={form} name="phone" label="Phone Number" type="tel" autoComplete="tel" />
        <Field form={form} name="hospital" label="Hospital Name" autoComplete="organization" />
        <Field
          form={form}
          name="department"
          label="Select Department"
          placeholder="Choose a department"
          options={departments.map((d) => ({ value: d.slug, label: d.name }))}
          className="sm:col-span-2"
        />
        <Field form={form} name="date" label="Preferred Date" type="date" min={tomorrow()} />
        <Field form={form} name="time" label="Preferred Time" placeholder="Choose a time" options={TIMES.map((t) => ({ value: t, label: t }))} />
        <SubmitButton form={form} className="mt-2 sm:col-span-2">
          Schedule a Demo
        </SubmitButton>
      </form>
    </div>
  )
}

function TrialForm({ onClose, onBusy }: PopupFormProps) {
  const form = useForm(
    'trial',
    { name: '', email: '', phone: '', role: '' },
    { name, email, phone, role: required('Tell us who the trial is for.') },
  )
  const submit = useBusySubmit(form, onBusy)
  const v = form.values

  if (form.status === 'success')
    return (
      <div className="p-6 sm:p-9">
        <Success
          title={`Welcome, ${v.name.trim().split(' ')[0]}.`}
          text="Thank you for registering. We will be in touch with the next steps for your trial."
          rows={[
            ['Email', v.email],
            ['Phone', v.phone],
            ['Trial for', v.role],
          ]}
          onDone={onClose}
          doneLabel="Back to the website"
        />
      </div>
    )

  return (
    <div className="p-6 sm:p-9">
      <h2 className="pr-12 text-[clamp(1.75rem,1.4rem+1.4vw,2.35rem)]">Start your free trial</h2>
      <p className="mt-2 pr-6 text-muted">Register in under a minute. We will contact you to set everything up.</p>
      <form ref={form.formRef} onSubmit={submit} noValidate className="mt-6 grid gap-4">
        <Field form={form} name="name" label="Full Name" autoComplete="name" />
        <Field form={form} name="email" label="Email Address" type="email" autoComplete="email" />
        <Field form={form} name="phone" label="Phone Number" type="tel" autoComplete="tel" />
        <Field
          form={form}
          name="role"
          label="Who is the trial for?"
          options={['Me or my family', 'A clinic', 'A hospital'].map((r) => ({ value: r, label: r }))}
        />
        <SubmitButton form={form} className="mt-2">
          Create my trial
        </SubmitButton>
      </form>
    </div>
  )
}
