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

const hasContent = (tab: CourseTab): boolean =>
    tab.sections.some((section) =>
        section.some((block) =>
            block.type === 'heading'
                ? false
                : block.type === 'accordion'
                  ? block.title.trim() !== ''
                  : (block.type === 'text' ? block.content : block.text).trim() !== ''
        )
    );

const markup = (rows: ReadonlyArray<{ label: string; value: string }>): string =>
    rows.map((row) => `- **${row.label}:** ${row.value}`).join('\n');

/**
 * Detail-page tabs. The dashboard's own tabs (imported from the live page) come first and keep their order; a tab the
 * course has data for but no tab yet (About from the description + highlights, Quick facts, Fees, Modules) is added next
 * to them, and tabs without any content are dropped so no empty panel is shown.
 */
export function getCourseTabs(
    course: Course,
    labels: typeof courseDetailPage.fallbackTabs = courseDetailPage.fallbackTabs
): ReadonlyArray<CourseTab> {
    const tabs: CourseTab[] = (course.tabs ?? []).filter(hasContent);
    const has = (pattern: RegExp) => tabs.some((tab) => pattern.test(tab.label));
    const insertAfter = (pattern: RegExp, tab: CourseTab) => {
        const index = tabs.findLastIndex((existing) => pattern.test(existing.label));
        tabs.splice(index + 1, 0, tab);
    };

    if (!has(/about|overview/i) && (course.description || (course.highlights?.length ?? 0) > 0)) {
        const about: CourseBlock[] = [{ type: 'heading', text: course.title }];
        if (course.description) about.push({ type: 'text', content: course.description });
        const sections: CourseBlock[][] = [about];
        if (course.highlights.length > 0)
            sections.push(course.highlights.map((text) => ({ type: 'chip' as const, text })));
        tabs.unshift({ label: labels.about, sections });
    }

    if (!has(/fact/i)) {
        const rows = [...(course.facts ?? [])];
        if (rows.length === 0) {
            if (course.duration) rows.push({ label: labels.durationLabel, value: course.duration });
            if (course.level) rows.push({ label: 'Level', value: course.level });
        }
        if (rows.length > 0) {
            insertAfter(/about|overview/i, {
                label: labels.quickFacts,
                sections: [
                    [
                        { type: 'heading', text: labels.quickFactsTitle },
                        { type: 'text', content: markup(rows) }
                    ]
                ]
            });
        }
    }

    if (!has(/fee|tuition/i) && (course.fees?.length ?? 0) > 0) {
        insertAfter(/fact/i, {
            label: 'Fees',
            sections: [
                [
                    { type: 'heading', text: 'Tuition fees' },
                    { type: 'text', content: markup(course.fees ?? []) }
                ]
            ]
        });
    }

    if (!has(/module|curricul|syllabus/i) && course.curriculum.length > 0) {
        const blocks: CourseBlock[] = course.curriculum.map((module) =>
            module.description
                ? { type: 'accordion' as const, title: module.title, content: module.description }
                : { type: 'chip' as const, text: module.title }
        );
        insertAfter(/fee|fact/i, { label: 'Modules', sections: [blocks] });
    }

    return tabs;
}

/** Detail-page banner photo. */
export function getCourseHeroImage(course: Course): ImageAsset {
    return course.heroImage ?? courseDetailPage.hero.image;
}
