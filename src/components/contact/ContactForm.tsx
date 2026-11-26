import { useId, useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  buildContactSchema,
  ENQUIRY_TYPES,
  istDate,
  PARTY_MAX,
  type ContactInput,
} from '@/lib/contactSchema'
import { privacyNotice } from '@/lib/data/content'
import { isPlaceholder } from '@/lib/placeholder'
import { site, telUrl, whatsappUrl } from '@/lib/data/site'
import { confirmed } from '@/lib/placeholder'
import { showReservations } from '@/lib/launch'
import { NotConfiguredError, submitJson } from '@/lib/submit'
import { HOURS } from '@/lib/hours'
import { formatClock } from '@/lib/time'

const selectClass =
  'mt-2 h-11 w-full rounded-full border border-ink/60 bg-surface px-5 text-base text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink aria-invalid:border-maroon'

export function ContactForm() {
  const ids = {
    name: useId(),
    email: useId(),
    phone: useId(),
    enquiryType: useId(),
    message: useId(),
    date: useId(),
    time: useId(),
    party: useId(),
  }
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error' | 'unconfigured'>(
    'idle',
  )

  // Reservations are offered only once the café is open
  const reservationsOn = showReservations(site.launchMode)
  const types = reservationsOn
    ? ENQUIRY_TYPES
    : ENQUIRY_TYPES.filter((t) => t.value !== 'reservation')

  // Built at mount so the "today or later" check uses the day the visitor opened the form
  const resolver = useMemo(() => zodResolver(buildContactSchema()), [])

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver,
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      enquiryType: 'general',
      message: '',
      reservationDate: '',
      reservationTime: '',
      partySize: '',
    },
  })

  const enquiryType = watch('enquiryType')
  const showReservationFields = reservationsOn && enquiryType === 'reservation'

  const onSubmit = async (values: ContactInput) => {
    setStatus('sending')
    try {
      const payload =
        values.enquiryType === 'reservation'
          ? values
          : { ...values, reservationDate: '', reservationTime: '', partySize: '' }
      await submitJson({ kind: 'contact', ...payload })
      setStatus('done')
      reset()
    } catch (err) {
      setStatus(err instanceof NotConfiguredError ? 'unconfigured' : 'error')
    }
  }

  if (status === 'done') {
    return (
      <div role="status" className="rounded-card bg-sage/30 p-8">
        <p className="font-display text-3xl">Thank you. We&rsquo;ll be in touch soon.</p>
        <p className="mt-3 text-ink-muted">For anything urgent, WhatsApp us directly.</p>
        <Button variant="link" className="mt-4 px-0" onClick={() => setStatus('idle')}>
          Send another enquiry
        </Button>
      </div>
    )
  }

  const err = (msg?: string) => (msg ? <span className="text-maroon">{msg}</span> : null)

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-6 sm:grid-cols-2">
      <div className="sm:col-span-1">
        <Label htmlFor={ids.name}>Name</Label>
        <Input
          id={ids.name}
          autoComplete="name"
          className="mt-2"
          aria-invalid={!!errors.name}
          {...register('name')}
        />
        <p aria-live="polite" className="mt-2 min-h-5 text-sm">
          {err(errors.name?.message)}
        </p>
      </div>
      <div className="sm:col-span-1">
        <Label htmlFor={ids.email}>Email</Label>
        <Input
          id={ids.email}
          type="email"
          autoComplete="email"
          className="mt-2"
          aria-invalid={!!errors.email}
          {...register('email')}
        />
        <p aria-live="polite" className="mt-2 min-h-5 text-sm">
          {err(errors.email?.message)}
        </p>
      </div>
      <div className="sm:col-span-1">
        <Label htmlFor={ids.phone}>Phone (optional)</Label>
        <Input
          id={ids.phone}
          type="tel"
          autoComplete="tel"
          className="mt-2"
          aria-invalid={!!errors.phone}
          {...register('phone')}
        />
        <p aria-live="polite" className="mt-2 min-h-5 text-sm">
          {err(errors.phone?.message)}
        </p>
      </div>
      <div className="sm:col-span-1">
        <Label htmlFor={ids.enquiryType}>Enquiry type</Label>
        <select
          id={ids.enquiryType}
          className={selectClass}
          aria-invalid={!!errors.enquiryType}
          {...register('enquiryType')}
        >
          {types.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
        <p aria-live="polite" className="mt-2 min-h-5 text-sm">
          {err(errors.enquiryType?.message)}
        </p>
      </div>

      {showReservationFields && (
        <fieldset className="grid gap-6 sm:col-span-2 sm:grid-cols-3">
          <legend className="mb-2 text-base text-ink">Reservation details</legend>
          <div>
            <Label htmlFor={ids.date}>Date</Label>
            <Input
              id={ids.date}
              type="date"
              min={istDate(new Date())}
              className="mt-2"
              aria-invalid={!!errors.reservationDate}
              {...register('reservationDate')}
            />
            <p aria-live="polite" className="mt-2 min-h-5 text-sm">
              {err(errors.reservationDate?.message)}
            </p>
          </div>
          <div>
            <Label htmlFor={ids.time}>Time</Label>
            <Input
              id={ids.time}
              type="time"
              step={900}
              min={HOURS.opens}
              max={HOURS.closes}
              className="mt-2"
              aria-invalid={!!errors.reservationTime}
              {...register('reservationTime')}
            />
            <p aria-live="polite" className="mt-2 min-h-5 text-sm">
              {err(errors.reservationTime?.message)}
            </p>
            <p className="mt-1 text-sm text-ink-muted">
              Open {formatClock(HOURS.opens)} to {formatClock(HOURS.closes)}
            </p>
          </div>
          <div>
            <Label htmlFor={ids.party}>Party size</Label>
            <select
              id={ids.party}
              className={selectClass}
              aria-invalid={!!errors.partySize}
              aria-describedby={`${ids.party}-note`}
              {...register('partySize')}
            >
              <option value="">Choose</option>
              {Array.from({ length: PARTY_MAX }, (_, i) => (
                <option key={i + 1} value={String(i + 1)}>
                  {i + 1}
                </option>
              ))}
            </select>
            <p aria-live="polite" className="mt-2 min-h-5 text-sm">
              {err(errors.partySize?.message)}
            </p>
            <p id={`${ids.party}-note`} className="mt-1 text-sm text-ink-muted">
              More than {PARTY_MAX}?{' '}
              <a className="underline underline-offset-4" href={telUrl()}>
                Call us
              </a>
              .
            </p>
          </div>
        </fieldset>
      )}

      <div className="sm:col-span-2">
        <Label htmlFor={ids.message}>Message</Label>
        <Textarea
          id={ids.message}
          className="mt-2"
          aria-invalid={!!errors.message}
          {...register('message')}
        />
        <p aria-live="polite" className="mt-2 min-h-5 text-sm">
          {err(errors.message?.message)}
        </p>
      </div>

      <div className="sm:col-span-2 flex flex-col gap-4">
        {!isPlaceholder(privacyNotice) && <p className="text-sm text-ink-muted">{privacyNotice}</p>}
        <Button
          type="submit"
          size="lg"
          disabled={isSubmitting || status === 'sending'}
          className="sm:w-fit"
        >
          {status === 'sending' ? 'Sending…' : 'Send enquiry'}
        </Button>
        {status === 'error' && (
          <p role="alert" className="text-sm text-maroon">
            We couldn&rsquo;t send that just now. Please try again, or WhatsApp us.
          </p>
        )}
        {status === 'unconfigured' && (
          <p role="status" className="rounded-card bg-rose/40 p-4 text-sm">
            The enquiry form is not connected yet. Please reach us directly:{' '}
            <a className="underline underline-offset-4" href={whatsappUrl()}>
              WhatsApp
            </a>
            {confirmed(site.phone.display) && (
              <>
                {' '}
                or{' '}
                <a className="underline underline-offset-4" href={telUrl()}>
                  call {site.phone.display}
                </a>
              </>
            )}
            .
          </p>
        )}
      </div>
    </form>
  )
}
