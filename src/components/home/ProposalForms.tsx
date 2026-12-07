import { useId, useRef, useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { emitAnalytics } from '../../lib/analytics';
import { finalCta, hero, proposalServices } from './homeContent';

type SubmitState = 'idle' | 'sending' | 'success' | 'error';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const websitePattern = /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}(\/\S*)?$/i;
const fallbackError = 'Your request could not be sent right now. Please try again.';

/** Posts a proposal request to the existing contact endpoint and tracks the submit state. */
function useProposalSubmit(variant: 'hero' | 'full') {
  const [state, setState] = useState<SubmitState>('idle');
  const [serverError, setServerError] = useState('');
  const send = async (fields: Record<string, FormDataEntryValue | null>) => {
    if (state === 'sending') return;
    setState('sending');
    setServerError('');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ formType: 'proposal', variant, sourcePath: location.pathname, ...fields }),
      });
      if (!response.ok) {
        const payload = await response.json().catch(() => null) as { message?: string } | null;
        throw new Error(payload?.message || fallbackError);
      }
      emitAnalytics('form_submit', '/');
      setState('success');
    } catch (error) {
      setServerError(error instanceof Error && error.message && error.name !== 'TypeError' ? error.message : fallbackError);
      setState('error');
    }
  };
  return { state, serverError, send };
}

/** Hidden from people and assistive technology; bots that fill it are dropped by the endpoint. */
function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>Leave this field empty<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
    </div>
  );
}

function Success({ children, dark = true }: { children: string; dark?: boolean }) {
  return (
    <p role="status" tabIndex={-1} className={`flex items-start gap-3 rounded-lg border p-4 text-left text-base ${dark ? 'border-white/25 bg-white/10 text-white' : 'border-[#b6dfc4] bg-[#eefaf2] text-ink'}`}>
      <CheckCircle2 size={22} className="mt-0.5 shrink-0 text-[#6ee7a8]" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

/** Hero form: one field that takes a website or an email. */
export function HeroProposalForm() {
  const { state, serverError, send } = useProposalSubmit('hero');
  const [error, setError] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const id = useId();

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const contact = String(data.get('contact') || '').trim();
    if (!emailPattern.test(contact) && !websitePattern.test(contact)) {
      setError('Enter a website such as example.com, or an email address.');
      input.current?.focus();
      return;
    }
    setError('');
    void send({ contact, website: data.get('website') });
  };

  if (state === 'success') return <div className="mx-auto mt-9 max-w-xl"><Success>Thank you. We have received your request.</Success></div>;

  const message = error || (state === 'error' ? serverError : '');
  return (
    <form onSubmit={submit} noValidate aria-label="Free proposal request" className="relative mx-auto mt-9 w-full max-w-xl">
      <Honeypot />
      <div className="flex flex-col gap-2 rounded-xl bg-white p-1.5 sm:flex-row sm:items-center">
        <label htmlFor={`${id}-contact`} className="sr-only">Your website or email</label>
        <input
          ref={input}
          id={`${id}-contact`}
          name="contact"
          type="text"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          placeholder={hero.fieldPlaceholder}
          aria-invalid={error ? true : undefined}
          aria-describedby={message ? `${id}-error` : undefined}
          className="min-h-12 w-full min-w-0 flex-1 rounded-lg bg-white px-4 text-base text-ink placeholder:text-[#5b6b79]"
        />
        <button type="submit" disabled={state === 'sending'} className="home-btn shrink-0">
          {state === 'sending' ? 'Sending…' : hero.button}
        </button>
      </div>
      {/* Space is reserved so an error message never shifts the page. */}
      <p id={`${id}-error`} role="alert" className="mt-2 min-h-6 text-sm font-medium text-[#ffc9c9]">{message}</p>
    </form>
  );
}

type FieldErrors = Partial<Record<'name' | 'email' | 'service', string>>;

/** Closing form: name, email, service and budget range. */
export function FullProposalForm() {
  const { state, serverError, send } = useProposalSubmit('full');
  const [errors, setErrors] = useState<FieldErrors>({});
  const id = useId();

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const service = String(data.get('service') || '');
    const next: FieldErrors = {};
    if (name.length < 2) next.name = 'Enter your name.';
    if (!emailPattern.test(email)) next.email = 'Enter a valid email address, such as name@company.com.';
    if (!service) next.service = 'Choose a service.';
    setErrors(next);
    const firstInvalid = (['name', 'email', 'service'] as const).find((field) => next[field]);
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    void send({ name, email, service, budget: data.get('budget'), website: data.get('website') });
  };

  if (state === 'success') return <Success>Thank you. We have received your request and will reply by email.</Success>;

  const fieldProps = (field: keyof FieldErrors) => ({
    id: `${id}-${field}`,
    name: field,
    required: true,
    'aria-invalid': errors[field] ? true : undefined,
    'aria-describedby': errors[field] ? `${id}-${field}-error` : undefined,
    className: 'home-field',
  });
  const fieldError = (field: keyof FieldErrors) => errors[field] && (
    <p id={`${id}-${field}-error`} className="mt-1.5 text-sm font-medium text-[#ffc9c9]">{errors[field]}</p>
  );
  const label = 'mb-1.5 block text-sm font-semibold text-white';

  return (
    <form onSubmit={submit} noValidate aria-label="Free proposal request" className="relative">
      <Honeypot />
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className={label}>{finalCta.fields.name}</label>
          <input type="text" autoComplete="name" {...fieldProps('name')} />
          {fieldError('name')}
        </div>
        <div>
          <label htmlFor={`${id}-email`} className={label}>{finalCta.fields.email}</label>
          <input type="email" autoComplete="email" autoCapitalize="none" spellCheck={false} {...fieldProps('email')} />
          {fieldError('email')}
        </div>
        <div>
          <label htmlFor={`${id}-service`} className={label}>{finalCta.fields.service}</label>
          <select defaultValue="" {...fieldProps('service')}>
            <option value="" disabled>Select a service</option>
            {proposalServices.map((service) => <option key={service} value={service}>{service}</option>)}
          </select>
          {fieldError('service')}
        </div>
        <div>
          <label htmlFor={`${id}-budget`} className={label}>{finalCta.fields.budget}</label>
          <select id={`${id}-budget`} name="budget" defaultValue="" className="home-field">
            <option value="">Select a budget range</option>
            {finalCta.budgetRanges.map((range) => <option key={range} value={range}>{range}</option>)}
          </select>
        </div>
      </div>
      <button type="submit" disabled={state === 'sending'} className="home-btn mt-6 w-full">
        {state === 'sending' ? 'Sending…' : finalCta.button}
      </button>
      <p className="mt-3 text-center text-sm text-[#c3d2e0]">{finalCta.note}</p>
      <p role="alert" className="mt-2 min-h-6 text-center text-sm font-medium text-[#ffc9c9]">{state === 'error' ? serverError : ''}</p>
    </form>
  );
}
