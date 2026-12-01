import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { CourseBodySection } from '@/components/pages/course-detail';
import { CtaBanner, PageHero } from '@/components/shared';
import { coursePath, getAllCourses, getCourseBySlug, getCourseHeroImage } from '@/lib/courses';
import { siteConfig } from '@/lib/site-config';

interface CoursePageProps {
    params: Promise<{ name: string }>;
}

export const dynamicParams = false;

export function generateStaticParams(): Array<{ name: string }> {
    return getAllCourses().map((course) => ({ name: course.slug }));
}

export async function generateMetadata({ params }: CoursePageProps): Promise<Metadata> {
    const { name } = await params;
    const course = getCourseBySlug(name);
    if (!course) return {};

    const description =
        course.description ??
        `${course.title} — ${course.category}. Free, expert guidance from ${siteConfig.name} to choose the right course and apply with confidence.`;

    return {
        title: course.title,
        description,
        alternates: { canonical: coursePath(course) },
        openGraph: {
            title: course.title,
            description,
            url: coursePath(course),
            images: course.image ? [{ url: course.image.src, alt: course.image.alt }] : undefined
        }
    };
}

export default async function CoursePage({ params }: CoursePageProps) {
    const { name } = await params;
    const course = getCourseBySlug(name);
    if (!course) notFound();

    return (
        <>
            {/* Live course banner: 80vh photo under a 63% navy overlay with the 68px title. */}
            <PageHero
                title={course.title}
                image={getCourseHeroImage(course)}
                tint
                className='md:h-[400px] lg:h-[80vh] lg:min-h-[400px]'
            />
            <CourseBodySection course={course} />
            <CtaBanner />
        </>
    );
}
