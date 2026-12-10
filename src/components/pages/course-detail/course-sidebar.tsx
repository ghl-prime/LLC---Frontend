import { createElement } from 'react';

import Link from 'next/link';

import {
    ArrowRight,
    CalendarCheck,
    ChevronRight,
    Clock,
    GraduationCap,
    Layers,
    ListChecks,
    Mail,
    MessageCircle,
    Phone,
    Wallet
} from 'lucide-react';

import { getCourseCards, getSiteConfig } from '@/lib/api';
import { SubjectIcon } from '@/lib/subject-icons';
import { cn } from '@/lib/utils';
import type { Course, CourseTab } from '@/types';

/** "Label: value" lines of the Quick facts tab (plus the dashboard facts and fees), de-duplicated by label. */
export function courseFacts(course: Course, factsTab?: CourseTab): Array<{ label: string; value: string }> {
    const rows: Array<{ label: string; value: string }> = [];
    const add = (label: string, value: string) => {
        if (!value.trim() || rows.some((row) => row.label.toLowerCase() === label.toLowerCase())) return;
        rows.push({ label: label.trim(), value: value.trim() });
    };
    if (course.category) add('Subject', course.category);
    if (course.level) add('Study level', course.level);
    for (const blocks of factsTab?.sections ?? []) {
        for (const block of blocks) {
            if (block.type !== 'text') continue;
            for (const line of block.content.split('\n')) {
                const match = /^[-+]?\s*\**([^:*]{2,40})\**:\s*(.+)$/.exec(line.trim());
                if (match?.[1] && match[2]) add(match[1], match[2].replace(/\*\*/g, ''));
            }
        }
    }
    for (const fact of course.facts ?? []) add(fact.label, fact.value);
    if (course.duration) add('Duration', course.duration);
    for (const fee of course.fees ?? []) add(fee.label, fee.value);
    return rows;
}

function factIcon(label: string) {
    if (/duration|length|year/i.test(label)) return Clock;
    if (/level/i.test(label)) return GraduationCap;
    if (/subject|categor/i.test(label)) return Layers;
    if (/fee|cost|price|tuition/i.test(label)) return Wallet;
    if (/start|intake|date/i.test(label)) return CalendarCheck;
    return ListChecks;
}

interface CourseSidebarProps {
    course: Course;
    facts: ReadonlyArray<{ label: string; value: string }>;
    copy: {
        factsTitle: string;
        apply: { label: string; href: string };
        advice: { label: string; href: string };
        helpTitle: string;
        helpText: string;
        otherTitle: string;
        currentLabel: string;
        allCourses: string;
    };
}

/** Sticky sidebar: navy key-facts card with the two actions, a contact card, then other subjects to explore. */
export async function CourseSidebar({ course, facts, copy }: CourseSidebarProps) {
    const [site, cards] = await Promise.all([getSiteConfig(), getCourseCards()]);
    const counts = new Map<string, number>();
    for (const card of cards) if (card.category) counts.set(card.category, (counts.get(card.category) ?? 0) + 1);
    const subjects = [...counts.entries()].toSorted((a, b) => a[0].localeCompare(b[0]));
    const phone = site.phones[0];

    return (
        <aside className='flex flex-col gap-6 lg:sticky lg:top-[96px] lg:self-start'>
            <div className='overflow-hidden rounded-[5px] bg-navy-dark text-white shadow-[0_30px_60px_-30px_rgba(32,50,106,0.7)]'>
                <div className='border-b border-white/10 bg-navy px-6 py-5'>
                    <p className='text-xs font-semibold text-coral'>Course summary</p>
                    <p className='mt-1 font-poppins text-xl font-semibold'>{copy.factsTitle}</p>
                </div>
                <dl className='divide-y divide-white/10 px-6'>
                    {facts.map((fact) => {
                        return (
                            <div key={fact.label} className='flex items-start justify-between gap-4 py-3.5'>
                                <dt className='flex shrink-0 items-center gap-2 text-sm text-white/65'>
                                    {createElement(factIcon(fact.label), {
                                        className: 'size-4 text-coral',
                                        'aria-hidden': true
                                    })}
                                    {fact.label}
                                </dt>
                                <dd className='text-right text-sm font-semibold'>{fact.value}</dd>
                            </div>
                        );
                    })}
                </dl>
                <div className='flex flex-col gap-2.5 p-6 pt-3'>
                    <Link
                        href={copy.apply.href}
                        className='btn-premium inline-flex h-12 items-center justify-center gap-2 rounded-[5px] bg-coral text-sm font-semibold text-white [--btn-fill:var(--color-surface)] hover:text-navy'>
                        {copy.apply.label}
                        <ArrowRight className='size-4' aria-hidden='true' />
                    </Link>
                    <Link
                        href={copy.advice.href}
                        className='inline-flex h-12 items-center justify-center gap-2 rounded-[5px] border border-white/25 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-navy active:scale-[0.98]'>
                        <MessageCircle className='size-4' aria-hidden='true' />
                        {copy.advice.label}
                    </Link>
                </div>
            </div>

            <div className='rounded-[5px] border border-line bg-white p-6'>
                <p className='font-poppins text-lg font-semibold text-navy'>{copy.helpTitle}</p>
                <p className='mt-2 text-sm leading-relaxed text-ink-muted'>{copy.helpText}</p>
                <div className='mt-4 flex flex-col gap-2.5'>
                    {phone ? (
                        <a
                            href={phone.href}
                            className='group inline-flex items-center gap-3 text-sm font-semibold text-navy transition-colors hover:text-coral'>
                            <span className='flex size-9 items-center justify-center rounded-full bg-coral-soft text-coral transition-[rotate] group-hover:-rotate-12'>
                                <Phone className='size-4' aria-hidden='true' />
                            </span>
                            <span className='tabular-nums'>{phone.display}</span>
                        </a>
                    ) : null}
                    <a
                        href={`mailto:${site.email}`}
                        className='group inline-flex items-center gap-3 text-sm font-semibold break-all text-navy transition-colors hover:text-coral'>
                        <span className='flex size-9 shrink-0 items-center justify-center rounded-full bg-navy-soft text-navy transition-[rotate] group-hover:-rotate-12'>
                            <Mail className='size-4' aria-hidden='true' />
                        </span>
                        {site.email}
                    </a>
                </div>
            </div>

            <div className='rounded-[5px] border border-line bg-white p-6'>
                <p className='font-poppins text-lg font-semibold text-navy'>{copy.otherTitle}</p>
                <ul className='mt-3 flex flex-col'>
                    {subjects.map(([name, count]) => {
                        const current = name === course.category;
                        return (
                            <li key={name}>
                                <Link
                                    href={`/courses?${new URLSearchParams({ category: name })}#directory`}
                                    aria-current={current ? 'true' : undefined}
                                    className={cn(
                                        'group flex items-center gap-3 rounded-[5px] px-3 py-2.5 text-sm transition-[background-color,color,padding] duration-200',
                                        current
                                            ? 'bg-coral-soft font-semibold text-navy'
                                            : 'text-ink hover:bg-surface-soft hover:pl-4 hover:text-navy'
                                    )}>
                                    <SubjectIcon
                                        subject={name}
                                        className={cn('size-4 shrink-0', current ? 'text-coral' : 'text-ink-muted')}
                                    />
                                    <span className='min-w-0 flex-1 truncate'>{name}</span>
                                    {current ? (
                                        <span className='rounded-full bg-coral px-2 py-0.5 text-[10px] font-semibold text-white'>
                                            {copy.currentLabel}
                                        </span>
                                    ) : (
                                        <span className='text-xs text-ink-muted tabular-nums'>{count}</span>
                                    )}
                                    <ChevronRight
                                        className='size-4 shrink-0 text-ink-muted transition-transform group-hover:translate-x-0.5'
                                        aria-hidden='true'
                                    />
                                </Link>
                            </li>
                        );
                    })}
                </ul>
                <Link
                    href='/courses'
                    className='mt-3 flex items-center justify-between border-t border-line pt-4 text-sm font-semibold text-coral'>
                    {copy.allCourses}
                    <ArrowRight className='size-4' aria-hidden='true' />
                </Link>
            </div>
        </aside>
    );
}
