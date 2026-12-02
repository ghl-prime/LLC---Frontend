import Link from 'next/link';

import { ArrowRight } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { Eyebrow, Heading } from '@/components/shared/typography';
import { Button } from '@/components/ui/button';
import { subjectAreas as subjectAreasFallback } from '@/content/home';
import { getCourseMap, getPageSection } from '@/lib/api';
import { cn } from '@/lib/utils';
import type { Course } from '@/types';

import { CourseMarqueeCard } from './course-marquee-card';

function resolve(slugs: ReadonlyArray<string>, courseMap: ReadonlyMap<string, Course>): Course[] {
    return slugs.map((slug) => courseMap.get(slug)).filter((course): course is Course => Boolean(course));
}

/**
 * Infinite marquee row: the list is rendered twice and translated by -50%, so the loop is seamless.
 * Each card carries its own 20px right padding so the two halves are exactly equal width.
 */
function MarqueeRow({
    courses,
    direction,
    ctaLabel
}: {
    courses: Course[];
    direction: 'left' | 'right';
    ctaLabel: string;
}) {
    return (
        <div className='group/row overflow-hidden'>
            <ul
                className={cn(
                    'flex w-max [--marquee-duration:70s] group-hover/row:[animation-play-state:paused] motion-reduce:animate-none',
                    direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right'
                )}>
                {[...courses, ...courses].map((course, index) => (
                    <li key={`${course.slug}-${index}`} className='flex pr-5'>
                        <CourseMarqueeCard course={course} ctaLabel={ctaLabel} hidden={index >= courses.length} />
                    </li>
                ))}
            </ul>
        </div>
    );
}

export async function SubjectAreasSection() {
    const [subjectAreas, courseMap] = await Promise.all([
        getPageSection('home', 'subjectAreas', subjectAreasFallback),
        getCourseMap()
    ]);
    const [rowOne, rowTwo] = subjectAreas.rows.map((row) => resolve(row, courseMap));
    return (
        <section className='bg-surface pt-10 pb-16 lg:pb-20'>
            <Container>
                <div className='mx-auto max-w-[560px] text-center'>
                    <Reveal>
                        <Eyebrow>{subjectAreas.eyebrow}</Eyebrow>
                    </Reveal>
                    <Reveal delay={stagger(1)}>
                        <Heading variant='h2-sm' tone='ink' className='mt-5'>
                            {subjectAreas.title}
                        </Heading>
                    </Reveal>
                    <Reveal
                        as='p'
                        delay={stagger(2)}
                        className='mx-auto mt-5 max-w-[530px] type-body-alt text-ink-muted'>
                        {subjectAreas.intro}
                    </Reveal>
                </div>
                <Reveal animation='fadeIn' duration='slow' className='mt-14 flex flex-col gap-10 lg:mt-[76px]'>
                    {rowOne ? <MarqueeRow courses={rowOne} direction='left' ctaLabel={subjectAreas.cardCta} /> : null}
                    {rowTwo ? <MarqueeRow courses={rowTwo} direction='right' ctaLabel={subjectAreas.cardCta} /> : null}
                </Reveal>
                <Reveal className='mt-8 text-center'>
                    <Button asChild size='cta'>
                        <Link href={subjectAreas.cta.href}>
                            {subjectAreas.cta.label}
                            <ArrowRight className='size-4' aria-hidden='true' />
                        </Link>
                    </Button>
                </Reveal>
            </Container>
        </section>
    );
}
