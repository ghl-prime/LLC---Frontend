import Link from 'next/link';

import { Flame } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { Eyebrow, Heading, Text } from '@/components/shared/typography';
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

/** Pinned, scroll-driven rail of popular courses (featured first, then others with a photo). */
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
        <section className='bg-surface py-16 lg:py-0'>
            <PopularCoursesRail courses={courses} ctaLabel={copy.cardCta}>
                <Container className='flex w-full flex-col gap-6 sm:flex-row sm:items-end sm:justify-between'>
                    <div>
                        <Eyebrow className='inline-flex w-fit items-center gap-2 rounded-[5px] bg-coral-soft px-3 py-1.5'>
                            <Flame className='size-4' aria-hidden='true' />
                            {copy.eyebrow}
                        </Eyebrow>
                        <Heading variant='h2' tone='ink' className='mt-4'>
                            {copy.title}
                        </Heading>
                        <Text variant='lead' className='mt-3 max-w-[520px]'>
                            {copy.intro}
                        </Text>
                    </div>
                    <Button asChild size='cta' className='shrink-0'>
                        <Link href={copy.cta.href}>
                            <Flame className='size-4' aria-hidden='true' />
                            {copy.cta.label}
                        </Link>
                    </Button>
                </Container>
            </PopularCoursesRail>
        </section>
    );
}
