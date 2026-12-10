import type { ReactNode } from 'react';

import Link from 'next/link';

import { cn } from '@/lib/utils';

/** `**bold**`, `[text](href)` and `\n` → inline React nodes. */
function renderInline(text: string, keyPrefix: string): ReactNode[] {
    const nodes: ReactNode[] = [];
    const pattern = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)|\n/g;
    let last = 0;
    let index = 0;
    for (const match of text.matchAll(pattern)) {
        const start = match.index;
        if (start > last) nodes.push(text.slice(last, start));
        const key = `${keyPrefix}-${index++}`;
        const [whole, bold, linkText, href] = match;
        if (whole === '\n') {
            nodes.push(<br key={key} />);
        } else if (bold !== undefined) {
            nodes.push(
                <strong key={key} className='font-semibold'>
                    {renderInline(bold, key)}
                </strong>
            );
        } else if (linkText !== undefined && href !== undefined) {
            const children = renderInline(linkText, key);
            nodes.push(
                href.startsWith('/') ? (
                    <Link key={key} href={href} className='text-link hover:underline'>
                        {children}
                    </Link>
                ) : (
                    <a
                        key={key}
                        href={href}
                        target='_blank'
                        rel='noopener noreferrer nofollow'
                        className='text-link hover:underline'>
                        {children}
                    </a>
                )
            );
        }
        last = start + whole.length;
    }
    if (last < text.length) nodes.push(text.slice(last));
    return nodes;
}

/**
 * Renders the course-tab markup (see `CourseBlock` in `@/types`): paragraphs, `- `/`+ ` lists and `### ` headings,
 * in the live text-editor style (Poppins 20/33 grey, Astra 3em list indent).
 */
export function CourseRichText({
    content,
    className,
    compact = false
}: {
    content: string;
    className?: string;
    /** Body-size text with tick bullets (redesigned course page). */
    compact?: boolean;
}) {
    const blocks = content.split(/\n{2,}/);
    return (
        <div
            className={cn(
                compact
                    ? 'flex flex-col gap-4 text-[15px] leading-7 text-ink-muted'
                    : 'flex flex-col gap-5 type-lead font-poppins text-ink-muted',
                className
            )}>
            {blocks.map((block, blockIndex) => {
                const key = `b${blockIndex}`;
                const lines = block.split('\n');
                if (lines.every((line) => line.startsWith('- ')) || lines.every((line) => line.startsWith('+ '))) {
                    const ordered = lines[0]?.startsWith('+ ') ?? false;
                    const ListTag = ordered ? 'ol' : 'ul';
                    return (
                        <ListTag
                            key={key}
                            className={cn(
                                compact ? 'flex flex-col gap-2.5' : 'ms-15',
                                !compact && (ordered ? 'list-decimal' : 'list-disc')
                            )}>
                            {lines.map((line, lineIndex) => (
                                <li
                                    key={`${key}-${lineIndex}`}
                                    className={
                                        compact
                                            ? "relative ps-7 before:absolute before:top-[9px] before:left-1 before:size-2.5 before:rounded-full before:border-2 before:border-coral before:content-['']"
                                            : undefined
                                    }>
                                    {renderInline(line.slice(2), `${key}-${lineIndex}`)}
                                </li>
                            ))}
                        </ListTag>
                    );
                }
                if (block.startsWith('### ')) {
                    return (
                        <h3
                            key={key}
                            className={compact ? 'font-poppins text-lg font-semibold text-navy' : 'type-h4 text-ink'}>
                            {renderInline(block.slice(4), key)}
                        </h3>
                    );
                }
                return <p key={key}>{renderInline(block, key)}</p>;
            })}
        </div>
    );
}
