'use client';

import { useMemo, useState } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';
import { AnimatePresence, m } from 'framer-motion';
import { Check, CheckCircle2, Loader2, Send } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { submitContact } from '@/lib/forms';
import { cn } from '@/lib/utils';

interface FieldCopy {
    label: string;
    placeholder: string;
}

/** Labels, placeholders and messages of the form (the Contact page's `contactForm` section). */
export interface ContactFormCopy {
    fields: { fullName: FieldCopy; email: FieldCopy; phone: FieldCopy; subject: FieldCopy; note: FieldCopy };
    terms: string;
    submit: string;
    messages: { required: string; email: string; phone: string; terms: string; success: string };
}

const buildSchema = ({ messages }: ContactFormCopy) =>
    z.object({
        fullName: z.string().trim().min(1, messages.required),
        email: z.string().trim().min(1, messages.required).pipe(z.email(messages.email)),
        phone: z
            .string()
            .trim()
            .min(1, messages.required)
            .regex(/^\+?[0-9\s()-]{7,20}$/, messages.phone),
        subject: z.string().trim().min(1, messages.required),
        note: z.string().trim(),
        hpTrap: z.string().optional(),
        terms: z.boolean().refine((value) => value, messages.terms)
    });

type ContactValues = z.infer<ReturnType<typeof buildSchema>>;
type TextFieldName = Exclude<keyof ContactValues, 'terms' | 'note' | 'hpTrap'>;

const TEXT_FIELDS: ReadonlyArray<{ name: TextFieldName; type: 'text' | 'email' | 'tel'; autoComplete: string }> = [
    { name: 'fullName', type: 'text', autoComplete: 'name' },
    { name: 'email', type: 'email', autoComplete: 'email' },
    { name: 'phone', type: 'tel', autoComplete: 'tel' },
    { name: 'subject', type: 'text', autoComplete: 'off' }
];

const labelClasses = 'block pb-2 text-sm font-medium text-ink';
const controlClasses =
    'block w-full rounded-[5px] border border-line bg-surface-soft/60 px-4 text-[15px] text-ink transition-[border-color,box-shadow,background-color] duration-200 ease-card placeholder:text-ink-muted/60 hover:border-ink-muted/40 focus:border-navy focus:bg-surface focus:shadow-[0_0_0_4px_rgba(32,50,106,0.1)] focus:outline-none aria-invalid:border-coral aria-invalid:focus:shadow-[0_0_0_4px_rgba(255,101,117,0.15)]';
const errorClasses = 'mt-1.5 text-[13px] text-coral';

/** Animated inline field error. */
function FieldError({ id, message }: { id: string; message?: string }) {
    return (
        <AnimatePresence initial={false}>
            {message ? (
                <m.p
                    key='error'
                    id={id}
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2 }}
                    className={errorClasses}>
                    {message}
                </m.p>
            ) : null}
        </AnimatePresence>
    );
}

/**
 * Contact form. A valid submit is POSTed to the backend (`POST /contact`); field
 * errors, rate limiting (429) and network failures are reported under the form. Without `NEXT_PUBLIC_API_URL` the
 * message is handed to the visitor's email client instead.
 */
export function ContactForm({ copy }: { copy: ContactFormCopy }) {
    const { fields } = copy;
    const schema = useMemo(() => buildSchema(copy), [copy]);
    const [sent, setSent] = useState<string | null>(null);
    const [failure, setFailure] = useState<string | null>(null);
    const {
        register,
        handleSubmit,
        reset,
        setError,
        formState: { errors, isSubmitting }
    } = useForm<ContactValues>({
        resolver: zodResolver(schema),
        defaultValues: { fullName: '', email: '', phone: '', subject: '', note: '', hpTrap: '', terms: false }
    });

    const onSubmit = async (values: ContactValues) => {
        setSent(null);
        setFailure(null);
        const result = await submitContact({ ...values, website: values.hpTrap });
        if (result.ok) {
            setSent(result.message);
            reset();
            return;
        }
        for (const [name, message] of Object.entries(result.fieldErrors)) {
            if (name === 'fullName' || name === 'email' || name === 'phone' || name === 'subject') {
                setError(name, { message });
            }
        }
        setFailure(result.message);
    };

    return (
        <form noValidate onSubmit={handleSubmit(onSubmit)} className='relative grid grid-cols-1 gap-5 sm:grid-cols-2'>
            {/* Honeypot: hidden from people, filled by bots. */}
            <div className='absolute -left-[9999px] h-px w-px overflow-hidden' aria-hidden='true'>
                <label htmlFor='contact-hp-trap'>Leave this field empty</label>
                <input id='contact-hp-trap' type='text' tabIndex={-1} autoComplete='off' {...register('hpTrap')} />
            </div>
            {TEXT_FIELDS.map(({ name, type, autoComplete }) => {
                const field = fields[name];
                const id = `contact-${name}`;
                const error = errors[name]?.message;
                return (
                    <div key={name}>
                        <label htmlFor={id} className={labelClasses}>
                            {field.label}
                            <span className='pl-0.5 text-coral' aria-hidden='true'>
                                *
                            </span>
                        </label>
                        <input
                            id={id}
                            type={type}
                            autoComplete={autoComplete}
                            placeholder={field.placeholder}
                            aria-invalid={error ? true : undefined}
                            aria-describedby={error ? `${id}-error` : undefined}
                            aria-required='true'
                            className={cn(controlClasses, 'h-12')}
                            {...register(name)}
                        />
                        <FieldError id={`${id}-error`} message={error} />
                    </div>
                );
            })}

            <div className='sm:col-span-2'>
                <label htmlFor='contact-note' className={labelClasses}>
                    {fields.note.label}
                </label>
                <textarea
                    id='contact-note'
                    rows={5}
                    placeholder={fields.note.placeholder}
                    className={cn(controlClasses, 'min-h-[132px] resize-y py-3')}
                    {...register('note')}
                />
            </div>

            <div className='sm:col-span-2'>
                <label htmlFor='contact-terms' className='group inline-flex cursor-pointer items-center gap-3'>
                    <span className='relative flex size-5 shrink-0'>
                        <input
                            id='contact-terms'
                            type='checkbox'
                            aria-invalid={errors.terms ? true : undefined}
                            aria-describedby={errors.terms ? 'contact-terms-error' : undefined}
                            className='peer size-5 cursor-pointer appearance-none rounded-[4px] border border-ink-muted/50 bg-surface transition-colors duration-200 checked:border-navy checked:bg-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy aria-invalid:border-coral'
                            {...register('terms')}
                        />
                        <Check
                            aria-hidden='true'
                            strokeWidth={3}
                            className='pointer-events-none absolute inset-0 m-auto size-3.5 scale-50 text-white opacity-0 transition-all duration-200 peer-checked:scale-100 peer-checked:opacity-100'
                        />
                    </span>
                    <span className='text-sm text-ink'>{copy.terms}</span>
                </label>
                <FieldError id='contact-terms-error' message={errors.terms?.message} />
            </div>

            <div className='flex flex-col gap-4 sm:col-span-2'>
                <button
                    type='submit'
                    disabled={isSubmitting}
                    className='btn-premium inline-flex h-12 w-full items-center justify-center gap-2 rounded-[5px] bg-coral px-7 text-[15px] font-medium text-white disabled:cursor-wait disabled:opacity-80 sm:w-auto sm:self-start'>
                    {isSubmitting ? (
                        <Loader2 className='size-[18px] animate-spin' aria-hidden='true' />
                    ) : (
                        <Send className='size-[18px]' strokeWidth={2.2} aria-hidden='true' />
                    )}
                    {copy.submit}
                </button>
                <div role='status' aria-live='polite'>
                    <AnimatePresence>
                        {sent ? (
                            <m.p
                                key='sent'
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.35, ease: [0.2, 0, 0, 1] }}
                                className='flex items-start gap-3 rounded-[5px] border border-success/20 bg-success-soft p-4 text-sm text-success'>
                                <CheckCircle2 className='mt-px size-5 shrink-0' aria-hidden='true' />
                                {sent}
                            </m.p>
                        ) : null}
                    </AnimatePresence>
                </div>
                <p
                    role='alert'
                    className={cn(
                        'rounded-[5px] border border-coral/25 bg-coral-soft p-4 text-sm text-crimson',
                        failure ? '' : 'sr-only'
                    )}>
                    {failure}
                </p>
            </div>
        </form>
    );
}
