'use client';

import { type FormEvent, type ReactNode, useEffect, useId, useRef, useState, useTransition } from 'react';

import { usePathname, useRouter } from 'next/navigation';

import { cn } from '@/lib/utils';

export interface FilterOption {
    name: string;
    count: number;
}

interface CourseFiltersProps {
    q: string;
    category: string;
    level: string;
    sort: string;
    categories: ReadonlyArray<FilterOption>;
    levels: ReadonlyArray<FilterOption>;
    placeholder: string;
    searchLabel: string;
    buttonLabel: string;
    /** The server-rendered results; dimmed while a new filter is loading. */
    children: ReactNode;
}

/** Material "search" glyph used by the live search button. */
function SearchIcon({ className }: { className?: string }) {
    return (
        <svg viewBox='0 0 24 24' fill='currentColor' aria-hidden='true' className={className}>
            <path d='M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z' />
        </svg>
    );
}

const selectClass =
    'h-9 min-w-0 flex-1 border border-ink-muted/35 bg-surface px-2 type-small text-text shadow-xs outline-none focus-visible:border-navy sm:flex-none';

/**
 * Live search bar plus category / level / sort filters. It is a plain GET form (works without JavaScript and keeps the
 * state in the URL: `?q=&category=&level=&sort=`); with JavaScript the URL is updated as you type or pick a filter and
 * the server re-renders the list without a full reload.
 */
export function CourseFilters({
    q,
    category,
    level,
    sort,
    categories,
    levels,
    placeholder,
    searchLabel,
    buttonLabel,
    children
}: CourseFiltersProps) {
    const router = useRouter();
    const pathname = usePathname();
    const [pending, startTransition] = useTransition();
    const [query, setQuery] = useState(q);
    const formRef = useRef<HTMLFormElement>(null);
    const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
    const inputId = useId();
    const active = Boolean(q || category || level || sort);

    // Keep the box in sync when the URL changes (back/forward, "Clear filters").
    const [syncedQ, setSyncedQ] = useState(q);
    if (syncedQ !== q) {
        setSyncedQ(q);
        setQuery(q);
    }
    useEffect(() => () => clearTimeout(timer.current), []);

    const navigate = () => {
        const form = formRef.current;
        if (!form) return;
        const params = new URLSearchParams();
        for (const [key, value] of new FormData(form)) {
            if (typeof value === 'string' && value.trim() !== '') params.set(key, value.trim());
        }
        const search = params.toString();
        startTransition(() => router.replace(search ? `${pathname}?${search}` : pathname, { scroll: false }));
    };

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        clearTimeout(timer.current);
        navigate();
    };

    return (
        <div className='flex flex-col gap-5 md:p-2.5'>
            <form
                ref={formRef}
                role='search'
                action={pathname}
                method='get'
                onSubmit={handleSubmit}
                className='flex flex-col gap-3'>
                <div className='flex h-9 items-stretch'>
                    <label htmlFor={inputId} className='sr-only'>
                        {searchLabel}
                    </label>
                    <input
                        id={inputId}
                        name='q'
                        type='search'
                        value={query}
                        onChange={(event) => {
                            setQuery(event.target.value);
                            clearTimeout(timer.current);
                            timer.current = setTimeout(navigate, 350);
                        }}
                        placeholder={placeholder}
                        autoComplete='off'
                        className='min-w-0 flex-1 border border-ink-muted/35 bg-surface px-3 type-small text-text shadow-xs outline-none placeholder:text-ink-muted/80 focus-visible:border-navy'
                    />
                    <button
                        type='submit'
                        aria-label={buttonLabel}
                        className='flex w-9 shrink-0 items-center justify-center rounded-sm bg-navy text-white transition-colors duration-150 hover:bg-navy-dark'>
                        <SearchIcon className='size-[22px]' />
                    </button>
                </div>
                <div className='flex flex-wrap items-center gap-2'>
                    <select
                        name='category'
                        aria-label='Subject area'
                        defaultValue={category}
                        key={`c-${category}`}
                        onChange={navigate}
                        className={selectClass}>
                        <option value=''>All subjects</option>
                        {categories.map((option) => (
                            <option key={option.name} value={option.name}>
                                {option.name} ({option.count})
                            </option>
                        ))}
                    </select>
                    <select
                        name='level'
                        aria-label='Study level'
                        defaultValue={level}
                        key={`l-${level}`}
                        onChange={navigate}
                        className={selectClass}>
                        <option value=''>All levels</option>
                        {levels.map((option) => (
                            <option key={option.name} value={option.name}>
                                {option.name} ({option.count})
                            </option>
                        ))}
                    </select>
                    <select
                        name='sort'
                        aria-label='Sort courses'
                        defaultValue={sort}
                        key={`s-${sort}`}
                        onChange={navigate}
                        className={selectClass}>
                        <option value=''>Featured order</option>
                        <option value='az'>A to Z</option>
                    </select>
                    <noscript>
                        <button type='submit' className='h-9 rounded-sm bg-navy px-3 type-small text-white'>
                            Apply
                        </button>
                    </noscript>
                    {active ? (
                        <a href={pathname} className='type-small text-navy underline hover:text-coral'>
                            Clear filters
                        </a>
                    ) : null}
                </div>
            </form>
            <div aria-busy={pending} className={cn('transition-opacity duration-150', pending && 'opacity-50')}>
                {children}
            </div>
        </div>
    );
}
