import Link from 'next/link';

import { ArrowRight } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { EyebrowPill, Heading, LlcCrest } from '@/components/shared/typography';
import { Button } from '@/components/ui/button';
import { subjectAreas as subjectAreasFallback } from '@/content/home';
import { getCourseMap, getPageSection } from '@/lib/api';
import { coursePath } from '@/lib/courses';
import type { Course } from '@/types';

import { RiseIn } from './stats-bento-motion';
import { type IndexCourse, SubjectIndex } from './subject-index';

function toIndexCourse(course: Course): IndexCourse {
    const photo = course.image ?? course.heroImage;
    return {
        slug: course.slug,
        title: course.title,
        href: coursePath(course),
        category: course.category,
        level: course.level,
        duration: course.duration,
        image: photo ? { src: photo.src, alt: photo.alt } : undefined
    };
}

/**
 * Subject areas as a course index on a light band: eyebrow and title left, intro and an outline CTA right, then
 * subject chips with counts over a two-column list of course rows (real courses from `subjectAreas.rows`).
 */
export async function SubjectAreasSection() {
    const [subjectAreas, courseMap] = await Promise.all([
        getPageSection('home', 'subjectAreas', subjectAreasFallback),
        getCourseMap()
    ]);
    const seen = new Set<string>();
    const courses = subjectAreas.rows
        .flat()
        .filter((slug) => !seen.has(slug) && seen.add(slug))
        .map((slug) => courseMap.get(slug))
        .filter((course): course is Course => Boolean(course))
        .map(toIndexCourse);

    return (
        <section aria-labelledby='subjects-title' className='bg-surface-soft py-16 lg:py-24'>
            <Container size='wide'>
                <div className='section-head grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10'>
                    <RiseIn className='lg:col-span-7'>
                        <EyebrowPill icon={<LlcCrest />}>{subjectAreas.eyebrow}</EyebrowPill>
                        <Heading
                            id='subjects-title'
                            variant='h2'
                            balance
                            className='mt-4 lg:text-[40px] lg:leading-[1.15]'>
                            {subjectAreas.title}
                        </Heading>
                    </RiseIn>
                    <RiseIn delay={0.1} className='flex flex-col items-start gap-5 lg:col-span-5'>
                        <Button asChild variant='primary' className='btn-fill-navy lg:self-end' size='cta'>
                            <Link href={subjectAreas.cta.href}>
                                {subjectAreas.cta.label}
                                <ArrowRight className='size-4' aria-hidden='true' />
                            </Link>
                        </Button>
                    </RiseIn>
                </div>
                <RiseIn delay={0.15} className='mt-10 lg:mt-12'>
                    <SubjectIndex courses={courses} />
                </RiseIn>
            </Container>
        </section>
    );
}
