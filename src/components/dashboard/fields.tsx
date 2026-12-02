'use client';

import { type ComponentProps, type KeyboardEvent, type ReactNode, useId, useState } from 'react';

import { X } from 'lucide-react';

import { fieldClasses } from '@/components/ui/input';
import { cn } from '@/lib/utils';

/** Label + control + hint + error. Pass `error` from API field errors or form validation. */
export function Field({
    label,
    hint,
    error,
    required,
    className,
    children,
    htmlFor
}: Readonly<{
    label?: ReactNode;
    hint?: ReactNode;
    error?: string;
    required?: boolean;
    className?: string;
    children: ReactNode;
    htmlFor?: string;
}>) {
    return (
        <div className={cn('flex flex-col gap-1.5', className)}>
            {label ? (
                <label htmlFor={htmlFor} className='text-sm font-medium text-ink'>
                    {label}
                    {required ? <span className='text-coral'> *</span> : null}
                </label>
            ) : null}
            {children}
            {error ? (
                <p role='alert' className='text-xs text-crimson'>
                    {error}
                </p>
            ) : hint ? (
                <p className='text-xs text-ink-muted'>{hint}</p>
            ) : null}
        </div>
    );
}

interface BaseProps {
    label?: ReactNode;
    hint?: ReactNode;
    error?: string;
    wrapperClassName?: string;
}

export function TextField({
    label,
    hint,
    error,
    wrapperClassName,
    className,
    required,
    id,
    ...props
}: BaseProps & ComponentProps<'input'>) {
    const auto = useId();
    const fieldId = id ?? auto;
    return (
        <Field
            label={label}
            hint={hint}
            error={error}
            required={required}
            className={wrapperClassName}
            htmlFor={fieldId}>
            <input
                id={fieldId}
                aria-invalid={error ? true : undefined}
                required={required}
                className={cn(fieldClasses, 'h-10', className)}
                {...props}
            />
        </Field>
    );
}

export function TextAreaField({
    label,
    hint,
    error,
    wrapperClassName,
    className,
    required,
    id,
    rows = 4,
    ...props
}: BaseProps & ComponentProps<'textarea'>) {
    const auto = useId();
    const fieldId = id ?? auto;
    return (
        <Field
            label={label}
            hint={hint}
            error={error}
            required={required}
            className={wrapperClassName}
            htmlFor={fieldId}>
            <textarea
                id={fieldId}
                rows={rows}
                aria-invalid={error ? true : undefined}
                required={required}
                className={cn(fieldClasses, 'min-h-[2.5rem] resize-y', className)}
                {...props}
            />
        </Field>
    );
}

export function SelectField({
    label,
    hint,
    error,
    wrapperClassName,
    className,
    required,
    id,
    options,
    ...props
}: BaseProps & Omit<ComponentProps<'select'>, 'children'> & { options: { value: string; label: string }[] }) {
    const auto = useId();
    const fieldId = id ?? auto;
    return (
        <Field
            label={label}
            hint={hint}
            error={error}
            required={required}
            className={wrapperClassName}
            htmlFor={fieldId}>
            <select
                id={fieldId}
                aria-invalid={error ? true : undefined}
                className={cn(fieldClasses, 'h-10', className)}
                {...props}>
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </Field>
    );
}

/** On/off switch with a label and optional description. */
export function SwitchField({
    label,
    description,
    checked,
    onChange,
    disabled
}: Readonly<{
    label: ReactNode;
    description?: ReactNode;
    checked: boolean;
    onChange: (checked: boolean) => void;
    disabled?: boolean;
}>) {
    const id = useId();
    return (
        <div className='flex items-start justify-between gap-4 py-1'>
            <div className='min-w-0'>
                <label htmlFor={id} className='text-sm font-medium text-ink'>
                    {label}
                </label>
                {description ? <p className='text-xs text-ink-muted'>{description}</p> : null}
            </div>
            <button
                id={id}
                type='button'
                role='switch'
                aria-checked={checked}
                disabled={disabled}
                onClick={() => onChange(!checked)}
                className={cn(
                    'relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors disabled:opacity-50',
                    checked ? 'bg-navy' : 'bg-track'
                )}>
                <span
                    className={cn(
                        'inline-block size-5 rounded-full bg-white shadow transition-transform',
                        checked ? 'translate-x-[22px]' : 'translate-x-0.5'
                    )}
                />
            </button>
        </div>
    );
}

export function CheckField({
    label,
    description,
    checked,
    onChange
}: Readonly<{ label: ReactNode; description?: ReactNode; checked: boolean; onChange: (checked: boolean) => void }>) {
    return (
        <label className='flex cursor-pointer items-start gap-3 py-1'>
            <input
                type='checkbox'
                checked={checked}
                onChange={(event) => onChange(event.target.checked)}
                className='mt-0.5 size-4 shrink-0 rounded border-line accent-navy'
            />
            <span>
                <span className='block text-sm font-medium text-ink'>{label}</span>
                {description ? <span className='block text-xs text-ink-muted'>{description}</span> : null}
            </span>
        </label>
    );
}

/** Press Enter or comma to add a tag; Backspace on empty input removes the last one. */
export function TagsField({
    label,
    hint,
    value,
    onChange,
    suggestions,
    placeholder = 'Add a tag and press Enter'
}: Readonly<{
    label?: ReactNode;
    hint?: ReactNode;
    value: string[];
    onChange: (value: string[]) => void;
    suggestions?: string[];
    placeholder?: string;
}>) {
    const [draft, setDraft] = useState('');
    const listId = useId();
    const add = (raw: string) => {
        const tag = raw.trim();
        if (tag && !value.some((t) => t.toLowerCase() === tag.toLowerCase())) onChange([...value, tag]);
        setDraft('');
    };
    const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'Enter' || event.key === ',') {
            event.preventDefault();
            add(draft);
        } else if (event.key === 'Backspace' && !draft && value.length) onChange(value.slice(0, -1));
    };
    return (
        <Field label={label} hint={hint}>
            <div className={cn(fieldClasses, 'flex min-h-10 flex-wrap items-center gap-1.5 py-1.5')}>
                {value.map((tag) => (
                    <span
                        key={tag}
                        className='inline-flex items-center gap-1 rounded-full bg-navy-soft px-2.5 py-0.5 text-xs font-medium text-navy'>
                        {tag}
                        <button
                            type='button'
                            onClick={() => onChange(value.filter((t) => t !== tag))}
                            aria-label={`Remove ${tag}`}
                            className='rounded-full hover:bg-navy/10'>
                            <X className='size-3' aria-hidden='true' />
                        </button>
                    </span>
                ))}
                <input
                    value={draft}
                    list={suggestions ? listId : undefined}
                    onChange={(event) => setDraft(event.target.value)}
                    onKeyDown={onKeyDown}
                    onBlur={() => add(draft)}
                    placeholder={value.length ? '' : placeholder}
                    className='min-w-32 flex-1 bg-transparent type-small outline-none'
                />
                {suggestions ? (
                    <datalist id={listId}>
                        {suggestions.map((s) => (
                            <option key={s} value={s} />
                        ))}
                    </datalist>
                ) : null}
            </div>
        </Field>
    );
}

/** Editable list of strings (highlights, business hours, ...). */
export function StringListField({
    label,
    hint,
    value,
    onChange,
    addLabel = 'Add item'
}: Readonly<{
    label?: ReactNode;
    hint?: ReactNode;
    value: string[];
    onChange: (value: string[]) => void;
    addLabel?: string;
}>) {
    return (
        <Field label={label} hint={hint}>
            <div className='flex flex-col gap-2'>
                {value.map((item, index) => (
                    <div key={index} className='flex gap-2'>
                        <input
                            value={item}
                            aria-label={`${typeof label === 'string' ? label : 'Item'} ${index + 1}`}
                            onChange={(event) => onChange(value.map((v, i) => (i === index ? event.target.value : v)))}
                            className={cn(fieldClasses, 'h-10')}
                        />
                        <button
                            type='button'
                            onClick={() => onChange(value.filter((_, i) => i !== index))}
                            aria-label='Remove'
                            className='flex size-10 shrink-0 items-center justify-center rounded-control border border-line text-ink-muted hover:bg-crimson-soft hover:text-crimson'>
                            <X className='size-4' aria-hidden='true' />
                        </button>
                    </div>
                ))}
                <button
                    type='button'
                    onClick={() => onChange([...value, ''])}
                    className='self-start text-sm font-medium text-navy hover:underline'>
                    + {addLabel}
                </button>
            </div>
        </Field>
    );
}

/** Section card used in editors. */
export function Section({
    title,
    description,
    children,
    className
}: Readonly<{ title: string; description?: string; children: ReactNode; className?: string }>) {
    return (
        <section className={cn('rounded-xl border border-dash-line bg-surface p-5 shadow-card', className)}>
            <h2 className='font-heading text-base font-semibold text-ink'>{title}</h2>
            {description ? <p className='mb-4 type-small text-ink-muted'>{description}</p> : <div className='mb-4' />}
            <div className='flex flex-col gap-4'>{children}</div>
        </section>
    );
}
