import { useId, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { submitJson } from '@/lib/submit'

const schema = z.object({ email: z.email('Enter a valid email address') })
type FormValues = z.infer<typeof schema>

interface NewsletterFormProps {
  variant?: 'newsletter' | 'notify' // notify = pre-launch "Notify me when we open"
  className?: string
}

export function NewsletterForm({ variant = 'newsletter', className }: NewsletterFormProps) {
  const inputId = useId()
  const errorId = useId()
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues: { email: '' } })

  const onSubmit = async ({ email }: FormValues) => {
    setStatus('sending')
    try {
      await submitJson({ kind: variant, email })
      setStatus('done')
      reset()
    } catch {
      setStatus('error')
    }
  }

  const label =
    variant === 'notify' ? 'Notify me when we open' : 'Letters from the table, once a month.'

  if (status === 'done') {
    return (
      <p role="status" className={className}>
        {variant === 'notify'
          ? "Thank you. We'll write when the doors open."
          : 'Thank you. See you at the table.'}
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className={className}>
      <Label htmlFor={inputId}>{label}</Label>
      <div className="mt-3 flex flex-col gap-3 sm:flex-row">
        <Input
          id={inputId}
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          aria-invalid={errors.email ? 'true' : undefined}
          aria-describedby={errorId}
          {...register('email')}
        />
        <Button type="submit" disabled={status === 'sending'} className="sm:w-auto">
          {status === 'sending' ? 'Sending…' : variant === 'notify' ? 'Notify me' : 'Subscribe'}
        </Button>
      </div>
      <p id={errorId} aria-live="polite" className="mt-2 min-h-5 text-sm text-maroon">
        {errors.email?.message ??
          (status === 'error'
            ? 'We could not save that just now. Please try again, or WhatsApp us.'
            : '')}
      </p>
    </form>
  )
}
