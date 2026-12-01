'use client';

import { useState } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { contactForm } from '@/content/contact';
import { siteConfig } from '@/lib/site-config';
import { cn } from '@/lib/utils';

const { fields, messages } = contactForm;

const contactSchema = z.object({
    fullName: z.string().trim().min(1, messages.required),
    email: z.string().trim().min(1, messages.required).pipe(z.email(messages.email)),
    phone: z
        .string()
        .trim()
        .min(1, messages.required)
        .regex(/^\+?[0-9\s()-]{7,20}$/, messages.phone),
    subject: z.string().trim().min(1, messages.required),
    note: z.string().trim(),
    terms: z.boolean().refine((value) => value, messages.terms)
});

type ContactValues = z.infer<typeof contactSchema>;
type TextFieldName = Exclude<keyof ContactValues, 'terms' | 'note'>;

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

function buildMailto(values: ContactValues): string {
    const body = [
        `${fields.fullName.label}: ${values.fullName}`,
        `${fields.email.label}: ${values.email}`,
        `${fields.phone.label}: ${values.phone}`,
        '',
        values.note
    ].join('\n');
    return `mailto:${siteConfig.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`;
}

/**
 * Contact form matching the live Elementor form. No backend exists yet, so on a valid submit the message is handed
 * to the visitor's email client (pre-filled `mailto:`). Swap `onSubmit` for a server action / API route when an
 * email provider is chosen.
 */
export function ContactForm() {
    const [sent, setSent] = useState(false);
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm<ContactValues>({
        resolver: zodResolver(contactSchema),
        defaultValues: { fullName: '', email: '', phone: '', subject: '', note: '', terms: false }
    });

    const onSubmit = (values: ContactValues) => {
        window.location.assign(buildMailto(values));
        setSent(true);
    };

    return (
        <form noValidate onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-[22px] px-0.5'>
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
                        {contactForm.terms}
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
                    {contactForm.submit}
                </button>
                <p role='status' aria-live='polite' className={cn('type-small text-navy', sent ? 'mt-3' : 'sr-only')}>
                    {sent ? messages.success : null}
                </p>
            </div>
        </form>
    );
}
