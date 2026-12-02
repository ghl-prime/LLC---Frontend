import Link from 'next/link';

import { Text } from '@/components/shared/typography';
import type { BlogPageLink } from '@/content/blog';

/**
 * Live pagination row: plain centred numbers 10px apart, the current page in dark text, the others in link blue.
 * Pages of the API listing are internal routes (`/blog/page/N`); the static fallback links to the live archive.
 */
export function BlogPagination({ links }: { links: ReadonlyArray<BlogPageLink> }) {
    if (links.length === 0) return null;
    return (
        <nav aria-label='Blog pagination' className='mt-[25px] text-center'>
            <Text as='div' variant='body' tone='text' className='inline-flex items-center gap-2.5 tabular-nums'>
                {links.map((page) => {
                    if (page.ellipsis) {
                        return (
                            <span key={page.label} aria-hidden='true'>
                                {page.label}
                            </span>
                        );
                    }
                    if (page.href) {
                        const linkClass = 'text-link transition-colors duration-150 hover:text-coral';
                        return page.href.startsWith('http') ? (
                            <a
                                key={page.label}
                                href={page.href}
                                target='_blank'
                                rel='noopener noreferrer'
                                aria-label={`Page ${page.label}`}
                                className={linkClass}>
                                {page.label}
                            </a>
                        ) : (
                            <Link
                                key={page.label}
                                href={page.href}
                                aria-label={`Page ${page.label}`}
                                className={linkClass}>
                                {page.label}
                            </Link>
                        );
                    }
                    return (
                        <span key={page.label} aria-current={page.current ? 'page' : undefined}>
                            {page.label}
                        </span>
                    );
                })}
            </Text>
        </nav>
    );
}
