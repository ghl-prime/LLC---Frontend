import Link from 'next/link';

import { ArrowRight } from 'lucide-react';

import { EyebrowPill, Heading, LlcCrest } from '@/components/shared/typography';
import { Button } from '@/components/ui/button';
import { popularCourses as popularCoursesFallback } from '@/content/home';
import { getCourseCards, getPageSection } from '@/lib/api';
import { coursePath } from '@/lib/courses';
import type { Course } from '@/types';

import { type PopularCourse, PopularCoursesRail } from './popular-courses-rail';

function toPopular(course: Course): PopularCourse {
    return {
        slug: course.slug,
        title: course.title,
        href: coursePath(course),
        category: course.category,
        level: course.level,
        duration: course.duration,
        description: course.description,
        image: course.image ? { src: course.image.src, alt: course.image.alt } : undefined
    };
}

/**
 * Popular courses on a light band: eyebrow pill and heading on the left, the primary CTA with the carousel arrows
 * below it on the right, then an endless auto-sliding rail of navy course cards (white text).
 */
export async function PopularCoursesSection() {
    const [copy, cards] = await Promise.all([
        getPageSection('home', 'popularCourses', popularCoursesFallback),
        getCourseCards()
    ]);
    const featured = cards
        .filter((course): course is Course & { featuredOrder: number } => course.featuredOrder !== undefined)
        .toSorted((a, b) => a.featuredOrder - b.featuredOrder);
    const fill = cards.filter((course) => course.image && course.featuredOrder === undefined);
    const courses = [...featured, ...fill].slice(0, copy.count).map(toPopular);

    return (
        <section aria-labelledby='popular-courses-title' className='bg-surface-soft py-16 lg:py-24'>
            <PopularCoursesRail
                courses={courses}
                ctaLabel={copy.cardCta}
                heading={
                    <>
                        <EyebrowPill icon={<LlcCrest />}>{copy.eyebrow}</EyebrowPill>
                        <Heading
                            id='popular-courses-title'
                            variant='h2'
                            balance
                            className='mt-4 lg:text-[40px] lg:leading-[1.15]'>
                            {copy.title}
                        </Heading>
                    </>
                }
                cta={
                    <Button asChild variant='primary' size='cta' className='btn-fill-navy'>
                        <Link href={copy.cta.href}>
                            {copy.cta.label}
                            <ArrowRight className='size-4' aria-hidden='true' />
                        </Link>
                    </Button>
                }
            />
        </section>
    );
}
