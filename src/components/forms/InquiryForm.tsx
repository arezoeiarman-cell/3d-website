import { useId, useState } from 'react';
import { Check, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { FieldShell, TextArea, TextInput } from '@/components/ui/Field';

interface InquiryFormProps {
  intent?: 'contact' | 'viewing' | 'general';
  propertyName?: string;
  onDone?: () => void;
  compact?: boolean;
}

type Errors = Partial<Record<'name' | 'email' | 'message', string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function InquiryForm({
  intent = 'general',
  propertyName,
  onDone,
  compact = false,
}: InquiryFormProps) {
  const uid = useId();
  const [values, setValues] = useState({ name: '', email: '', phone: '', message: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const set = (key: keyof typeof values) => (value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next: Errors = {};
    if (values.name.trim().length < 2) next.name = 'Please enter your name.';
    if (!EMAIL.test(values.email.trim())) next.email = 'Please enter a valid email address.';
    if (values.message.trim().length < 10)
      next.message = 'Please tell us a little more (at least 10 characters).';

    setErrors(next);
    if (Object.keys(next).length > 0) {
      const firstKey = Object.keys(next)[0];
      document.getElementById(`${uid}-${firstKey}`)?.focus();
      return;
    }

    setStatus('sending');
    window.setTimeout(() => {
      setStatus('sent');
      onDone?.();
    }, 700);
  };

  if (status === 'sent') {
    return (
      <div className="flex flex-col items-start gap-4" role="status" aria-live="polite">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-champagne/15 text-champagne-deep">
          <Check className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <p className="text-base font-semibold text-navy">
            {intent === 'viewing' ? 'Viewing request received' : 'Thank you — message received'}
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-navy/60">
            {intent === 'viewing' && propertyName
              ? `One of our advisors will confirm a time to view ${propertyName} within one business day.`
              : 'A member of the Horizon team will reply within one business day.'}
          </p>
        </div>
        <Button
          variant="quiet"
          size="sm"
          onClick={() => {
            setValues({ name: '', email: '', phone: '', message: '' });
            setStatus('idle');
          }}
        >
          Send another enquiry
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <div className={compact ? 'flex flex-col gap-4' : 'grid gap-4 sm:grid-cols-2'}>
        <FieldShell label="Full name" htmlFor={`${uid}-name`} error={errors.name}>
          <TextInput
            id={`${uid}-name`}
            name="name"
            autoComplete="name"
            placeholder="Alex Whitfield"
            value={values.name}
            error={errors.name}
            onChange={(event) => set('name')(event.target.value)}
          />
        </FieldShell>
        <FieldShell label="Email address" htmlFor={`${uid}-email`} error={errors.email}>
          <TextInput
            id={`${uid}-email`}
            name="email"
            type="email"
            autoComplete="email"
            placeholder="alex@example.com"
            value={values.email}
            error={errors.email}
            onChange={(event) => set('email')(event.target.value)}
          />
        </FieldShell>
      </div>

      <FieldShell label="Phone (optional)" htmlFor={`${uid}-phone`}>
        <TextInput
          id={`${uid}-phone`}
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="(555) 000-0000"
          value={values.phone}
          onChange={(event) => set('phone')(event.target.value)}
        />
      </FieldShell>

      <FieldShell
        label={intent === 'viewing' ? 'Preferred date and notes' : 'How can we help?'}
        htmlFor={`${uid}-message`}
        error={errors.message}
      >
        <TextArea
          id={`${uid}-message`}
          name="message"
          value={values.message}
          error={errors.message}
          placeholder={
            intent === 'viewing'
              ? 'Weekday afternoons suit us best — and we would like to see the terrace at sunset.'
              : 'Tell us what you are looking for, or ask a question about a property.'
          }
          onChange={(event) => set('message')(event.target.value)}
        />
      </FieldShell>

      <Button type="submit" size="lg" withArrow disabled={status === 'sending'} className="mt-1">
        {status === 'sending' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending
          </>
        ) : intent === 'viewing' ? (
          'Request viewing'
        ) : (
          'Send enquiry'
        )}
      </Button>
      <p className="text-[11.5px] leading-relaxed text-navy/40">
        By sending this enquiry you agree to be contacted about your property search.
      </p>
    </form>
  );
}
