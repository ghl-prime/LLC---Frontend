import Link from 'next/link';

import { Container } from '@/components/layout/container';
import { CourseContactAside } from '@/components/shared/course-contact-aside';
import { coursesPage as coursesPageFallback } from '@/content/courses';
import { type CourseListingParams, getCourseListing, getPageSection } from '@/lib/api';
import { cn } from '@/lib/utils';

import { CourseFilters } from './course-filters';
import { CourseListItem } from './course-list-item';

/** `/courses?q=&category=&level=&sort=&page=` with the empty values dropped. */
export function coursesHref(params: CourseListingParams & { page?: number }): string {
    const search = new URLSearchParams();
    if (params.q) search.set('q', params.q);
    if (params.category) search.set('category', params.category);
    if (params.level) search.set('level', params.level);
    if (params.sort) search.set('sort', params.sort);
    if (params.page && params.page > 1) search.set('page', String(params.page));
    const query = search.toString();
    return query ? `/courses?${query}` : '/courses';
}

function Pagination({ params, page, totalPages }: { params: CourseListingParams; page: number; totalPages: number }) {
    if (totalPages <= 1) return null;
    const numbers = Array.from({ length: totalPages }, (_, index) => index + 1).filter(
        (n) => n === 1 || n === totalPages || Math.abs(n - page) <= 1
    );
    const linkClass =
        'flex h-9 min-w-9 items-center justify-center rounded-sm border border-ink-muted/35 px-2 type-small text-navy transition-colors duration-150 hover:border-navy hover:bg-navy hover:text-white';
    return (
        <nav aria-label='Courses pages' className='mt-6 flex flex-wrap items-center gap-2 px-2.5'>
            {page > 1 ? (
                <Link href={coursesHref({ ...params, page: page - 1 })} rel='prev' className={linkClass}>
                    Previous
                </Link>
            ) : null}
            {numbers.map((n, index) => (
                <span key={n} className='flex items-center gap-2'>
                    {index > 0 && n - (numbers[index - 1] ?? n) > 1 ? <span aria-hidden='true'>…</span> : null}
                    <Link
                        href={coursesHref({ ...params, page: n })}
                        aria-current={n === page ? 'page' : undefined}
                        className={cn(linkClass, n === page && 'border-navy bg-navy text-white')}>
                        {n}
                    </Link>
                </span>
            ))}
            {page < totalPages ? (
                <Link href={coursesHref({ ...params, page: page + 1 })} rel='next' className={linkClass}>
                    Next
                </Link>
            ) : null}
        </nav>
    );
}

/**
 * Live 70/30 row: search, filters and the course list on the left, navy contact card on the right. Like live, the two
 * columns plus the 24px gap overflow the 1160px container by 24px on wide screens; the card is hidden on mobile.
 * Everything is driven by the URL (`?q=&category=&level=&sort=&page=`) and rendered on the server.
 */
export async function CourseDirectorySection({ params }: { params: CourseListingParams }) {
    const [coursesPage, listing] = await Promise.all([
        getPageSection('courses', 'coursesPage', coursesPageFallback),
        getCourseListing(params)
    ]);
    const first = (listing.page - 1) * listing.pageSize + 1;
    const last = first + listing.items.length - 1;
    const filters = { q: params.q, category: params.category, level: params.level, sort: params.sort };

    return (
        <section className='bg-surface py-10 md:pt-20 md:pb-20'>
            <Container>
                <div className='flex flex-col gap-6 md:flex-row md:items-start'>
                    <div className='min-w-0 md:basis-[70%] xl:shrink-0'>
                        <CourseFilters
                            q={params.q ?? ''}
                            category={params.category ?? ''}
                            level={params.level ?? ''}
                            sort={params.sort ?? ''}
                            categories={listing.categories}
                            levels={listing.levels}
                            placeholder={coursesPage.searchPlaceholder}
                            searchLabel={coursesPage.searchLabel}
                            buttonLabel={coursesPage.searchButtonLabel}>
                            <p className='px-2.5 pb-2 type-small text-ink-muted' aria-live='polite'>
                                {listing.total > 0
                                    ? `Showing ${first}-${last} of ${listing.total} ${listing.total === 1 ? 'course' : 'courses'}`
                                    : null}
                            </p>
                            {listing.items.length > 0 ? (
                                <ul className='grid grid-cols-1 md:max-lg:grid-cols-2'>
                                    {listing.items.map((course) => (
                                        <CourseListItem key={course.slug} course={course} />
                                    ))}
                                </ul>
                            ) : (
                                <div className='flex flex-col items-start gap-3 px-2.5 py-4'>
                                    <p className='type-body text-ink-muted'>{coursesPage.emptyState}</p>
                                    <Link href='/courses' className='type-small text-navy underline hover:text-coral'>
                                        Clear filters
                                    </Link>
                                </div>
                            )}
                            <Pagination params={filters} page={listing.page} totalPages={listing.totalPages} />
                        </CourseFilters>
                    </div>
                    <CourseContactAside className='hidden md:flex md:basis-[30%] xl:shrink-0' />
                </div>
            </Container>
        </section>
    );
}
