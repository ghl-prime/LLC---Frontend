import { courseDetailPage, courses } from '@/content/courses';
import type { Course, CourseBlock, CourseTab, ImageAsset } from '@/types';

export function getAllCourses(): ReadonlyArray<Course> {
    return courses;
}

export function getCourseBySlug(slug: string): Course | undefined {
    return courses.find((course) => course.slug === slug);
}

/** Courses in the order of the Courses-page directory. */
export function getDirectoryCourses(): ReadonlyArray<Course> {
    return courses
        .filter((course): course is Course & { directoryOrder: number } => course.directoryOrder !== undefined)
        .toSorted((a, b) => a.directoryOrder - b.directoryOrder);
}

/** The six courses featured on Home, in display order. */
export function getFeaturedCourses(): ReadonlyArray<Course> {
    return courses
        .filter((course): course is Course & { featuredOrder: number } => course.featuredOrder !== undefined)
        .toSorted((a, b) => a.featuredOrder - b.featuredOrder);
}

/**
 * Related courses for the detail page: same category first, then featured courses, excluding the current one.
 */
export function getRelatedCourses(course: Course, limit = 3): ReadonlyArray<Course> {
    const sameCategory = courses.filter((c) => c.slug !== course.slug && c.category === course.category);
    const featured = getFeaturedCourses().filter((c) => c.slug !== course.slug);
    const seen = new Set<string>();
    const result: Course[] = [];
    for (const candidate of [...sameCategory.filter((c) => c.image), ...featured, ...sameCategory]) {
        if (seen.has(candidate.slug)) continue;
        seen.add(candidate.slug);
        result.push(candidate);
        if (result.length === limit) break;
    }
    return result;
}

export function coursePath(course: Pick<Course, 'slug'>): string {
    return `/course/${course.slug}`;
}

/**
 * Detail-page tabs: the live page's tabs when imported, otherwise a graceful About / Quick facts pair built from the
 * data we have (same headings as the live template).
 */
export function getCourseTabs(
    course: Course,
    labels: typeof courseDetailPage.fallbackTabs = courseDetailPage.fallbackTabs
): ReadonlyArray<CourseTab> {
    if (course.tabs && course.tabs.length > 0) return course.tabs;
    const about: CourseBlock[] = [{ type: 'heading', text: course.title }];
    if (course.description) about.push({ type: 'text', content: course.description });
    const tabs: CourseTab[] = [{ label: labels.about, sections: [about] }];
    if (course.duration) {
        tabs.push({
            label: labels.quickFacts,
            sections: [
                [
                    { type: 'heading', text: labels.quickFactsTitle },
                    { type: 'text', content: `${labels.durationLabel}: ${course.duration}` }
                ]
            ]
        });
    }
    return tabs;
}

/** Detail-page banner photo. */
export function getCourseHeroImage(course: Course): ImageAsset {
    return course.heroImage ?? courseDetailPage.hero.image;
}
