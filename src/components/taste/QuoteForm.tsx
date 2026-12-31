'use client'

import { useId, useRef, useState } from 'react'
import Link from 'next/link'
import { CircleAlert, CircleCheck } from 'lucide-react'
import type { Lang } from '@/lib/content'
import type { ServiceOption } from '@/lib/services'
import { getWhatsAppUrl } from '@/lib/utils'
import { useSite } from './SiteContext'

/** In the order they are shown: the focus goes to the first wrong one. */
const fieldNames = ['serviceType', 'propertyType', 'neighborhood', 'name', 'phone'] as const
type Field = (typeof fieldNames)[number]
type Values = Record<Field | 'message' | 'companyWebsite', string>
type Status = 'idle' | 'sending' | 'sent' | 'failed'

function isValid(field: Field, value: string): boolean {
  const text = value.trim()
  if (field === 'phone') return /^[+0-9\s()-]{9,24}$/.test(text) && text.replace(/\D/g, '').length >= 9
  if (field === 'name' || field === 'neighborhood') return text.length >= 2
  return text !== ''
}

export function QuoteForm({ locale, services, defaultService, defaultProperty, defaultMessage = '' }: { locale: Lang; services: ServiceOption[]; defaultService?: string; defaultProperty?: string; defaultMessage?: string }) {
  const { whatsapp, cta, greeting, groups, form: t, types } = useSite()
  const id = useId()
  const formRef = useRef<HTMLFormElement>(null)
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<Partial<Record<Field, boolean>>>({})
  const [values, setValues] = useState<Values>({
    name: '',
    phone: '',
    neighborhood: '',
    serviceType: services.some((service) => service.slug === defaultService) ? defaultService! : '',
    propertyType: defaultProperty && defaultProperty in types ? defaultProperty : '',
    message: defaultMessage,
    companyWebsite: '',
  })

  const update = (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target
    setValues((previous) => ({ ...previous, [name]: value }))
    // An error goes away as soon as the field is right; new ones only appear on leaving it.
    if (errors[name as Field] && isValid(name as Field, value)) setErrors((previous) => ({ ...previous, [name]: false }))
  }

  const check = (event: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    const field = event.target.name as Field
    if (event.target.value !== '') setErrors((previous) => ({ ...previous, [field]: !isValid(field, event.target.value) }))
  }

  const showErrors = (wrong: Field[]) => {
    setErrors(Object.fromEntries(wrong.map((field) => [field, true])))
    formRef.current?.querySelector<HTMLElement>(`[name="${wrong[0]}"]`)?.focus()
  }

  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    if (status === 'sending') return
    const wrong = fieldNames.filter((field) => !isValid(field, values[field]))
    if (wrong.length) {
      setStatus('idle')
      return showErrors(wrong)
    }

    setStatus('sending')
    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
        signal: AbortSignal.timeout(20000),
      })
      if (response.ok) return setStatus('sent')
      const body = (await response.json().catch(() => null)) as { fields?: Record<string, unknown> } | null
      const rejected = fieldNames.filter((field) => body?.fields?.[field])
      if (rejected.length) {
        setStatus('idle')
        return showErrors(rejected)
      }
      setStatus('failed')
    } catch {
      setStatus('failed')
    }
  }

  const serviceName = services.find((service) => service.slug === values.serviceType)?.title[locale] ?? t.otherService
  const whatsappText = [
    greeting,
    `${t.name}: ${values.name}`,
    `${t.phone}: ${values.phone}`,
    `${t.neighborhood}: ${values.neighborhood}`,
    `${t.serviceType}: ${serviceName}`,
    `${t.propertyType}: ${types[values.propertyType] ?? ''}`,
    values.message && `${t.message}: ${values.message}`,
  ].filter(Boolean).join('\n')

  if (status === 'sent') {
    return (
      <div className="done">
        <CircleCheck size={40} aria-hidden="true" />
        <h3 tabIndex={-1} ref={(heading) => heading?.focus()}>{t.sentTitle}</h3>
        <p>{t.sent}</p>
        <a className="link" href={getWhatsAppUrl(whatsappText, whatsapp)} target="_blank" rel="noopener noreferrer">{t.alsoWhatsapp}</a>
        <button
          type="button"
          className="btn btn--line"
          onClick={() => {
            setValues((previous) => ({ ...previous, serviceType: '', message: '' }))
            setStatus('idle')
          }}
        >
          {t.again}
        </button>
      </div>
    )
  }

  const control = (field: Field, hint?: string) => ({
    id: `${id}-${field}`,
    name: field,
    value: values[field],
    onChange: update,
    onBlur: check,
    required: true,
    'aria-invalid': errors[field] ? (true as const) : undefined,
    'aria-describedby': [hint && `${id}-${field}-hint`, errors[field] && `${id}-${field}-error`].filter(Boolean).join(' ') || undefined,
  })
  const hintFor = (field: Field, text: string) => <p className="field__hint" id={`${id}-${field}-hint`}>{text}</p>
  const errorFor = (field: Field) =>
    errors[field] ? (
      <p className="field__error" id={`${id}-${field}-error`}><CircleAlert size={18} aria-hidden="true" />{t[`error-${field}`]}</p>
    ) : null

  return (
    <form ref={formRef} className="form" action="/api/quote" method="post" encType="multipart/form-data" onSubmit={submit} noValidate>
      <div className="form__trap" aria-hidden="true">
        <label htmlFor={`${id}-website`}>Website</label>
        <input id={`${id}-website`} name="companyWebsite" type="text" tabIndex={-1} autoComplete="off" value={values.companyWebsite} onChange={update} />
      </div>

      <div className="field">
        <label htmlFor={`${id}-serviceType`}>{t.serviceType}</label>
        <select {...control('serviceType')}>
          <option value="" disabled>{t.servicePick}</option>
          {groups.map((group) => (
            <optgroup key={group.id} label={group.label}>
              {services.filter((service) => service.category === group.id).map((service) => <option key={service.slug} value={service.slug}>{service.title[locale]}</option>)}
            </optgroup>
          ))}
          <option value="other">{t.otherService}</option>
        </select>
        {errorFor('serviceType')}
      </div>

      <div className="field">
        <label htmlFor={`${id}-propertyType`}>{t.propertyType}</label>
        <select {...control('propertyType')}>
          <option value="" disabled>{t.propertyPick}</option>
          {Object.entries(types).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
        {errorFor('propertyType')}
      </div>

      <div className="field">
        <label htmlFor={`${id}-neighborhood`}>{t.neighborhood}</label>
        {hintFor('neighborhood', t.neighborhoodHint)}
        <input {...control('neighborhood', t.neighborhoodHint)} type="text" autoComplete="address-level3" maxLength={120} />
        {errorFor('neighborhood')}
      </div>

      <div className="field">
        <label htmlFor={`${id}-message`}>{t.message} <span>{t.optional}</span></label>
        <p className="field__hint" id={`${id}-message-hint`}>{t.messageHint}</p>
        <textarea id={`${id}-message`} name="message" rows={4} maxLength={2000} value={values.message} onChange={update} aria-describedby={`${id}-message-hint`} />
      </div>

      <div className="field">
        <label htmlFor={`${id}-name`}>{t.name}</label>
        <input {...control('name')} type="text" autoComplete="name" maxLength={120} />
        {errorFor('name')}
      </div>

      <div className="field">
        <label htmlFor={`${id}-phone`}>{t.phone}</label>
        {hintFor('phone', t.phoneHint)}
        <input {...control('phone', t.phoneHint)} type="tel" inputMode="tel" spellCheck={false} autoComplete="tel" maxLength={24} />
        {errorFor('phone')}
      </div>

      <div role="alert">
        {status === 'failed' && (
          <div className="alert">
            <p>{t.failed}</p>
            <a className="link" href={getWhatsAppUrl(whatsappText, whatsapp)} target="_blank" rel="noopener noreferrer">{t.whatsapp}</a>
          </div>
        )}
      </div>

      <button className="btn btn--primary" type="submit" aria-disabled={status === 'sending'}>{status === 'sending' ? t.sending : cta}</button>
      <p className="small">{t.privacy} <Link href={`/${locale}/privacidade`}>{t.privacyLink}</Link>.</p>
      <p className="sr" role="status">{status === 'sending' ? t.sending : ''}</p>
    </form>
  )
}
