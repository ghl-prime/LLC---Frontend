import { z } from 'zod';

import { courses as staticCourses } from '@/content/courses';
import type { Course, CourseTab } from '@/types';

import { apiGet } from './client';
import { TAGS, assetUrl } from './config';
import { courseCardSchema, courseSchema } from './schemas';
import type { ApiCourse, ApiCourseCard } from './types';

const PAGE_LIMIT = 200;
const MAX_PAGES = 5;

function toCourse(api: ApiCourseCard | ApiCourse): Course {
    const image = api.image ? { src: assetUrl(api.image.src), alt: api.image.alt || api.title } : undefined;
    const full = 'tabs' in api ? api : undefined;
    // The seed has no banner for the one course that has a dedicated photo on the live site: keep the static one.
    const staticHero = staticCourses.find((course) => course.slug === api.slug)?.heroImage;
    const heroImage = full?.heroImage ? { src: assetUrl(full.heroImage.src), alt: full.heroImage.alt } : staticHero;
    const tabs: ReadonlyArray<CourseTab> | undefined =
        full && full.tabs.length > 0
            ? full.tabs.map((tab) => ({ label: tab.label, sections: tab.sections }))
            : undefined;
    return {
        slug: api.slug,
        title: api.title,
        directoryTitle: api.directoryTitle,
        category: api.category,
        image,
        description: api.description,
        duration: api.duration,
        highlights: api.highlights,
        curriculum: full?.curriculum ?? [],
        facts: full?.facts,
        fees: api.fees,
        directoryOrder: api.directoryOrder,
        featuredOrder: api.featuredOrder,
        tabs,
        heroImage,
        level: api.level
    };
}

/** Every published course as a card-level record (no tab bodies). One cached request; static list when offline. */
export async function getCourseCards(): Promise<ReadonlyArray<Course>> {
    const all: Course[] = [];
    for (let page = 1; page <= MAX_PAGES; page += 1) {
        const result = await apiGet('/courses', z.array(courseCardSchema), {
            tags: [TAGS.courses],
            query: { limit: PAGE_LIMIT, page }
        });
        if (!result.ok) return all.length > 0 ? all : staticCourses;
        all.push(...result.data.map(toCourse));
        if (page >= (result.meta?.totalPages ?? 1)) break;
    }
    return all.length > 0 ? all : staticCourses;
}

/** Courses of the Courses-page directory, in the dashboard's order. */
export async function getDirectoryCourses(): Promise<ReadonlyArray<Course>> {
    const cards = await getCourseCards();
    return cards
        .filter((course): course is Course & { directoryOrder: number } => course.directoryOrder !== undefined)
        .toSorted((a, b) => a.directoryOrder - b.directoryOrder);
}

/** Slug → course lookup for the Home marquee rows. */
export async function getCourseMap(): Promise<ReadonlyMap<string, Course>> {
    const cards = await getCourseCards();
    return new Map(cards.map((course) => [course.slug, course]));
}

export type CourseLookup = { status: 'found'; course: Course } | { status: 'not-found' } | { status: 'unavailable' };

/** One course with its tabs. A 404 from the API is authoritative; an unreachable API falls back to static content. */
export async function getCourse(slug: string): Promise<CourseLookup> {
    const result = await apiGet(`/courses/${encodeURIComponent(slug)}`, courseSchema, { tags: [TAGS.courses] });
    if (result.ok) return { status: 'found', course: toCourse(result.data) };
    if (result.reason === 'not-found') return { status: 'not-found' };
    const fallback = staticCourses.find((course) => course.slug === slug);
    return fallback ? { status: 'found', course: fallback } : { status: 'unavailable' };
}

/** Slugs to prerender at build time (the rest render on first request and are then cached). */
export async function getCourseSlugs(): Promise<ReadonlyArray<string>> {
    return (await getCourseCards()).map((course) => course.slug);
}

/* ------------------------------------------------------------------ */
/*  Courses listing (search / category / level / page)                 */
/* ------------------------------------------------------------------ */

export const COURSES_PAGE_SIZE = 24;

export interface CourseListingParams {
    q?: string;
    category?: string;
    level?: string;
    sort?: string;
    page?: number;
}

export interface CourseListing {
    items: ReadonlyArray<Course>;
    total: number;
    page: number;
    totalPages: number;
    pageSize: number;
    categories: ReadonlyArray<{ name: string; count: number }>;
    levels: ReadonlyArray<{ name: string; count: number }>;
}

const normalise = (value: string): string =>
    value
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, ' ')
        .trim();

function facets(courses: ReadonlyArray<Course>, pick: (course: Course) => string | undefined) {
    const counts = new Map<string, number>();
    for (const course of courses) {
        const value = pick(course);
        if (value) counts.set(value, (counts.get(value) ?? 0) + 1);
    }
    return [...counts].map(([name, count]) => ({ name, count })).toSorted((a, b) => a.name.localeCompare(b.name));
}

/**
 * The Courses-page directory, filtered and paginated on the server. The backend list endpoint (one cached request)
 * supports search/category/page but not level or sort, so every filter is applied here to keep results consistent;
 * facet counts follow the other active filters.
 */
export async function getCourseListing(params: CourseListingParams): Promise<CourseListing> {
    const directory = await getDirectoryCourses();
    const terms = normalise(params.q ?? '')
        .split(' ')
        .filter(Boolean);
    const matchesQuery = (course: Course) => {
        if (terms.length === 0) return true;
        const haystack = normalise(
            `${course.title} ${course.directoryTitle ?? ''} ${course.category} ${course.level ?? ''}`
        );
        return terms.every((term) => haystack.includes(term));
    };
    const byQuery = directory.filter(matchesQuery);
    const byCategory = (course: Course) => !params.category || course.category === params.category;
    const byLevel = (course: Course) => !params.level || course.level === params.level;

    let filtered = byQuery.filter((course) => byCategory(course) && byLevel(course));
    if (params.sort === 'az') {
        filtered = filtered.toSorted((a, b) =>
            (a.directoryTitle ?? a.title).localeCompare(b.directoryTitle ?? b.title)
        );
    }
    const totalPages = Math.max(1, Math.ceil(filtered.length / COURSES_PAGE_SIZE));
    const page = Math.min(Math.max(1, params.page ?? 1), totalPages);
    return {
        items: filtered.slice((page - 1) * COURSES_PAGE_SIZE, page * COURSES_PAGE_SIZE),
        total: filtered.length,
        page,
        totalPages,
        pageSize: COURSES_PAGE_SIZE,
        categories: facets(byQuery.filter(byLevel), (course) => course.category),
        levels: facets(byQuery.filter(byCategory), (course) => course.level)
    };
}

/** Related courses of one course (`/courses/:slug/related`): same category first, then featured. */
export async function getRelatedCourses(slug: string, limit = 3): Promise<ReadonlyArray<Course>> {
    const result = await apiGet(`/courses/${encodeURIComponent(slug)}/related`, z.array(courseCardSchema), {
        tags: [TAGS.courses],
        query: { limit }
    });
    return result.ok ? result.data.map(toCourse) : [];
}
