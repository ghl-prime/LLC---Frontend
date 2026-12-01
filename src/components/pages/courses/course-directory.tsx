'use client';

import { type FormEvent, useDeferredValue, useId, useMemo, useState } from 'react';

import Link from 'next/link';

export interface DirectoryEntry {
    href: string;
    label: string;
}

interface CourseDirectoryProps {
    entries: ReadonlyArray<DirectoryEntry>;
    placeholder: string;
    searchLabel: string;
    buttonLabel: string;
    emptyState: string;
}

function normalise(value: string): string {
    return value
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, ' ')
        .trim();
}

/** Font Awesome `book-reader` — the live list bullet. */
function BookReaderIcon({ className }: { className?: string }) {
    return (
        <svg viewBox='0 0 512 512' fill='currentColor' aria-hidden='true' className={className}>
            <path d='M352 96c0-53.02-42.98-96-96-96s-96 42.98-96 96 42.98 96 96 96 96-42.98 96-96zM233.59 241.1c-59.33-36.32-155.43-46.3-203.79-49.05C13.55 191.13 0 203.51 0 219.14v222.8c0 14.33 11.59 26.28 26.49 27.05 43.66 2.29 131.99 10.68 193.04 41.43 9.37 4.72 20.48-1.71 20.48-11.87V252.56c-.01-4.67-2.32-8.95-6.42-11.46zm248.61-49.05c-48.35 2.74-144.46 12.73-203.78 49.05-4.1 2.51-6.41 6.96-6.41 11.63v245.79c0 10.19 11.14 16.63 20.54 11.9 61.04-30.72 149.32-39.11 192.97-41.4 14.9-.78 26.49-12.73 26.49-27.06V219.14c-.01-15.63-13.56-28.01-29.81-27.09z' />
        </svg>
    );
}

/** Material "search" glyph used by the live search button. */
function SearchIcon({ className }: { className?: string }) {
    return (
        <svg viewBox='0 0 24 24' fill='currentColor' aria-hidden='true' className={className}>
            <path d='M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z' />
        </svg>
    );
}

/**
 * Live search bar (36px input + navy square button) above the book-icon course list. Filters the list as you type.
 */
export function CourseDirectory({ entries, placeholder, searchLabel, buttonLabel, emptyState }: CourseDirectoryProps) {
    const [query, setQuery] = useState('');
    const deferredQuery = useDeferredValue(query);
    const inputId = useId();

    const results = useMemo(() => {
        const terms = normalise(deferredQuery).split(' ').filter(Boolean);
        if (terms.length === 0) return entries;
        return entries.filter((entry) => {
            const haystack = normalise(entry.label);
            return terms.every((term) => haystack.includes(term));
        });
    }, [entries, deferredQuery]);

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
    };

    return (
        <div className='flex flex-col gap-5 md:p-2.5'>
            <form role='search' onSubmit={handleSubmit} className='flex h-9 items-stretch'>
                <label htmlFor={inputId} className='sr-only'>
                    {searchLabel}
                </label>
                <input
                    id={inputId}
                    type='search'
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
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
            </form>

            <p className='sr-only' aria-live='polite'>
                {results.length} {results.length === 1 ? 'course' : 'courses'}
            </p>

            {results.length > 0 ? (
                <ul className='grid grid-cols-1 md:max-lg:grid-cols-2'>
                    {results.map((entry) => (
                        <li key={entry.href} className='px-2.5 py-[6.3px]'>
                            <Link
                                href={entry.href}
                                className='flex items-start gap-[9px] type-body text-navy transition-colors duration-150 hover:text-coral'>
                                <BookReaderIcon className='mt-1.5 size-3.5 shrink-0' />
                                <span>{entry.label}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className='px-2.5 py-4 type-body text-ink-muted'>{emptyState}</p>
            )}
        </div>
    );
}
