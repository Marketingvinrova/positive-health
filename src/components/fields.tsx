import { CheckCircle2, CircleAlert, LoaderCircle } from 'lucide-react'
import { useEffect, useId, useRef, type ReactNode } from 'react'
import { isPreview, type FormState } from '../lib/forms'
import { Select, type Option } from './Select'
import { Action, cx } from './ui'

interface FieldProps {
  form: FormState
  name: string
  label: string
  type?: string
  options?: Option[]
  placeholder?: string
  autoComplete?: string
  min?: string
  multiline?: boolean
  optional?: boolean
  hint?: string
  className?: string
}

const control =
  'w-full rounded-xl border bg-surface px-4 text-base text-ink transition-colors placeholder:text-muted/85 hover:border-ink/40 elite:rounded-2xl focus:border-strong focus:outline-none focus:ring-4 focus:ring-accent/15'

/** One labelled input. Errors are announced and linked to the control. */
export function Field({ form, name, label, type = 'text', options, placeholder, autoComplete, min, multiline, optional, hint, className }: FieldProps) {
  const id = useId()
  const error = form.errors[name]
  const value = form.values[name] ?? ''
  const change = (next: string) => form.set(name, next)
  const shared = {
    id,
    name,
    value,
    onBlur: () => form.blur(name),
    'aria-invalid': !!error,
    'aria-required': !optional,
    'aria-describedby': error || hint ? `${id}-note` : undefined,
    disabled: form.status === 'submitting',
  }
  const onChange = (e: { target: { value: string } }) => change(e.target.value)
  const border = error ? 'border-danger' : 'border-line'
  // A click on a dropdown's label focuses it, as with a native select, without opening it.
  const labelClick = options && ((e: React.MouseEvent) => {
    e.preventDefault()
    document.getElementById(id)?.focus()
  })
  return (
    <div className={className}>
      <label id={`${id}-label`} htmlFor={id} onClick={labelClick} className="mb-1.5 block text-[0.9375rem] font-semibold text-ink">
        {label}
        {optional && <span className="font-normal text-muted"> (optional)</span>}
      </label>
      {options ? (
        <Select {...shared} labelledBy={`${id}-label`} onChange={change} options={options} placeholder={placeholder} className={border} />
      ) : multiline ? (
        <textarea {...shared} onChange={onChange} rows={3} placeholder={placeholder} className={cx(control, border, 'resize-y py-3')} />
      ) : (
        <input {...shared} onChange={onChange} type={type} min={min} placeholder={placeholder} autoComplete={autoComplete} className={cx(control, border, 'h-13 min-w-0 appearance-none')} />
      )}
      {(error || hint) && (
        <p id={`${id}-note`} role={error ? 'alert' : undefined} className={cx('mt-1.5 text-sm', error ? 'text-danger' : 'text-muted')}>
          {error ?? hint}
        </p>
      )}
    </div>
  )
}

export function SubmitButton({ form, children, className }: { form: FormState; children: ReactNode; className?: string }) {
  const busy = form.status === 'submitting'
  return (
    <div className={className}>
      {form.status === 'error' && (
        <p role="alert" className="mb-4 flex gap-2.5 rounded-xl bg-danger/8 p-3.5 text-[0.9375rem] text-danger">
          <CircleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
          We couldn’t send this. Your details are still here, so please try again in a moment.
        </p>
      )}
      <Action type="submit" size="lg" disabled={busy} arrow={busy ? undefined : 'right'} className="w-full">
        {busy ? (
          <>
            <LoaderCircle aria-hidden="true" className="size-5 animate-spin" /> Sending
          </>
        ) : (
          children
        )}
      </Action>
    </div>
  )
}

/** Confirmation that replaces a form. Says plainly when nothing was really sent. */
export function Success({ title, text, rows, onDone, doneLabel }: { title: string; text: string; rows: [string, string][]; onDone: () => void; doneLabel: string }) {
  const ref = useRef<HTMLHeadingElement>(null)
  useEffect(() => ref.current?.focus({ preventScroll: true }), [])
  return (
    <div className="py-2">
      <span className="grid size-16 place-items-center rounded-full bg-chip text-deep">
        <CheckCircle2 aria-hidden="true" className="size-8" />
      </span>
      <h3 ref={ref} tabIndex={-1} className="mt-5 text-[1.75rem] focus:outline-none">
        {title}
      </h3>
      <p className="mt-2 text-muted">{text}</p>
      <dl className="mt-6 divide-y divide-line border-y border-line">
        {rows
          .filter(([, v]) => v)
          .map(([k, v]) => (
            <div key={k} className="flex justify-between gap-6 py-3">
              <dt className="text-muted">{k}</dt>
              <dd className="text-right font-semibold break-words">{v}</dd>
            </div>
          ))}
      </dl>
      {isPreview && <p className="mt-4 text-sm text-muted">Website preview: this is how the confirmation will look. The form isn’t connected yet, so nothing was sent.</p>}
      <Action variant="outline" className="mt-6" onClick={onDone}>
        {doneLabel}
      </Action>
    </div>
  )
}
