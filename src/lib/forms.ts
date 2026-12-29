import { useRef, useState, type FormEvent } from 'react'

export type Values = Record<string, string>
export type Rule = (value: string) => string | undefined

export const required =
  (message: string): Rule =>
  (v) =>
    v.trim() ? undefined : message

export const email: Rule = (v) => {
  if (!v.trim()) return 'Enter an email address.'
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? undefined : 'Enter an email address like name@example.com.'
}

export const phone: Rule = (v) => {
  if (!v.trim()) return 'Enter a phone number.'
  const digits = v.replace(/\D/g, '')
  return /^[+\d\s().-]+$/.test(v.trim()) && digits.length >= 7 && digits.length <= 15
    ? undefined
    : 'Enter a phone number with 7 to 15 digits.'
}

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
export const tomorrow = () => {
  const d = new Date()
  d.setDate(d.getDate() + 1)
  return iso(d)
}

export const futureDate: Rule = (v) => {
  if (!v) return 'Choose a date.'
  return v >= tomorrow() ? undefined : 'Choose a date from tomorrow onwards.'
}

/** Outpatient clinics are closed on Sundays; see `hours` in data/site.ts. */
export const clinicDate: Rule = (v) =>
  futureDate(v) ?? (new Date(`${v}T12:00:00`).getDay() === 0 ? 'Clinics are closed on Sundays. Choose another day.' : undefined)

export const niceDate = (v: string) =>
  new Date(`${v}T12:00:00`).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })

export const TIMES = ['9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM']

/**
 * Preview submission.
 *
 * No service is connected, so by default this waits briefly and finishes without
 * sending anything. Set VITE_FORM_ENDPOINT at build time to POST the values as
 * JSON to a real service; the confirmation wording then changes to match.
 *
 * To see the error state in the preview, submit with the email fail@example.com.
 */
const endpoint: string | undefined = import.meta.env.VITE_FORM_ENDPOINT
export const isPreview = !endpoint

async function submit(form: string, values: Values) {
  if (endpoint) {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ form, ...values }),
    })
    if (!res.ok) throw new Error(`Form service answered ${res.status}`)
    return
  }
  await new Promise((r) => setTimeout(r, 1000))
  if (values.email?.trim().toLowerCase() === 'fail@example.com') throw new Error('Simulated failure')
}

export type Status = 'idle' | 'submitting' | 'success' | 'error'

export function useForm(name: string, initial: Values, rules: Record<string, Rule>) {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState<Record<string, string | undefined>>({})
  const [status, setStatus] = useState<Status>('idle')
  const formRef = useRef<HTMLFormElement>(null)

  const set = (key: string, value: string) => {
    setValues((v) => ({ ...v, [key]: value }))
    // Once a field has shown an error, re-check it as the visitor types.
    if (errors[key]) setErrors((e) => ({ ...e, [key]: rules[key]?.(value) }))
  }
  const blur = (key: string) => {
    if (values[key]) setErrors((e) => ({ ...e, [key]: rules[key]?.(values[key]) }))
  }
  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (status === 'submitting') return
    const next = Object.fromEntries(Object.entries(rules).map(([k, rule]) => [k, rule(values[k] ?? '')]))
    setErrors(next)
    const firstBad = Object.keys(rules).find((k) => next[k])
    if (firstBad) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstBad}"]`)?.focus()
      return
    }
    setStatus('submitting')
    try {
      await submit(name, values)
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }
  const reset = () => {
    setValues(initial)
    setErrors({})
    setStatus('idle')
  }
  return { values, errors, status, formRef, set, blur, onSubmit, reset }
}

export type FormState = ReturnType<typeof useForm>
