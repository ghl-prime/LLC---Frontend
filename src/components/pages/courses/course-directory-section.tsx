import Link from 'next/link';

import { ChevronLeft, ChevronRight, LayoutGrid, SearchX } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { Eyebrow, Heading, Text } from '@/components/shared/typography';
import { coursesPage as coursesPageFallback, coursesExplorer as explorerFallback } from '@/content/courses';
import { type CourseListingParams, getCourseCards, getCourseListing, getPageSection } from '@/lib/api';
import { SUBJECT_FALLBACK_IMAGES } from '@/lib/subject-icons';
import { cn } from '@/lib/utils';
import type { ImageAsset } from '@/types';

import { CourseCard } from './course-card';
import { CourseExplorer } from './course-explorer';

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
    const href = (n: number) => `${coursesHref({ ...params, page: n })}#directory`;
    const box =
        'flex h-10 min-w-10 items-center justify-center rounded-[5px] border px-3 text-sm font-medium transition-[background-color,border-color,color,scale] duration-200 active:scale-95';
    return (
        <nav aria-label='Courses pages' className='mt-12 flex flex-wrap items-center justify-center gap-2'>
            {page > 1 ? (
                <Link
                    href={href(page - 1)}
                    rel='prev'
                    className={cn(box, 'gap-1 border-line bg-white text-navy hover:border-navy')}>
                    <ChevronLeft className='size-4' aria-hidden='true' />
                    Previous
                </Link>
            ) : null}
            {numbers.map((n, index) => (
                <span key={n} className='flex items-center gap-2'>
                    {index > 0 && n - (numbers[index - 1] ?? n) > 1 ? (
                        <span aria-hidden='true' className='px-1 text-ink-muted'>
                            …
                        </span>
                    ) : null}
                    <Link
                        href={href(n)}
                        aria-current={n === page ? 'page' : undefined}
                        className={cn(
                            box,
                            n === page
                                ? 'border-navy bg-navy text-white'
                                : 'border-line bg-white text-navy hover:border-coral hover:text-coral'
                        )}>
                        {n}
                    </Link>
                </span>
            ))}
            {page < totalPages ? (
                <Link
                    href={href(page + 1)}
                    rel='next'
                    className={cn(box, 'gap-1 border-coral bg-coral text-white hover:border-navy hover:bg-navy')}>
                    Next
                    <ChevronRight className='size-4' aria-hidden='true' />
                </Link>
            ) : null}
        </nav>
    );
}

/**
 * Course finder: filter rail + grid/list results, all driven by the URL (`?q=&category=&level=&sort=&page=`) and
 * rendered on the server. Courses without a photo borrow one from their subject.
 */
export async function CourseDirectorySection({ params }: { params: CourseListingParams }) {
    const [coursesPage, copy, listing, cards] = await Promise.all([
        getPageSection('courses', 'coursesPage', coursesPageFallback),
        getPageSection('courses', 'coursesExplorer', explorerFallback),
        getCourseListing(params),
        getCourseCards()
    ]);

    const subjectImages = new Map<string, ImageAsset>(Object.entries(SUBJECT_FALLBACK_IMAGES));
    for (const card of cards) {
        if (card.image && card.category && !subjectImages.has(card.category))
            subjectImages.set(card.category, card.image);
    }

    const first = (listing.page - 1) * listing.pageSize + 1;
    const last = first + listing.items.length - 1;
    const filters = { q: params.q, category: params.category, level: params.level, sort: params.sort };
    const summary =
        listing.total > 0
            ? `Showing ${first}–${last} of ${listing.total} ${listing.total === 1 ? 'course' : 'courses'}`
            : 'No courses found';
    // A new key per result set replays the staggered entrance after every filter change.
    const showFeatured = !params.q && !params.category && !params.level && !params.sort && listing.page === 1;
    const resultsKey = [params.q, params.category, params.level, params.sort, listing.page].join('|');

    return (
        <section id='directory' className='scroll-mt-24 bg-surface-soft py-16 lg:py-24'>
            <Container>
                <div className='mb-8'>
                    <Reveal>
                        <Eyebrow className='inline-flex w-fit items-center gap-2 rounded-[5px] bg-white px-3 py-1.5 shadow-sm'>
                            <LayoutGrid className='size-4' aria-hidden='true' />
                            {copy.directoryEyebrow}
                        </Eyebrow>
                    </Reveal>
                    <Reveal delay={stagger(1)}>
                        <Heading variant='h2' tone='ink' className='mt-4'>
                            {copy.directoryTitle}
                        </Heading>
                    </Reveal>
                    <Reveal delay={stagger(2)}>
                        <Text className='mt-2 max-w-[520px]'>{copy.directoryIntro}</Text>
                    </Reveal>
                </div>
                <CourseExplorer
                    q={params.q ?? ''}
                    category={params.category ?? ''}
                    level={params.level ?? ''}
                    sort={params.sort ?? ''}
                    categories={listing.categories}
                    levels={listing.levels}
                    placeholder={coursesPage.searchPlaceholder}
                    searchLabel={coursesPage.searchLabel}
                    labels={copy.filters}
                    summary={summary}>
                    {listing.items.length > 0 ? (
                        <ul
                            key={resultsKey}
                            className='grid grid-cols-1 gap-5 group-data-[view=list]/explorer:grid-cols-1 group-data-[view=list]/explorer:gap-3 sm:grid-cols-2 lg:grid-cols-4'>
                            {listing.items.map((course, index) => (
                                <CourseCard
                                    key={course.slug}
                                    course={course}
                                    index={index}
                                    cta={copy.cardCta}
                                    fallbackImage={subjectImages.get(course.category)}
                                    featured={showFeatured && index < 2}
                                    featuredLabel={copy.featuredLabel}
                                />
                            ))}
                        </ul>
                    ) : (
                        <div className='flex animate-rise-in flex-col items-center rounded-[5px] border border-dashed border-line bg-white px-6 py-16 text-center'>
                            <span className='flex size-14 items-center justify-center rounded-full bg-coral-soft text-coral'>
                                <SearchX className='size-6' aria-hidden='true' />
                            </span>
                            <p className='mt-5 font-poppins text-lg font-semibold text-navy'>{copy.emptyTitle}</p>
                            <p className='mt-2 max-w-[360px] text-sm text-ink-muted'>{copy.emptyText}</p>
                            <Link
                                href='/courses#directory'
                                className='btn-premium mt-6 inline-flex h-11 items-center rounded-[5px] bg-coral px-5 text-sm font-semibold text-white'>
                                {copy.filters.clear}
                            </Link>
                        </div>
                    )}
                    <Pagination params={filters} page={listing.page} totalPages={listing.totalPages} />
                </CourseExplorer>
            </Container>
        </section>
    );
}
