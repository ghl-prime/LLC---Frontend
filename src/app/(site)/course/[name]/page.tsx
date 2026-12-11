import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import {
    CourseBodySection,
    CourseDetailHero,
    RelatedCoursesSection,
    exploreAnchor
} from '@/components/pages/course-detail';
import { CtaBanner } from '@/components/shared';
import { PageJsonLd } from '@/components/shared/json-ld';
import { courseDetailPage as courseDetailPageFallback, courseDetailLayout as layoutFallback } from '@/content/courses';
import {
    buildMetadata,
    courseJsonLd,
    getCourse,
    getCourseSlugs,
    getPageSection,
    getSiteConfig,
    isBuildPhase
} from '@/lib/api';
import { coursePath, getCourseTabs } from '@/lib/courses';
import { NO_INDEX_ROBOTS, SITE_INDEXABLE } from '@/lib/indexing';

interface CoursePageProps {
    params: Promise<{ name: string }>;
}

/** Courses added in the dashboard after the build render on first request and are then cached. */
export const dynamicParams = true;

export async function generateStaticParams(): Promise<Array<{ name: string }>> {
    return (await getCourseSlugs()).map((name) => ({ name }));
}

export async function generateMetadata({ params }: CoursePageProps): Promise<Metadata> {
    const { name } = await params;
    const [lookup, site] = await Promise.all([getCourse(name), getSiteConfig()]);
    if (lookup.status !== 'found') return { robots: SITE_INDEXABLE ? { index: false } : NO_INDEX_ROBOTS };
    const { course } = lookup;

    const description =
        course.description ??
        `${course.title} - ${course.category}. Free, expert guidance from ${site.name} to choose the right course and apply with confidence.`;

    // Image chain: dashboard SEO image (when it is not just the site default) -> course photo -> site default.
    const photo = course.image ?? course.heroImage;
    const ogImage = photo ? { src: photo.src, alt: photo.alt || course.title } : undefined;

    return buildMetadata(
        coursePath(course),
        {
            title: course.title,
            description,
            alternates: { canonical: coursePath(course) },
            openGraph: {
                title: course.title,
                description,
                url: coursePath(course),
                images: ogImage ? [{ url: ogImage.src, alt: ogImage.alt }] : undefined
            }
        },
        { image: ogImage }
    );
}

export default async function CoursePage({ params }: CoursePageProps) {
    const { name } = await params;
    const [lookup, detail, layout] = await Promise.all([
        getCourse(name),
        getPageSection('course-detail', 'courseDetailPage', courseDetailPageFallback),
        getPageSection('course-detail', 'courseDetailLayout', layoutFallback)
    ]);
    if (lookup.status === 'not-found') notFound();
    if (lookup.status === 'unavailable') {
        // Never fail (or cache a 404 for) a build because the API is offline; at runtime show the error page.
        if (isBuildPhase) notFound();
        throw new Error(`Course "${name}" is temporarily unavailable`);
    }
    const { course } = lookup;
    const tabs = getCourseTabs(course, detail.fallbackTabs);

    return (
        <>
            <CourseDetailHero
                course={course}
                image={course.heroImage ?? course.image ?? detail.hero.image}
                applyCta={detail.applyCta}
                exploreHref={exploreAnchor(tabs)}
                exploreLabel={layout.exploreLabel}
            />
            <CourseBodySection course={course} tabs={tabs} />
            <RelatedCoursesSection slug={course.slug} title={layout.relatedTitle} />
            <CtaBanner />
            <PageJsonLd
                path={coursePath(course)}
                fallback={courseJsonLd(course)}
                breadcrumb={[
                    { name: 'Courses', path: '/courses' },
                    { name: course.title, path: coursePath(course) }
                ]}
            />
        </>
    );
}
