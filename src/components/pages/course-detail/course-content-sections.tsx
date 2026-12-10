import { type ReactNode, createElement } from 'react';

import { BadgeCheck, BookOpen, Briefcase, ChevronDown, ClipboardCheck, Info, ListChecks } from 'lucide-react';

import { Reveal } from '@/components/motion';
import { cn } from '@/lib/utils';
import type { CourseBlock, CourseTab } from '@/types';

import { CourseRichText } from './course-rich-text';

type ChipBlock = Extract<CourseBlock, { type: 'chip' }>;
type AccordionBlock = Extract<CourseBlock, { type: 'accordion' }>;
type Group =
    | { kind: 'heading'; text: string }
    | { kind: 'text'; content: string }
    | { kind: 'chips'; chips: ChipBlock[] }
    | { kind: 'accordions'; items: AccordionBlock[] };

/** Slug for a section anchor ("Entry Requirements" → "entry-requirements"). */
export const sectionId = (label: string) =>
    label
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');

/** Icon for a section by its label. */
function sectionIcon(label: string) {
    if (/about|overview/i.test(label)) return Info;
    if (/fact/i.test(label)) return ListChecks;
    if (/module|unit|curriculum/i.test(label)) return BookOpen;
    if (/entry|require/i.test(label)) return ClipboardCheck;
    if (/career|progress/i.test(label)) return Briefcase;
    return BadgeCheck;
}

/** Runs of chips and of accordions are grouped so they render as one grid / one stack. */
function group(blocks: ReadonlyArray<CourseBlock>): Group[] {
    const groups: Group[] = [];
    for (const block of blocks) {
        const previous = groups.at(-1);
        if (block.type === 'chip') {
            if (previous?.kind === 'chips') previous.chips.push(block);
            else groups.push({ kind: 'chips', chips: [block] });
        } else if (block.type === 'accordion') {
            if (previous?.kind === 'accordions') previous.items.push(block);
            else groups.push({ kind: 'accordions', items: [block] });
        } else if (block.type === 'heading') {
            groups.push({ kind: 'heading', text: block.text });
        } else {
            groups.push({ kind: 'text', content: block.content });
        }
    }
    return groups;
}

/** Year / level accordions (a real sequence, so each is numbered). The first one starts open. */
function Accordions({ items }: { items: ReadonlyArray<AccordionBlock> }) {
    return (
        <div className='flex flex-col gap-3'>
            {items.map((item, index) => (
                <details
                    key={item.title}
                    open={index === 0}
                    className='group/acc overflow-hidden rounded-[5px] border border-line bg-white transition-[border-color,box-shadow] duration-300 open:border-navy/25 open:shadow-[0_18px_40px_-28px_rgba(32,50,106,0.5)]'>
                    <summary className='flex cursor-pointer list-none items-center gap-4 p-4 transition-colors hover:bg-surface-soft sm:p-5 [&::-webkit-details-marker]:hidden'>
                        <span className='flex size-10 shrink-0 items-center justify-center rounded-[5px] bg-navy-soft font-poppins text-sm font-semibold text-navy transition-colors group-open/acc:bg-coral group-open/acc:text-white'>
                            {String(index + 1).padStart(2, '0')}
                        </span>
                        <span className='flex-1 font-poppins text-base font-semibold text-navy'>{item.title}</span>
                        <ChevronDown
                            className='size-5 shrink-0 text-ink-muted transition-transform duration-300 group-open/acc:rotate-180 group-open/acc:text-coral'
                            aria-hidden='true'
                        />
                    </summary>
                    {item.content ? (
                        <div className='border-t border-line px-5 pt-4 pb-6 sm:ps-[76px]'>
                            <CourseRichText compact content={item.content} />
                        </div>
                    ) : null}
                </details>
            ))}
        </div>
    );
}

function Chips({ chips }: { chips: ReadonlyArray<ChipBlock> }) {
    return (
        <ul className='grid gap-3 sm:grid-cols-2'>
            {chips.map((chip) => (
                <li
                    key={chip.text}
                    className='group/chip flex items-center gap-3 rounded-[5px] border border-line bg-surface-soft px-4 py-3 text-sm font-medium text-navy transition-[border-color,background-color,translate] duration-200 hover:-translate-y-0.5 hover:border-coral hover:bg-white'>
                    <span className='flex size-8 shrink-0 items-center justify-center rounded-full bg-white text-coral shadow-sm transition-colors group-hover/chip:bg-coral group-hover/chip:text-white'>
                        <BadgeCheck className='size-4' aria-hidden='true' />
                    </span>
                    {chip.text}
                </li>
            ))}
        </ul>
    );
}

/**
 * One course tab as an anchored card: small coral label (the tab name), the tab's first heading as the card title,
 * then its text, chip grids and accordions.
 */
function SectionCard({ tab }: { tab: CourseTab }) {
    const groups = tab.sections.flatMap((blocks) => group(blocks));
    const titleIndex = groups.findIndex((item) => item.kind === 'heading');
    const title = titleIndex === 0 && groups[0]?.kind === 'heading' ? groups[0].text : tab.label;
    const body = titleIndex === 0 ? groups.slice(1) : groups;

    return (
        <Reveal as='section' className='scroll-mt-[96px]'>
            <div
                id={sectionId(tab.label)}
                className='scroll-mt-[96px] rounded-[5px] border border-line bg-white p-6 shadow-[0_24px_48px_-40px_rgba(32,50,106,0.5)] sm:p-8'>
                <p className='flex items-center gap-2 text-sm font-semibold text-coral'>
                    {createElement(sectionIcon(tab.label), { className: 'size-4', 'aria-hidden': true })}
                    {tab.label}
                </p>
                <h2 className='mt-2 font-poppins text-2xl leading-snug font-semibold text-navy'>{title}</h2>
                <div className='mt-5 flex flex-col gap-5'>
                    {body.map((item, index): ReactNode => {
                        switch (item.kind) {
                            case 'heading':
                                return (
                                    <h3
                                        key={index}
                                        className={cn(
                                            'font-poppins text-lg font-semibold text-navy',
                                            index > 0 && 'mt-2'
                                        )}>
                                        {item.text}
                                    </h3>
                                );
                            case 'text':
                                return <CourseRichText key={index} compact content={item.content} />;
                            case 'chips':
                                return <Chips key={index} chips={item.chips} />;
                            case 'accordions':
                                return <Accordions key={index} items={item.items} />;
                        }
                    })}
                </div>
            </div>
        </Reveal>
    );
}

/** Every course tab stacked as cards (the sticky section nav links to them). */
export function CourseContentSections({ tabs }: { tabs: ReadonlyArray<CourseTab> }) {
    return (
        <div className='flex flex-col gap-6'>
            {tabs.map((tab) => (
                <SectionCard key={tab.label} tab={tab} />
            ))}
        </div>
    );
}
