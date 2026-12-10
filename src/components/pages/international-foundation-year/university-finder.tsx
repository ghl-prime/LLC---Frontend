'use client';

import { useDeferredValue, useState } from 'react';

import { ArrowUpRight, ChevronDown, Search, X } from 'lucide-react';

import { ifyUniversityLinks } from '@/content/international-foundation-year';

const PREVIEW = 18;

/** Searchable partner list: a filter box, the first rows, and "Show all" to expand the rest. */
export function UniversityFinder({ universities }: { universities: ReadonlyArray<string> }) {
    const [query, setQuery] = useState('');
    const [expanded, setExpanded] = useState(false);
    const deferred = useDeferredValue(query.trim().toLowerCase());

    const matches = deferred ? universities.filter((name) => name.toLowerCase().includes(deferred)) : universities;
    const shown = deferred || expanded ? matches : matches.slice(0, PREVIEW);

    return (
        <div>
            <div className='flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
                <label className='relative block w-full sm:max-w-sm'>
                    <span className='sr-only'>Search partner universities</span>
                    <Search
                        className='pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-ink-muted'
                        aria-hidden='true'
                    />
                    <input
                        type='search'
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        placeholder='Search universities'
                        className='h-12 w-full rounded-[5px] border border-line bg-surface pr-10 pl-11 text-sm text-ink placeholder:text-ink-muted focus:border-navy focus:outline-none [&::-webkit-search-cancel-button]:hidden'
                    />
                    {query ? (
                        <button
                            type='button'
                            onClick={() => setQuery('')}
                            aria-label='Clear search'
                            className='absolute top-1/2 right-3 flex size-6 -translate-y-1/2 items-center justify-center rounded-full text-ink-muted hover:bg-surface-soft hover:text-navy'>
                            <X className='size-3.5' aria-hidden='true' />
                        </button>
                    ) : null}
                </label>
                <p className='text-sm text-ink-muted tabular-nums' aria-live='polite'>
                    {deferred
                        ? `${matches.length} ${matches.length === 1 ? 'match' : 'matches'}`
                        : `${universities.length} partner universities`}
                </p>
            </div>

            {shown.length > 0 ? (
                <ul className='mt-6 grid gap-x-6 sm:grid-cols-2 lg:grid-cols-3'>
                    {shown.map((name) => {
                        const href = ifyUniversityLinks[name];
                        const label = (
                            <>
                                <span aria-hidden='true' className='size-1.5 shrink-0 rounded-full bg-coral' />
                                <span className='flex-1'>{name}</span>
                            </>
                        );
                        return (
                            <li key={name} className='animate-rise-in border-b border-line'>
                                {href ? (
                                    <a
                                        href={href}
                                        target='_blank'
                                        rel='noopener noreferrer'
                                        aria-label={`${name} (official website, opens in a new tab)`}
                                        className='group -mx-2 flex items-center gap-3 rounded-[5px] px-2 py-3.5 text-[15px] font-medium text-navy transition-colors duration-200 hover:bg-surface-soft hover:text-coral focus-visible:ring-2 focus-visible:ring-coral focus-visible:outline-none'>
                                        {label}
                                        <ArrowUpRight
                                            className='size-4 shrink-0 text-ink-muted opacity-0 transition-[opacity,translate] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-coral group-hover:opacity-100'
                                            aria-hidden='true'
                                        />
                                    </a>
                                ) : (
                                    <span className='flex items-center gap-3 py-3.5 text-[15px] font-medium text-navy'>
                                        {label}
                                    </span>
                                )}
                            </li>
                        );
                    })}
                </ul>
            ) : (
                <p className='mt-6 rounded-[5px] bg-surface-soft px-5 py-4 text-sm text-ink-muted'>
                    No partner matches “{query}”. Check the spelling, or ask an adviser about other universities.
                </p>
            )}

            {!deferred && universities.length > PREVIEW ? (
                <button
                    type='button'
                    onClick={() => setExpanded((value) => !value)}
                    aria-expanded={expanded}
                    className='mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-coral focus-visible:ring-2 focus-visible:ring-coral focus-visible:outline-none'>
                    {expanded ? 'Show fewer' : `Show all ${universities.length} universities`}
                    <ChevronDown
                        className={`size-4 transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}
                        aria-hidden='true'
                    />
                </button>
            ) : null}
        </div>
    );
}
