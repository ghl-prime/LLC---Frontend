import { Fragment, type ReactNode } from 'react';

import Link from 'next/link';

import type { LegalInline, LegalLine } from '@/content/legal';
import { cn } from '@/lib/utils';

function isInternal(href: string) {
    return href.startsWith('/') && !href.startsWith('//');
}

function InlineRun({ run }: { run: LegalInline }) {
    if (typeof run === 'string') return run;

    const { text, bold, href, compact } = run;
    let node: ReactNode = text;

    if (href) {
        const linkClass = 'text-link underline-offset-2 hover:underline';
        node = isInternal(href) ? (
            <Link href={href} className={linkClass}>
                {text}
            </Link>
        ) : (
            <a href={href} className={cn(linkClass, 'break-words')}>
                {text}
            </a>
        );
    }
    if (bold) node = <strong className='font-bold'>{node}</strong>;
    if (compact) node = <span className='type-body'>{node}</span>;
    return node;
}

/** Inline content of one line (plain text and bold/link runs). */
export function LegalInlineContent({ content }: { content: LegalLine }) {
    const runs = typeof content === 'string' ? [content] : content;
    return (
        <>
            {runs.map((run, index) => (
                <InlineRun key={index} run={run} />
            ))}
        </>
    );
}

/** Several lines separated by line breaks, as in the live paragraphs. */
export function LegalLines({ lines }: { lines: LegalLine[] }) {
    return (
        <>
            {lines.map((line, index) => (
                <Fragment key={index}>
                    {index > 0 ? <br /> : null}
                    <LegalInlineContent content={line} />
                </Fragment>
            ))}
        </>
    );
}
