import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { CourseBodySection } from '@/components/pages/course-detail';
import { CtaBanner, PageHero } from '@/components/shared';
import { PageJsonLd } from '@/components/shared/json-ld';
import { courseDetailPage as courseDetailPageFallback } from '@/content/courses';
import {
    buildMetadata,
    courseJsonLd,
    getCourse,
    getCourseSlugs,
    getPageSection,
    getSiteConfig,
    isBuildPhase
} from '@/lib/api';
import { coursePath } from '@/lib/courses';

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
    if (lookup.status !== 'found') return { robots: { index: false } };
    const { course } = lookup;

    const description =
        course.description ??
        `${course.title} — ${course.category}. Free, expert guidance from ${site.name} to choose the right course and apply with confidence.`;

    return buildMetadata(coursePath(course), {
        title: course.title,
        description,
        alternates: { canonical: coursePath(course) },
        openGraph: {
            title: course.title,
            description,
            url: coursePath(course),
            images: course.image ? [{ url: course.image.src, alt: course.image.alt }] : undefined
        }
    });
}

export default async function CoursePage({ params }: CoursePageProps) {
    const { name } = await params;
    const [lookup, detail] = await Promise.all([
        getCourse(name),
        getPageSection('course-detail', 'courseDetailPage', courseDetailPageFallback)
    ]);
    if (lookup.status === 'not-found') notFound();
    if (lookup.status === 'unavailable') {
        // Never fail (or cache a 404 for) a build because the API is offline; at runtime show the error page.
        if (isBuildPhase) notFound();
        throw new Error(`Course "${name}" is temporarily unavailable`);
    }
    const { course } = lookup;

    return (
        <>
            {/* Live course banner: 80vh photo under a 63% navy overlay with the 68px title. */}
            <PageHero
                title={course.title}
                image={course.heroImage ?? detail.hero.image}
                tint
                className='md:h-[400px] lg:h-[80vh] lg:min-h-[400px]'
            />
            <CourseBodySection course={course} />
            <CtaBanner />
            <PageJsonLd path={coursePath(course)} fallback={courseJsonLd(course)} />
        </>
    );
}
