'use client';

import {
    type FormEvent,
    type ReactNode,
    useEffect,
    useId,
    useRef,
    useState,
    useSyncExternalStore,
    useTransition
} from 'react';

import { usePathname, useRouter } from 'next/navigation';

import { ChevronDown, ChevronLeft, ChevronRight, LayoutGrid, List, Search, X } from 'lucide-react';

import { SubjectIcon } from '@/lib/subject-icons';
import { cn } from '@/lib/utils';

export interface FilterOption {
    name: string;
    count: number;
}

type View = 'grid' | 'list';
const VIEW_KEY = 'llc-course-view';

/** Grid/list choice kept in localStorage and shared by every explorer on the page. */
const viewListeners = new Set<() => void>();
const viewStore = {
    subscribe(listener: () => void) {
        viewListeners.add(listener);
        return () => viewListeners.delete(listener);
    },
    get(): View {
        return window.localStorage.getItem(VIEW_KEY) === 'list' ? 'list' : 'grid';
    },
    set(view: View) {
        window.localStorage.setItem(VIEW_KEY, view);
        for (const listener of viewListeners) listener();
    }
};

interface ExplorerLabels {
    subjects: string;
    levels: string;
    sort: string;
    allSubjects: string;
    allLevels: string;
    featured: string;
    az: string;
    clear: string;
}

interface CourseExplorerProps {
    q: string;
    category: string;
    level: string;
    sort: string;
    categories: ReadonlyArray<FilterOption>;
    levels: ReadonlyArray<FilterOption>;
    placeholder: string;
    searchLabel: string;
    labels: ExplorerLabels;
    /** "Showing 1–24 of 192 courses". */
    summary: string;
    /** Server-rendered results and pagination. */
    children: ReactNode;
}

/** Shimmering placeholder cards shown while a new result set loads (follows the grid/list view). */
function ResultsSkeleton() {
    return (
        <ul
            aria-hidden='true'
            className='grid grid-cols-1 gap-5 group-data-[view=list]/explorer:grid-cols-1 group-data-[view=list]/explorer:gap-3 sm:grid-cols-2 lg:grid-cols-4'>
            {Array.from({ length: 8 }, (_, index) => (
                <li
                    key={index}
                    className='flex flex-col overflow-hidden rounded-[5px] border border-line bg-white group-data-[view=list]/explorer:flex-row'>
                    <span className='skeleton block aspect-[16/10] group-data-[view=list]/explorer:aspect-auto group-data-[view=list]/explorer:h-[120px] group-data-[view=list]/explorer:w-[132px] sm:group-data-[view=list]/explorer:w-[220px]' />
                    <span className='flex flex-1 flex-col gap-2.5 p-5'>
                        <span className='skeleton block h-5 w-4/5 rounded-[4px]' />
                        <span className='skeleton block h-5 w-1/2 rounded-[4px]' />
                        <span className='skeleton mt-2 block h-3 w-full rounded-[4px]' />
                        <span className='skeleton block h-3 w-11/12 rounded-[4px]' />
                        <span className='skeleton block h-3 w-2/3 rounded-[4px]' />
                        <span className='mt-4 flex items-center justify-between border-t border-line pt-4 group-data-[view=list]/explorer:hidden'>
                            <span className='skeleton block h-4 w-24 rounded-[4px]' />
                            <span className='skeleton block size-8 rounded-full' />
                        </span>
                    </span>
                </li>
            ))}
        </ul>
    );
}

/**
 * Course finder shell: a filter card (subject pills, search, level and sort selects, grid/list toggle), the active
 * filter pills and result count, then the server-rendered results (shimmering placeholders while loading). Every filter writes to the URL
 * (`?q=&category=&level=&sort=`) and the server re-renders the list; a thin bar runs while it loads.
 */
export function CourseExplorer({
    q,
    category,
    level,
    sort,
    categories,
    levels,
    placeholder,
    searchLabel,
    labels,
    summary,
    children
}: CourseExplorerProps) {
    const router = useRouter();
    const pathname = usePathname();
    const [pending, startTransition] = useTransition();
    const [query, setQuery] = useState(q);
    const view = useSyncExternalStore(viewStore.subscribe, viewStore.get, () => 'grid' as const);
    const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
    const inputId = useId();
    const active = Boolean(q || category || level || sort);

    // Keep the box in sync when the URL changes (back/forward, pills).
    const [syncedQ, setSyncedQ] = useState(q);
    if (syncedQ !== q) {
        setSyncedQ(q);
        setQuery(q);
    }

    useEffect(() => () => clearTimeout(timer.current), []);

    // Subject pills: show an arrow on each side that still has pills to scroll to.
    const pillsRef = useRef<HTMLDivElement>(null);
    const [edges, setEdges] = useState({ left: false, right: false });
    const updateEdges = () => {
        const row = pillsRef.current;
        if (!row) return;
        const left = row.scrollLeft > 4;
        const right = row.scrollLeft + row.clientWidth < row.scrollWidth - 4;
        setEdges((prev) => (prev.left === left && prev.right === right ? prev : { left, right }));
    };
    useEffect(() => {
        const row = pillsRef.current;
        if (!row) return;
        // Bring the selected subject into view, then watch for size changes.
        // (scrollLeft only, so the page itself never jumps).
        const selected = row.querySelector<HTMLElement>('[aria-pressed="true"]');
        if (selected) row.scrollLeft = selected.offsetLeft - (row.clientWidth - selected.offsetWidth) / 2;
        const observer = new ResizeObserver(() => updateEdges());
        observer.observe(row);
        return () => observer.disconnect();
    }, [category]);
    const scrollPills = (direction: 1 | -1) => {
        const row = pillsRef.current;
        row?.scrollBy({ left: direction * row.clientWidth * 0.7, behavior: 'smooth' });
    };

    const chooseView = (next: View) => viewStore.set(next);

    const go = (patch: Partial<Record<'q' | 'category' | 'level' | 'sort', string>>) => {
        const next = { q, category, level, sort, ...patch };
        const params = new URLSearchParams();
        for (const [key, value] of Object.entries(next)) if (value?.trim()) params.set(key, value.trim());
        const search = params.toString();
        startTransition(() =>
            router.replace(search ? `${pathname}?${search}#directory` : `${pathname}#directory`, { scroll: false })
        );
    };

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        clearTimeout(timer.current);
        go({ q: query });
    };

    const pills = [
        q ? { key: 'q' as const, label: `“${q}”` } : null,
        category ? { key: 'category' as const, label: category } : null,
        level ? { key: 'level' as const, label: level } : null,
        sort ? { key: 'sort' as const, label: labels.az } : null
    ].filter((pill) => pill !== null);

    const selectClass =
        'h-12 w-full appearance-none rounded-[5px] border border-line bg-white pr-10 pl-4 text-sm text-ink transition-[border-color,box-shadow] outline-none hover:border-navy/40 focus-visible:border-coral focus-visible:shadow-[0_0_0_4px_rgba(255,101,117,0.15)]';

    const subjectPill = (selected: boolean) =>
        cn(
            'group/opt inline-flex h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-medium whitespace-nowrap transition-[background-color,border-color,color] duration-200 active:scale-[0.96]',
            selected
                ? 'border-navy bg-navy text-white'
                : 'border-line bg-white text-ink hover:border-coral hover:text-coral'
        );
    const totalCount = categories.reduce((sum, option) => sum + option.count, 0);

    return (
        <div data-view={view} className='group/explorer'>
            {/* Filter bar */}
            <div className='rounded-[5px] border border-line bg-white p-4 shadow-[0_24px_48px_-36px_rgba(32,50,106,0.5)] sm:p-5'>
                <div className='relative'>
                    <div
                        ref={pillsRef}
                        onScroll={updateEdges}
                        role='group'
                        aria-label={labels.subjects}
                        className='flex [scrollbar-width:none] gap-2 overflow-x-auto scroll-smooth [&::-webkit-scrollbar]:hidden'>
                        <button
                            type='button'
                            aria-pressed={!category}
                            onClick={() => go({ category: '' })}
                            className={subjectPill(!category)}>
                            {labels.allSubjects}
                            <span className={cn('text-xs tabular-nums', category ? 'text-ink-muted' : 'text-white/70')}>
                                {totalCount}
                            </span>
                        </button>
                        {categories.map((option) => {
                            const selected = option.name === category;
                            return (
                                <button
                                    key={option.name}
                                    type='button'
                                    aria-pressed={selected}
                                    onClick={() => go({ category: selected ? '' : option.name })}
                                    className={subjectPill(selected)}>
                                    <SubjectIcon
                                        subject={option.name}
                                        className={cn(
                                            'size-4 transition-colors',
                                            selected ? 'text-coral' : 'text-ink-muted group-hover/opt:text-coral'
                                        )}
                                    />
                                    {option.name}
                                    <span
                                        className={cn(
                                            'text-xs tabular-nums',
                                            selected ? 'text-white/70' : 'text-ink-muted'
                                        )}>
                                        {option.count}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                    {(['left', 'right'] as const).map((side) => {
                        const visible = side === 'left' ? edges.left : edges.right;
                        return (
                            <div
                                key={side}
                                className={cn(
                                    'pointer-events-none absolute inset-y-0 flex w-20 items-center transition-opacity duration-300',
                                    side === 'left'
                                        ? '-left-px justify-start bg-linear-to-r from-white via-white/90 to-transparent'
                                        : '-right-px justify-end bg-linear-to-l from-white via-white/90 to-transparent',
                                    visible ? 'opacity-100' : 'opacity-0'
                                )}>
                                <button
                                    type='button'
                                    tabIndex={visible ? 0 : -1}
                                    aria-hidden={!visible}
                                    aria-label={side === 'left' ? 'Scroll subjects left' : 'Scroll subjects right'}
                                    onClick={() => scrollPills(side === 'left' ? -1 : 1)}
                                    className={cn(
                                        'flex size-9 items-center justify-center rounded-full border border-line bg-white text-navy shadow-md transition-[background-color,color,border-color,scale] duration-200 hover:border-navy hover:bg-navy hover:text-white active:scale-90',
                                        visible ? 'pointer-events-auto' : 'pointer-events-none'
                                    )}>
                                    {side === 'left' ? (
                                        <ChevronLeft className='size-4' aria-hidden='true' />
                                    ) : (
                                        <ChevronRight className='size-4' aria-hidden='true' />
                                    )}
                                </button>
                            </div>
                        );
                    })}
                </div>

                <div className='mt-4 grid gap-3 border-t border-line pt-4 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_220px_200px_auto]'>
                    <form
                        role='search'
                        action={pathname}
                        method='get'
                        onSubmit={handleSubmit}
                        className='sm:col-span-2 lg:col-span-1'>
                        <label htmlFor={inputId} className='sr-only'>
                            {searchLabel}
                        </label>
                        <div className='group/search relative'>
                            <Search
                                className='pointer-events-none absolute top-1/2 left-4 size-[18px] -translate-y-1/2 text-ink-muted transition-colors group-focus-within/search:text-coral'
                                aria-hidden='true'
                            />
                            <input
                                id={inputId}
                                name='q'
                                type='search'
                                value={query}
                                onChange={(event) => {
                                    const value = event.target.value;
                                    setQuery(value);
                                    clearTimeout(timer.current);
                                    timer.current = setTimeout(() => go({ q: value }), 350);
                                }}
                                placeholder={placeholder}
                                autoComplete='off'
                                className='h-12 w-full rounded-[5px] border border-line bg-surface-soft pr-4 pl-11 text-sm text-text transition-[border-color,box-shadow,background-color] outline-none placeholder:text-ink-muted focus-visible:border-coral focus-visible:bg-white focus-visible:shadow-[0_0_0_4px_rgba(255,101,117,0.15)]'
                            />
                        </div>
                    </form>
                    <div className='relative'>
                        <select
                            aria-label={labels.levels}
                            value={level}
                            onChange={(event) => go({ level: event.target.value })}
                            className={selectClass}>
                            <option value=''>{labels.allLevels}</option>
                            {levels.map((option) => (
                                <option key={option.name} value={option.name}>
                                    {option.name} ({option.count})
                                </option>
                            ))}
                        </select>
                        <ChevronDown
                            className='pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-ink-muted'
                            aria-hidden='true'
                        />
                    </div>
                    <div className='relative'>
                        <select
                            aria-label={labels.sort}
                            value={sort}
                            onChange={(event) => go({ sort: event.target.value })}
                            className={selectClass}>
                            <option value=''>{labels.featured}</option>
                            <option value='az'>{labels.az}</option>
                        </select>
                        <ChevronDown
                            className='pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-ink-muted'
                            aria-hidden='true'
                        />
                    </div>
                    <div
                        role='group'
                        aria-label='Layout'
                        className='relative hidden h-12 grid-cols-2 rounded-[5px] bg-surface-strong p-1 lg:grid'>
                        <span
                            aria-hidden='true'
                            className={cn(
                                'absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-[4px] bg-navy transition-transform duration-300 ease-out',
                                view === 'list' && 'translate-x-full'
                            )}
                        />
                        {(
                            [
                                { value: 'grid', label: 'Grid view', Icon: LayoutGrid },
                                { value: 'list', label: 'List view', Icon: List }
                            ] as const
                        ).map(({ value, label, Icon }) => (
                            <button
                                key={value}
                                type='button'
                                aria-label={label}
                                aria-pressed={view === value}
                                onClick={() => chooseView(value)}
                                className={cn(
                                    'relative flex w-10 items-center justify-center transition-colors duration-300',
                                    view === value ? 'text-white' : 'text-ink-muted hover:text-navy'
                                )}>
                                <Icon className='size-4' aria-hidden='true' />
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Summary + active filters */}
            <div className='mt-6 flex flex-wrap items-center justify-between gap-3'>
                <div className='flex flex-wrap items-center gap-2'>
                    {pills.map((pill) => (
                        <button
                            key={pill.key}
                            type='button'
                            onClick={() => go({ [pill.key]: '' })}
                            className='inline-flex h-8 animate-rise-in items-center gap-1.5 rounded-full bg-navy-soft pr-2 pl-3 text-sm font-medium text-navy transition-colors hover:bg-coral hover:text-white active:scale-95'>
                            {pill.label}
                            <X className='size-3.5' aria-hidden='true' />
                            <span className='sr-only'>Remove filter</span>
                        </button>
                    ))}
                    {active ? (
                        <a
                            href={`${pathname}#directory`}
                            className='ml-1 text-sm font-medium text-coral underline-offset-4 hover:underline'>
                            {labels.clear}
                        </a>
                    ) : null}
                </div>
                <p className='text-sm text-ink-muted' aria-live='polite'>
                    {summary}
                </p>
            </div>

            <div className='relative mt-6'>
                <div
                    aria-hidden='true'
                    className={cn(
                        'pointer-events-none absolute -top-3 right-0 left-0 h-0.5 overflow-hidden transition-opacity',
                        pending ? 'opacity-100' : 'opacity-0'
                    )}>
                    <span className='block h-full w-2/5 animate-progress-indeterminate bg-coral' />
                </div>
                <div aria-busy={pending}>{pending ? <ResultsSkeleton /> : children}</div>
            </div>
        </div>
    );
}
