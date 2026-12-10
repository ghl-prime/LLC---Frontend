import Link from 'next/link';

import { ChevronLeft, ChevronRight } from 'lucide-react';

import type { BlogPageLink } from '@/content/blog';
import { cn } from '@/lib/utils';

const box =
    'flex h-11 min-w-11 items-center justify-center rounded-full px-3 text-sm font-semibold tabular-nums transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-coral focus-visible:outline-none';

function PageAnchor({
    href,
    label,
    className,
    children
}: {
    href: string;
    label: string;
    className: string;
    children: React.ReactNode;
}) {
    return href.startsWith('http') ? (
        <a href={href} target='_blank' rel='noopener noreferrer' aria-label={label} className={className}>
            {children}
        </a>
    ) : (
        <Link href={href} aria-label={label} className={className}>
            {children}
        </Link>
    );
}

/**
 * Numbered pagination with previous / next. API pages are internal routes (`/blog/page/N`); the static fallback
 * links to the live archive.
 */
export function BlogPagination({ links }: { links: ReadonlyArray<BlogPageLink> }) {
    if (links.length === 0) return null;
    const index = links.findIndex((link) => link.current);
    const prev = links[index - 1]?.href ? links[index - 1] : undefined;
    const next = links[index + 1]?.href ? links[index + 1] : undefined;
    const idle = 'border border-line bg-white text-navy hover:border-navy hover:bg-navy hover:text-white';

    return (
        <nav aria-label='Blog pagination' className='mt-16 flex items-center justify-center gap-2'>
            {prev?.href ? (
                <PageAnchor href={prev.href} label='Previous page' className={cn(box, idle)}>
                    <ChevronLeft className='size-4' aria-hidden='true' />
                </PageAnchor>
            ) : null}
            {links.map((page, i) =>
                page.ellipsis ? (
                    <span key={`gap-${i}`} aria-hidden='true' className='px-1 text-ink-muted'>
                        {page.label}
                    </span>
                ) : page.href ? (
                    <PageAnchor
                        key={page.label}
                        href={page.href}
                        label={`Page ${page.label}`}
                        className={cn(box, idle)}>
                        {page.label}
                    </PageAnchor>
                ) : (
                    <span key={page.label} aria-current='page' className={cn(box, 'bg-navy text-white')}>
                        {page.label}
                    </span>
                )
            )}
            {next?.href ? (
                <PageAnchor href={next.href} label='Next page' className={cn(box, idle)}>
                    <ChevronRight className='size-4' aria-hidden='true' />
                </PageAnchor>
            ) : null}
        </nav>
    );
}
