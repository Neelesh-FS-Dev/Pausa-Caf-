import { useId, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { ENQUIRY_TYPES, contactSchema, type ContactInput } from '@/lib/contactSchema'
import { site, telUrl, whatsappUrl } from '@/lib/data/site'
import { NotConfiguredError, submitJson } from '@/lib/submit'

export function ContactForm() {
  const ids = {
    name: useId(),
    email: useId(),
    phone: useId(),
    enquiryType: useId(),
    message: useId(),
  }
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error' | 'unconfigured'>('idle')

  // Reservations are hidden until the café is open
  const types =
    site.launchMode === 'pre-launch' ? ENQUIRY_TYPES.filter((t) => t.value !== 'reservation') : ENQUIRY_TYPES

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: '', email: '', phone: '', enquiryType: 'general', message: '' },
  })

  const onSubmit = async (values: ContactInput) => {
    setStatus('sending')
    try {
      await submitJson({ kind: 'contact', ...values })
      setStatus('done')
      reset()
    } catch (err) {
      setStatus(err instanceof NotConfiguredError ? 'unconfigured' : 'error')
    }
  }

  if (status === 'done') {
    return (
      <div role="status" className="rounded-[2rem] bg-surface p-8">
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
        <Input id={ids.name} autoComplete="name" className="mt-2" aria-invalid={!!errors.name} {...register('name')} />
        <p aria-live="polite" className="mt-2 min-h-5 text-sm">{err(errors.name?.message)}</p>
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
        <p aria-live="polite" className="mt-2 min-h-5 text-sm">{err(errors.email?.message)}</p>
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
        <p aria-live="polite" className="mt-2 min-h-5 text-sm">{err(errors.phone?.message)}</p>
      </div>
      <div className="sm:col-span-1">
        <Label htmlFor={ids.enquiryType}>Enquiry type</Label>
        <select
          id={ids.enquiryType}
          className="mt-2 h-11 w-full rounded-full border border-ink/30 bg-surface px-5 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          {...register('enquiryType')}
        >
          {types.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
        <p aria-live="polite" className="mt-2 min-h-5 text-sm">{err(errors.enquiryType?.message)}</p>
      </div>
      <div className="sm:col-span-2">
        <Label htmlFor={ids.message}>Message</Label>
        <Textarea id={ids.message} className="mt-2" aria-invalid={!!errors.message} {...register('message')} />
        <p aria-live="polite" className="mt-2 min-h-5 text-sm">{err(errors.message?.message)}</p>
      </div>

      <div className="sm:col-span-2 flex flex-col gap-4">
        <Button type="submit" size="lg" disabled={isSubmitting || status === 'sending'} className="sm:w-fit">
          {status === 'sending' ? 'Sending…' : 'Send enquiry'}
        </Button>
        {status === 'error' && (
          <p role="alert" className="text-sm text-maroon">
            We couldn&rsquo;t send that just now. Please try again, or WhatsApp us.
          </p>
        )}
        {status === 'unconfigured' && (
          <p role="status" className="rounded-2xl bg-rose/40 p-4 text-sm">
            The enquiry form is not connected yet. Please reach us directly:{' '}
            <a className="underline underline-offset-4" href={whatsappUrl()}>
              WhatsApp
            </a>{' '}
            or{' '}
            <a className="underline underline-offset-4" href={telUrl()}>
              call {site.phone.display}
            </a>
            .
          </p>
        )}
      </div>
    </form>
  )
}
