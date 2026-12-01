import type { ReactNode } from 'react';

import { Heading } from '@/components/shared/typography';
import { cn } from '@/lib/utils';
import type { CourseBlock, CourseTab } from '@/types';

import { CaretDownIcon, CaretUpIcon, CheckCircleIcon } from './course-icons';
import { CourseRichText } from './course-rich-text';

type ChipBlock = Extract<CourseBlock, { type: 'chip' }>;
type Group = { kind: 'block'; block: Exclude<CourseBlock, ChipBlock> } | { kind: 'chips'; chips: ChipBlock[] };

/** Consecutive chips become one two-column grid (the live 47%-wide bordered icon-list boxes). */
function groupBlocks(blocks: ReadonlyArray<CourseBlock>): Group[] {
    const groups: Group[] = [];
    for (const block of blocks) {
        const previous = groups.at(-1);
        if (block.type === 'chip') {
            if (previous?.kind === 'chips') previous.chips.push(block);
            else groups.push({ kind: 'chips', chips: [block] });
        } else {
            groups.push({ kind: 'block', block });
        }
    }
    return groups;
}

function Accordion({ title, content, open }: { title: string; content: string; open: boolean }) {
    return (
        <details open={open} className='group'>
            <summary className='flex cursor-pointer list-none items-center justify-between gap-4 border border-footer-text p-2.5 [&::-webkit-details-marker]:hidden'>
                <span className='type-lead font-medium text-ink'>{title}</span>
                <CaretUpIcon className='hidden h-[15px] w-[9px] shrink-0 text-ink group-open:block' />
                <CaretDownIcon className='h-[15px] w-[9px] shrink-0 text-ink group-open:hidden' />
            </summary>
            {content ? (
                <div className='border border-footer-text p-2.5'>
                    <CourseRichText content={content} className='px-2.5 pt-5 pb-10' />
                </div>
            ) : null}
        </details>
    );
}

function ChipGrid({ chips }: { chips: ReadonlyArray<ChipBlock> }) {
    return (
        <ul className='grid grid-cols-1 items-start gap-y-3 sm:grid-cols-2 sm:gap-x-[6%] sm:gap-y-6'>
            {chips.map((chip) => (
                <li key={chip.text} className='flex items-start gap-2.5 rounded-[6px] border border-footer-text p-3'>
                    <CheckCircleIcon className='mt-[3px] size-5 shrink-0 text-navy' />
                    <span className='type-body-alt text-ink-muted'>{chip.text}</span>
                </li>
            ))}
        </ul>
    );
}

function Blocks({ blocks }: { blocks: ReadonlyArray<CourseBlock> }) {
    let firstAccordion = true;
    return groupBlocks(blocks).map((group, index): ReactNode => {
        if (group.kind === 'chips') {
            return (
                <div key={`chips-${index}`} className='mt-3'>
                    <ChipGrid chips={group.chips} />
                </div>
            );
        }
        const { block } = group;
        switch (block.type) {
            case 'heading':
                return (
                    <Heading key={`h-${index}`} variant='h2-sm' tone='navy' className={cn(index > 0 && 'mt-6')}>
                        {block.text}
                    </Heading>
                );
            case 'text':
                return (
                    <CourseRichText
                        key={`t-${index}`}
                        content={block.content}
                        className={cn('border-t border-footer-text pt-3', index > 0 && 'mt-6')}
                    />
                );
            case 'accordion': {
                const open = firstAccordion;
                firstAccordion = false;
                return (
                    <div key={`a-${index}`} className={cn(index > 0 && 'mt-3')}>
                        <Accordion title={block.title} content={block.content} open={open} />
                    </div>
                );
            }
        }
    });
}

/**
 * One live tab panel: the first container is the bordered card (1px #F1F1F1, 12px radius), the following
 * containers (e.g. the career-route boxes) sit below it.
 */
export function CourseTabPanel({ tab }: { tab: CourseTab }) {
    return (
        <div className='flex flex-col gap-6 p-2.5'>
            {tab.sections.map((blocks, index) =>
                index === 0 ? (
                    <div key={index} className='flex flex-col rounded-lg border border-surface-alt p-2.5'>
                        <Blocks blocks={blocks} />
                    </div>
                ) : (
                    <div key={index} className='flex flex-col'>
                        <Blocks blocks={blocks} />
                    </div>
                )
            )}
        </div>
    );
}
