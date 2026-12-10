import type { Metadata } from 'next';

import {
    CourseDirectorySection,
    CoursesHelp,
    CoursesHero,
    CoursesPathway,
    CoursesPromo,
    coursesHref
} from '@/components/pages/courses';
import { PageJsonLd } from '@/components/shared/json-ld';
import { coursesPage as coursesPageFallback } from '@/content/courses';
import { type CourseListingParams, buildMetadata, getCourseListing } from '@/lib/api';
import { NO_INDEX_ROBOTS, SITE_INDEXABLE } from '@/lib/indexing';

type SearchParams = Record<string, string | string[] | undefined>;

interface CoursesPageProps {
    searchParams: Promise<SearchParams>;
}

const one = (value: string | string[] | undefined): string | undefined => {
    const text = (Array.isArray(value) ? value[0] : value)?.trim().slice(0, 100);
    return text ? text : undefined;
};

/** URL state of the listing: `?q=&category=&level=&sort=&page=` (anything else is ignored). */
function parseParams(raw: SearchParams): CourseListingParams {
    const page = Number.parseInt(one(raw.page) ?? '1', 10);
    return {
        q: one(raw.q),
        category: one(raw.category),
        level: one(raw.level),
        sort: one(raw.sort) === 'az' ? 'az' : undefined,
        page: Number.isFinite(page) && page > 1 ? page : 1
    };
}

export async function generateMetadata({ searchParams }: CoursesPageProps): Promise<Metadata> {
    const params = parseParams(await searchParams);
    const base = await buildMetadata('/courses', {
        title: 'Courses',
        description: coursesPageFallback.intro.description,
        alternates: { canonical: '/courses' },
        openGraph: { title: 'Courses', description: coursesPageFallback.intro.description, url: '/courses' }
    });

    const filtered = Boolean(params.q || params.category || params.level || params.sort);
    // Searches and filters are thin duplicates of the main list: keep them out of the index, canonical stays /courses.
    if (filtered) return { ...base, robots: SITE_INDEXABLE ? { index: false, follow: true } : NO_INDEX_ROBOTS };

    const listing = await getCourseListing(params);
    if (listing.page === 1 && listing.totalPages === 1) return base;
    // Paginated pages are self-canonical (page 1 stays /courses) and link their neighbours with rel prev/next.
    const here = coursesHref({ page: listing.page });
    return {
        ...base,
        alternates: { ...base.alternates, canonical: here },
        openGraph: base.openGraph ? { ...base.openGraph, url: here } : base.openGraph,
        pagination: {
            previous: listing.page > 1 ? coursesHref({ page: listing.page - 1 }) : null,
            next: listing.page < listing.totalPages ? coursesHref({ page: listing.page + 1 }) : null
        }
    };
}

export default async function CoursesPage({ searchParams }: CoursesPageProps) {
    const raw = await searchParams;
    return (
        <>
            <CoursesHero />
            <CourseDirectorySection params={parseParams(raw)} />
            <CoursesPromo />
            <CoursesPathway />
            <CoursesHelp />
            <PageJsonLd path='/courses' breadcrumb={[{ name: 'Courses', path: '/courses' }]} />
        </>
    );
}
