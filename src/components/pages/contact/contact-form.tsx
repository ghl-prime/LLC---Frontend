'use client';

import { useMemo, useState } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';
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

/** Live Elementor form styling: Poppins 14 labels/inputs, white fields with a grey hairline and 4px radius. */
const labelClasses = 'block pb-2.5 type-pill leading-5 font-normal text-ink';
const controlClasses =
    'block w-full border border-ink-muted bg-surface type-pill font-normal text-ink shadow-card placeholder:text-ink-muted/55 focus:outline-2 focus:outline-offset-0 focus:outline-navy aria-invalid:border-coral';
const errorClasses = 'mt-1 type-small text-coral';

/**
 * Contact form matching the live Elementor form. A valid submit is POSTed to the backend (`POST /contact`); field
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
        <form noValidate onSubmit={handleSubmit(onSubmit)} className='relative flex flex-col gap-[22px] px-0.5'>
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
                            <span className='pl-[3px] text-coral' aria-hidden='true'>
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
                            className={cn(controlClasses, 'h-10 rounded-sm px-4 py-3')}
                            {...register(name)}
                        />
                        {error ? (
                            <p id={`${id}-error`} className={errorClasses}>
                                {error}
                            </p>
                        ) : null}
                    </div>
                );
            })}

            <div>
                <label htmlFor='contact-note' className={labelClasses}>
                    {fields.note.label}
                </label>
                <textarea
                    id='contact-note'
                    rows={4}
                    placeholder={fields.note.placeholder}
                    className={cn(controlClasses, 'h-[90px] rounded-[3px] px-3.5 py-[5px]')}
                    {...register('note')}
                />
            </div>

            <div className='-mt-px'>
                <div className='flex min-h-[26px] items-center gap-1'>
                    <input
                        id='contact-terms'
                        type='checkbox'
                        aria-invalid={errors.terms ? true : undefined}
                        aria-describedby={errors.terms ? 'contact-terms-error' : undefined}
                        className='size-[13px] shrink-0 cursor-pointer accent-navy'
                        {...register('terms')}
                    />
                    <label htmlFor='contact-terms' className='cursor-pointer type-pill leading-5 font-normal text-ink'>
                        {copy.terms}
                    </label>
                </div>
                {errors.terms?.message ? (
                    <p id='contact-terms-error' className={errorClasses}>
                        {errors.terms.message}
                    </p>
                ) : null}
            </div>

            <div>
                <button
                    type='submit'
                    disabled={isSubmitting}
                    className='inline-flex h-10 w-full items-center justify-center rounded-lg bg-coral px-6 type-button text-white shadow-card transition-colors duration-150 hover:bg-navy disabled:opacity-50 sm:w-[205px]'>
                    {copy.submit}
                </button>
                <p role='status' aria-live='polite' className={cn('type-small text-navy', sent ? 'mt-3' : 'sr-only')}>
                    {sent}
                </p>
                <p role='alert' className={cn(errorClasses, failure ? 'mt-3' : 'sr-only')}>
                    {failure}
                </p>
            </div>
        </form>
    );
}
