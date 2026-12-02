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
