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
    return {
        slug: course.slug,
        title: course.title,
        href: coursePath(course),
        category: course.category,
        level: course.level,
        duration: course.duration,
        image: course.image ? { src: course.image.src, alt: course.image.alt } : undefined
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
                <div className='grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10'>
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
                        <p className='max-w-[480px] text-[17px] leading-[1.7] text-ink-muted'>{subjectAreas.intro}</p>
                        <Button asChild variant='outlineNavy' size='cta'>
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
