'use client';

import { type ReactNode, useMemo, useState } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';
import { ChevronDown, CircleCheck, Mail } from 'lucide-react';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { submitGenericForm } from '@/lib/forms';
import { cn } from '@/lib/utils';

interface FieldCopy {
    label: string;
    placeholder: string;
}

interface SelectCopy {
    label: string;
    options: ReadonlyArray<string>;
}

/** Labels, options and messages of the form (the page's `ifyApplicationForm` section). */
export interface ApplicationFormCopy {
    fullName: FieldCopy;
    mobile: FieldCopy;
    email: FieldCopy;
    progressTo: SelectCopy;
    qualification: SelectCopy;
    intake: SelectCopy;
    postcode: FieldCopy;
    consent: string;
    submit: string;
    submitting: string;
    selectPlaceholder: string;
    messages: { required: string; email: string; phone: string; consent: string; failed: string };
    success: { title: string; text: string };
}

/** Form key + name the backend stores the answers under (the page's `ifyApplicationFormMeta` section). */
export interface ApplicationFormMeta {
    formKey: string;
    formName: string;
}

function buildSchema(copy: ApplicationFormCopy) {
    const { messages } = copy;
    const oneOf = (options: ReadonlyArray<string>) =>
        z
            .string()
            .min(1, messages.required)
            .refine((value) => options.includes(value), messages.required);
    return z.object({
        fullName: z.string().trim().min(1, messages.required).max(120),
        mobile: z
            .string()
            .trim()
            .min(1, messages.required)
            .regex(/^\+?[0-9\s()-]{7,20}$/, messages.phone),
        email: z.string().trim().min(1, messages.required).pipe(z.email(messages.email)),
        progressTo: oneOf(copy.progressTo.options),
        qualification: oneOf(copy.qualification.options),
        intake: oneOf(copy.intake.options),
        postcode: z.string().trim().min(1, messages.required).max(20),
        hpTrap: z.string().optional(),
        consent: z.boolean().refine((value) => value, messages.consent)
    });
}

type ApplicationValues = z.infer<ReturnType<typeof buildSchema>>;
type SelectName = 'progressTo' | 'qualification' | 'intake';

const labelClasses = 'block pb-1.5 type-small font-medium leading-5 text-ink';
const controlClasses =
    'block h-10 w-full rounded-sm border border-ink-muted/50 bg-surface px-3 type-small text-ink placeholder:text-ink-muted/60 focus:outline-2 focus:outline-offset-0 focus:outline-navy aria-invalid:border-crimson';
const errorClasses = 'mt-1 type-small text-crimson';

interface FieldProps {
    id: string;
    label: string;
    error?: string;
    children: ReactNode;
}

function Field({ id, label, error, children }: FieldProps) {
    return (
        <div>
            <label htmlFor={id} className={labelClasses}>
                {label}
                <span className='text-crimson'> *</span>
            </label>
            {children}
            {error ? (
                <p id={`${id}-error`} className={errorClasses}>
                    {error}
                </p>
            ) : null}
        </div>
    );
}

/**
 * Application form for the NCUK International Foundation Year (live site: embedded GoHighLevel form). Same fields,
 * labels and options; submits to the backend's `POST /forms` endpoint (honeypot, 429 and field errors handled), or
 * opens the visitor's email app when `NEXT_PUBLIC_API_URL` is not configured.
 */
export function ApplicationForm({ copy, meta }: { copy: ApplicationFormCopy; meta: ApplicationFormMeta }) {
    const { messages } = copy;
    const schema = useMemo(() => buildSchema(copy), [copy]);
    const [status, setStatus] = useState<'idle' | 'done'>('idle');
    const [failure, setFailure] = useState<string | null>(null);
    const {
        register,
        control,
        handleSubmit,
        setError,
        formState: { errors, isSubmitting }
    } = useForm<ApplicationValues>({
        resolver: zodResolver(schema),
        defaultValues: {
            fullName: '',
            mobile: '',
            email: '',
            progressTo: '',
            qualification: '',
            intake: '',
            postcode: '',
            hpTrap: '',
            consent: false
        }
    });

    const onSubmit = async (values: ApplicationValues) => {
        setFailure(null);
        const mobile = `+${values.mobile.replace(/[^0-9]/g, '')}`;
        const result = await submitGenericForm({
            ...meta,
            website: values.hpTrap,
            fields: [
                { key: 'fullName', label: copy.fullName.label, value: values.fullName },
                { key: 'mobile', label: copy.mobile.label, value: mobile },
                { key: 'email', label: copy.email.label, value: values.email },
                { key: 'progressTo', label: copy.progressTo.label, value: values.progressTo },
                { key: 'qualification', label: copy.qualification.label, value: values.qualification },
                { key: 'intake', label: copy.intake.label, value: values.intake },
                { key: 'postcode', label: copy.postcode.label, value: values.postcode },
                { key: 'consent', label: copy.consent, value: 'Yes' }
            ]
        });
        if (result.ok) {
            setStatus('done');
            return;
        }
        for (const [name, message] of Object.entries(result.fieldErrors)) {
            if (name in values) setError(name as keyof ApplicationValues, { message });
        }
        // 429 and validation failures carry their own message; anything else shows the form's generic failure text.
        setFailure(result.status === 400 || result.status === 429 ? result.message : messages.failed);
    };

    const describedBy = (name: keyof ApplicationValues) => (errors[name] ? `ify-${name}-error` : undefined);

    const selects: ReadonlyArray<{ name: SelectName; label: string; options: ReadonlyArray<string> }> = [
        { name: 'progressTo', label: copy.progressTo.label, options: copy.progressTo.options },
        { name: 'qualification', label: copy.qualification.label, options: copy.qualification.options },
        { name: 'intake', label: copy.intake.label, options: copy.intake.options }
    ];

    if (status === 'done') {
        return (
            <div
                role='status'
                className='flex flex-col items-center gap-3 rounded-sm border border-line bg-surface p-10 text-center shadow-float'>
                <CircleCheck className='size-12 text-whatsapp' aria-hidden='true' />
                <h3 className='type-h3 text-navy-dark'>{copy.success.title}</h3>
                <p className='type-body text-ink-muted'>{copy.success.text}</p>
            </div>
        );
    }

    return (
        <form
            noValidate
            onSubmit={handleSubmit(onSubmit)}
            className='relative flex flex-col gap-5 rounded-sm border border-line bg-surface p-6 shadow-float sm:p-10'>
            {/* Honeypot: hidden from people, filled by bots. */}
            <div className='absolute -left-[9999px] h-px w-px overflow-hidden' aria-hidden='true'>
                <label htmlFor='ify-hp-trap'>Leave this field empty</label>
                <input id='ify-hp-trap' type='text' tabIndex={-1} autoComplete='off' {...register('hpTrap')} />
            </div>
            <Field id='ify-fullName' label={copy.fullName.label} error={errors.fullName?.message}>
                <input
                    id='ify-fullName'
                    type='text'
                    autoComplete='name'
                    placeholder={copy.fullName.placeholder}
                    aria-required='true'
                    aria-invalid={errors.fullName ? true : undefined}
                    aria-describedby={describedBy('fullName')}
                    className={controlClasses}
                    {...register('fullName')}
                />
            </Field>

            <Field id='ify-mobile' label={copy.mobile.label} error={errors.mobile?.message}>
                <div className='flex'>
                    <span
                        className='flex h-10 shrink-0 items-center rounded-l-sm border border-r-0 border-ink-muted/50 bg-surface-soft px-3 type-small text-ink-muted'
                        aria-hidden='true'>
                        +
                    </span>
                    <input
                        id='ify-mobile'
                        type='tel'
                        inputMode='tel'
                        autoComplete='tel'
                        placeholder={copy.mobile.placeholder}
                        aria-required='true'
                        aria-invalid={errors.mobile ? true : undefined}
                        aria-describedby={describedBy('mobile')}
                        className={cn(controlClasses, 'rounded-l-none')}
                        {...register('mobile')}
                    />
                </div>
            </Field>

            <Field id='ify-email' label={copy.email.label} error={errors.email?.message}>
                <div className='relative'>
                    <Mail
                        className='pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-ink-muted'
                        aria-hidden='true'
                    />
                    <input
                        id='ify-email'
                        type='email'
                        autoComplete='email'
                        placeholder={copy.email.placeholder}
                        aria-required='true'
                        aria-invalid={errors.email ? true : undefined}
                        aria-describedby={describedBy('email')}
                        className={cn(controlClasses, 'pl-9')}
                        {...register('email')}
                    />
                </div>
            </Field>

            {selects.map(({ name, label, options }) => (
                <Field key={name} id={`ify-${name}`} label={label} error={errors[name]?.message}>
                    <div className='relative'>
                        <select
                            id={`ify-${name}`}
                            aria-required='true'
                            aria-invalid={errors[name] ? true : undefined}
                            aria-describedby={describedBy(name)}
                            className={cn(controlClasses, 'appearance-none pr-9')}
                            {...register(name)}>
                            <option value=''>{copy.selectPlaceholder}</option>
                            {options.map((option) => (
                                <option key={option} value={option}>
                                    {option}
                                </option>
                            ))}
                        </select>
                        <ChevronDown
                            className='pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-ink-muted'
                            aria-hidden='true'
                        />
                    </div>
                </Field>
            ))}

            <Field id='ify-postcode' label={copy.postcode.label} error={errors.postcode?.message}>
                <input
                    id='ify-postcode'
                    type='text'
                    autoComplete='postal-code'
                    placeholder={copy.postcode.placeholder}
                    aria-required='true'
                    aria-invalid={errors.postcode ? true : undefined}
                    aria-describedby={describedBy('postcode')}
                    className={controlClasses}
                    {...register('postcode')}
                />
            </Field>

            <div>
                <div className='flex items-start gap-2.5'>
                    <Controller
                        control={control}
                        name='consent'
                        render={({ field }) => (
                            <Checkbox
                                id='ify-consent'
                                className='mt-0.5'
                                checked={field.value}
                                onCheckedChange={(checked) => field.onChange(checked === true)}
                                onBlur={field.onBlur}
                                ref={field.ref}
                                aria-invalid={errors.consent ? true : undefined}
                                aria-describedby={describedBy('consent')}
                            />
                        )}
                    />
                    <label htmlFor='ify-consent' className='cursor-pointer type-small text-ink-muted'>
                        {copy.consent}
                    </label>
                </div>
                {errors.consent?.message ? (
                    <p id='ify-consent-error' className={errorClasses}>
                        {errors.consent.message}
                    </p>
                ) : null}
            </div>

            <Button type='submit' size='cta' className='h-10 w-full rounded-sm' disabled={isSubmitting}>
                {isSubmitting ? copy.submitting : copy.submit}
            </Button>

            {failure ? (
                <p role='alert' className={errorClasses}>
                    {failure}
                </p>
            ) : null}
        </form>
    );
}
