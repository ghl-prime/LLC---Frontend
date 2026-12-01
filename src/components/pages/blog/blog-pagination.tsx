import { Text } from '@/components/shared/typography';
import { blogPagination } from '@/content/blog';

/**
 * Live pagination row: plain centred numbers 10px apart, the current page in dark text, the others in link blue.
 * Older pages only exist on the live blog, so those numbers open the live archive in a new tab.
 */
export function BlogPagination() {
    return (
        <nav aria-label='Blog pagination' className='mt-[25px] text-center'>
            <Text as='div' variant='body' tone='text' className='inline-flex items-center gap-2.5 tabular-nums'>
                {blogPagination.map((page) => {
                    if (page.ellipsis) {
                        return (
                            <span key={page.label} aria-hidden='true'>
                                {page.label}
                            </span>
                        );
                    }
                    if (page.href) {
                        return (
                            <a
                                key={page.label}
                                href={page.href}
                                target='_blank'
                                rel='noopener noreferrer'
                                aria-label={`Page ${page.label}`}
                                className='text-link transition-colors duration-150 hover:text-coral'>
                                {page.label}
                            </a>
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
