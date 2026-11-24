import { useEffect, useRef, useState, type FormEvent } from 'react'
import { CheckCircle, PaperPlaneTilt, WarningCircle } from '@/site/lib/icons'
import { contactForm as f, FORMSPREE_ENDPOINT } from '@/site/content/contact'
import { site } from '@/site/content/site'

type Status = 'idle' | 'sending' | 'error' | 'sent'
type Field = 'name' | 'email' | 'message'
const FIELDS: Field[] = ['name', 'email', 'message']

const EMAIL_OK = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** The contact form. Posts to the site's existing Formspree endpoint, with the same field names. */
export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({})
  const [sendFailed, setSendFailed] = useState(false)
  const failRef = useRef<HTMLParagraphElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const doneRef = useRef<HTMLHeadingElement>(null)
  const refocus = useRef<'done' | 'form' | null>(null)

  useEffect(() => {
    if (refocus.current === 'done') doneRef.current?.focus()
    if (refocus.current === 'form') formRef.current?.querySelector('input')?.focus()
    refocus.current = null
  }, [status])

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const values = Object.fromEntries(FIELDS.map((k) => [k, String(data.get(k) ?? '').trim()])) as Record<Field, string>
    const next: Partial<Record<Field, string>> = {}
    if (!values.name) next.name = f.errors.name
    if (!values.email) next.email = f.errors.email
    else if (!EMAIL_OK.test(values.email)) next.email = f.errors.emailBad
    if (!values.message) next.message = f.errors.message
    setErrors(next)
    setSendFailed(false)
    const first = FIELDS.find((k) => next[k])
    if (first) {
      setStatus('error')
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }
    setStatus('sending')
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
      })
      if (!res.ok) throw new Error(String(res.status))
      refocus.current = 'done'
      setStatus('sent')
    } catch {
      setStatus('error')
      setSendFailed(true)
      requestAnimationFrame(() => failRef.current?.focus())
    }
  }

  if (status === 'sent') {
    return (
      <div className="ct-done" role="status">
        <CheckCircle size={30} weight="fill" aria-hidden />
        <h3 ref={doneRef} tabIndex={-1}>
          {f.sentTitle}
        </h3>
        <p>{f.sentBody}</p>
        <div className="ct-done__actions">
          <button
            type="button"
            className="pg-btn"
            onClick={() => {
              refocus.current = 'form'
              setStatus('idle')
            }}
          >
            {f.again}
          </button>
        </div>
      </div>
    )
  }

  // One message per field; a field's error clears as soon as the visitor edits it.
  const field = (name: Field) => ({
    name,
    'aria-invalid': errors[name] ? (true as const) : undefined,
    'aria-describedby': errors[name] ? `ct-err-${name}` : undefined,
    onInput: () => errors[name] && setErrors((e) => ({ ...e, [name]: undefined })),
  })
  const err = (name: Field) =>
    errors[name] ? (
      <span id={`ct-err-${name}`} className="ct-field-err">
        <WarningCircle size={14} weight="fill" aria-hidden />
        {errors[name]}
      </span>
    ) : null
  const busy = status === 'sending'

  return (
    <form ref={formRef} className="ct-form" noValidate onSubmit={onSubmit}>
      <label className="ct-field">
        <span>{f.name}</span>
        <input type="text" {...field('name')} autoComplete="name" maxLength={120} placeholder={f.phName} />
        {err('name')}
      </label>
      <label className="ct-field">
        <span>{f.email}</span>
        <input type="email" {...field('email')} autoComplete="email" maxLength={254} placeholder={f.phEmail} />
        {err('email')}
      </label>
      <label className="ct-field">
        <span>{f.message}</span>
        <textarea {...field('message')} maxLength={2000} placeholder={f.phMessage} />
        {err('message')}
      </label>
      <div className="ct-actions">
        <button type="submit" className="ct-send" disabled={busy}>
          <PaperPlaneTilt size={16} weight="fill" aria-hidden />
          {busy ? f.sending : f.send}
        </button>
        {sendFailed ? (
          <p ref={failRef} tabIndex={-1} className="ct-fail" role="alert">
            <WarningCircle size={16} weight="fill" aria-hidden />
            <span>
              {f.failed} <a href={`mailto:${site.email}`}>{f.failedLink}</a>
            </span>
          </p>
        ) : (
          <span className="ct-hint">{f.hint}</span>
        )}
      </div>
    </form>
  )
}
