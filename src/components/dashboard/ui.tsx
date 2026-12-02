'use client';

import type { ComponentProps, ReactNode } from 'react';

import Link from 'next/link';

import { AlertTriangle, ArrowLeft, ChevronLeft, ChevronRight, Inbox, Loader2, Search, X } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { fieldClasses } from '@/components/ui/input';
import { STATUS_LABEL, type SubmissionStatus } from '@/lib/admin-api/types';
import { cn } from '@/lib/utils';

/* ------------------------------------------------------------------ layout */

export function PageHeader({
    title,
    subtitle,
    actions,
    meta
}: Readonly<{ title: ReactNode; subtitle?: ReactNode; actions?: ReactNode; meta?: ReactNode }>) {
    return (
        <div className='mb-6 flex flex-wrap items-start justify-between gap-4'>
            <div className='min-w-0'>
                <h1 className='flex flex-wrap items-center gap-3 font-heading text-2xl leading-8 font-semibold text-ink sm:text-[28px] sm:leading-9'>
                    {title}
                    {meta}
                </h1>
                {subtitle ? <p className='mt-1 max-w-3xl type-small text-ink-muted'>{subtitle}</p> : null}
            </div>
            {actions ? <div className='flex flex-wrap items-center gap-2'>{actions}</div> : null}
        </div>
    );
}

export function BackLink({ href, children }: Readonly<{ href: string; children: ReactNode }>) {
    return (
        <Link
            href={href}
            className='mb-3 inline-flex items-center gap-1.5 type-small text-ink-muted transition-colors hover:text-navy'>
            <ArrowLeft className='size-4' aria-hidden='true' />
            {children}
        </Link>
    );
}

export function Card({ className, ...props }: ComponentProps<'div'>) {
    return <div className={cn('rounded-xl border border-dash-line bg-surface shadow-card', className)} {...props} />;
}

export function CardHeader({
    title,
    description,
    actions
}: Readonly<{ title: ReactNode; description?: ReactNode; actions?: ReactNode }>) {
    return (
        <div className='flex flex-wrap items-center justify-between gap-3 border-b border-dash-line px-5 py-4'>
            <div>
                <h2 className='font-heading text-base font-semibold text-ink'>{title}</h2>
                {description ? <p className='type-small text-ink-muted'>{description}</p> : null}
            </div>
            {actions}
        </div>
    );
}

export function StatCard({
    label,
    value,
    hint,
    icon: Icon,
    tone = 'navy',
    href
}: Readonly<{
    label: string;
    value: ReactNode;
    hint?: ReactNode;
    icon?: typeof Inbox;
    tone?: 'navy' | 'coral' | 'success';
    href?: string;
}>) {
    const body = (
        <Card className='h-full p-5 transition-shadow hover:shadow-raised'>
            <div className='flex items-start justify-between gap-3'>
                <p className='type-small font-medium text-ink-muted'>{label}</p>
                {Icon ? (
                    <span
                        className={cn(
                            'flex size-9 shrink-0 items-center justify-center rounded-lg',
                            tone === 'navy' && 'bg-navy-soft text-navy',
                            tone === 'coral' && 'bg-coral-soft text-coral',
                            tone === 'success' && 'bg-success-soft text-success'
                        )}>
                        <Icon className='size-[18px]' aria-hidden='true' />
                    </span>
                ) : null}
            </div>
            <p className='mt-2 font-poppins text-3xl leading-9 font-semibold text-navy'>{value}</p>
            {hint ? <p className='mt-1 type-small text-ink-muted'>{hint}</p> : null}
        </Card>
    );
    return href ? (
        <Link href={href} className='block rounded-xl'>
            {body}
        </Link>
    ) : (
        body
    );
}

/* ------------------------------------------------------------------ badges */

const TONES = {
    navy: 'bg-navy-soft text-navy',
    coral: 'bg-coral-soft text-coral',
    success: 'bg-success-soft text-success',
    warning: 'bg-warning-soft text-warning',
    danger: 'bg-crimson-soft text-crimson',
    neutral: 'bg-surface-soft text-ink-muted'
} as const;
export type Tone = keyof typeof TONES;

export function Badge({ tone = 'neutral', className, ...props }: ComponentProps<'span'> & { tone?: Tone }) {
    return (
        <span
            className={cn(
                'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs leading-5 font-medium whitespace-nowrap',
                TONES[tone],
                className
            )}
            {...props}
        />
    );
}

const STATUS_TONE: Record<SubmissionStatus, Tone> = {
    new: 'coral',
    in_progress: 'warning',
    closed: 'success',
    spam: 'danger'
};

export function StatusBadge({ status }: Readonly<{ status: SubmissionStatus }>) {
    return <Badge tone={STATUS_TONE[status]}>{STATUS_LABEL[status]}</Badge>;
}

export function PublishBadge({ published, labels }: Readonly<{ published: boolean; labels?: [string, string] }>) {
    const [on, off] = labels ?? ['Published', 'Draft'];
    return <Badge tone={published ? 'success' : 'neutral'}>{published ? on : off}</Badge>;
}

export function CountBadge({ count, className }: Readonly<{ count: number; className?: string }>) {
    if (count <= 0) return null;
    return (
        <span
            className={cn(
                'inline-flex min-w-5 items-center justify-center rounded-full bg-coral px-1.5 text-[11px] leading-5 font-semibold text-white',
                className
            )}>
            {count > 99 ? '99+' : count}
        </span>
    );
}

/* ------------------------------------------------------------------ states */

export function Spinner({ className }: Readonly<{ className?: string }>) {
    return <Loader2 className={cn('size-5 animate-spin text-navy', className)} aria-label='Loading' />;
}

export function Skeleton({ className }: Readonly<{ className?: string }>) {
    return <div className={cn('animate-pulse rounded-md bg-surface-soft', className)} aria-hidden='true' />;
}

export function ListSkeleton({ rows = 6 }: Readonly<{ rows?: number }>) {
    return (
        <div className='space-y-3' role='status' aria-label='Loading'>
            {Array.from({ length: rows }, (_, i) => (
                <Skeleton key={i} className='h-16 w-full rounded-xl' />
            ))}
        </div>
    );
}

export function EmptyState({
    title = 'Nothing here yet',
    description,
    action,
    icon: Icon = Inbox
}: Readonly<{ title?: string; description?: ReactNode; action?: ReactNode; icon?: typeof Inbox }>) {
    return (
        <div className='flex flex-col items-center gap-2 rounded-xl border border-dashed border-dash-line bg-surface px-6 py-14 text-center'>
            <span className='flex size-12 items-center justify-center rounded-full bg-navy-soft text-navy'>
                <Icon className='size-6' aria-hidden='true' />
            </span>
            <p className='font-heading text-base font-semibold text-ink'>{title}</p>
            {description ? <p className='max-w-md type-small text-ink-muted'>{description}</p> : null}
            {action ? <div className='mt-2'>{action}</div> : null}
        </div>
    );
}

export function ErrorState({ message, onRetry }: Readonly<{ message: string; onRetry?: () => void }>) {
    return (
        <div
            role='alert'
            className='flex flex-col items-center gap-2 rounded-xl border border-crimson/30 bg-crimson-soft px-6 py-10 text-center'>
            <AlertTriangle className='size-7 text-crimson' aria-hidden='true' />
            <p className='font-heading text-base font-semibold text-crimson'>Could not load this page</p>
            <p className='max-w-md type-small text-ink'>{message}</p>
            {onRetry ? (
                <Button size='dash' variant='outline' onClick={onRetry} className='mt-2'>
                    Try again
                </Button>
            ) : null}
        </div>
    );
}

/* ------------------------------------------------------------------ filters */

export function SearchInput({
    value,
    onChange,
    placeholder = 'Search...',
    className
}: Readonly<{ value: string; onChange: (value: string) => void; placeholder?: string; className?: string }>) {
    return (
        <div className={cn('relative w-full sm:max-w-sm', className)}>
            <Search
                className='pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-ink-muted'
                aria-hidden='true'
            />
            <input
                type='search'
                value={value}
                onChange={(event) => onChange(event.target.value)}
                placeholder={placeholder}
                aria-label={placeholder}
                className={cn(fieldClasses, 'h-10 pr-9 pl-9')}
            />
            {value ? (
                <button
                    type='button'
                    onClick={() => onChange('')}
                    aria-label='Clear search'
                    className='absolute top-1/2 right-2 flex size-6 -translate-y-1/2 items-center justify-center rounded-full text-ink-muted hover:bg-surface-soft'>
                    <X className='size-3.5' aria-hidden='true' />
                </button>
            ) : null}
        </div>
    );
}

export function FilterSelect({
    value,
    onChange,
    options,
    label,
    className
}: Readonly<{
    value: string;
    onChange: (value: string) => void;
    /** First option should have value '' (the "all" choice). */
    options: { value: string; label: string }[];
    label: string;
    className?: string;
}>) {
    return (
        <select
            aria-label={label}
            value={value}
            onChange={(event) => onChange(event.target.value)}
            className={cn(fieldClasses, 'h-10 w-auto max-w-[14rem] min-w-0 pr-8', className)}>
            {options.map((option) => (
                <option key={option.value} value={option.value}>
                    {option.label}
                </option>
            ))}
        </select>
    );
}

export function Toolbar({ children }: Readonly<{ children: ReactNode }>) {
    return <div className='mb-4 flex flex-wrap items-center gap-3'>{children}</div>;
}

/** Pill tabs used for status filters / editor sections. */
export function Tabs<T extends string>({
    value,
    onChange,
    items,
    className
}: Readonly<{
    value: T;
    onChange: (value: T) => void;
    items: { value: T; label: string; count?: number }[];
    className?: string;
}>) {
    return (
        <div
            role='tablist'
            className={cn('flex gap-1 overflow-x-auto rounded-xl border border-dash-line bg-surface p-1', className)}>
            {items.map((item) => (
                <button
                    key={item.value}
                    type='button'
                    role='tab'
                    aria-selected={value === item.value}
                    onClick={() => onChange(item.value)}
                    className={cn(
                        'inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors',
                        value === item.value
                            ? 'bg-navy text-white'
                            : 'text-ink-muted hover:bg-navy-soft hover:text-navy'
                    )}>
                    {item.label}
                    {item.count !== undefined ? (
                        <span
                            className={cn(
                                'rounded-full px-1.5 text-xs',
                                value === item.value ? 'bg-white/20' : 'bg-surface-soft'
                            )}>
                            {item.count}
                        </span>
                    ) : null}
                </button>
            ))}
        </div>
    );
}

/* -------------------------------------------------------------- pagination */

export function Pagination({
    page,
    totalPages,
    total,
    limit,
    onChange
}: Readonly<{ page: number; totalPages: number; total: number; limit: number; onChange: (page: number) => void }>) {
    if (total === 0) return null;
    const from = (page - 1) * limit + 1;
    const to = Math.min(total, page * limit);
    return (
        <div className='mt-4 flex flex-wrap items-center justify-between gap-3'>
            <p className='type-small text-ink-muted'>
                Showing {from}-{to} of {total}
            </p>
            <div className='flex items-center gap-2'>
                <Button
                    size='dash'
                    variant='outline'
                    disabled={page <= 1}
                    onClick={() => onChange(page - 1)}
                    aria-label='Previous page'>
                    <ChevronLeft className='size-4' aria-hidden='true' />
                    Prev
                </Button>
                <span className='min-w-20 text-center type-small text-ink'>
                    Page {page} / {totalPages}
                </span>
                <Button
                    size='dash'
                    variant='outline'
                    disabled={page >= totalPages}
                    onClick={() => onChange(page + 1)}
                    aria-label='Next page'>
                    Next
                    <ChevronRight className='size-4' aria-hidden='true' />
                </Button>
            </div>
        </div>
    );
}

/* ------------------------------------------------------------------- dates */

export const formatDate = (value?: string | null, withTime = false): string => {
    if (!value) return '-';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '-';
    return date.toLocaleString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        ...(withTime ? { hour: '2-digit', minute: '2-digit' } : {})
    });
};

export const formatBytes = (bytes: number): string => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 ** 2) return `${(bytes / 1024).toFixed(0)} KB`;
    if (bytes < 1024 ** 3) return `${(bytes / 1024 ** 2).toFixed(1)} MB`;
    return `${(bytes / 1024 ** 3).toFixed(2)} GB`;
};
