import Link from 'next/link';

import { BookOpen } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { Eyebrow, Heading } from '@/components/shared/typography';
import { Button } from '@/components/ui/button';
import { subjectAreas as subjectAreasFallback } from '@/content/home';
import { getCourseMap, getPageSection } from '@/lib/api';
import { coursePath } from '@/lib/courses';
import type { Course } from '@/types';

import { type SubjectCourse, SubjectSlider } from './subject-slider';

function resolve(slugs: ReadonlyArray<string>, courseMap: ReadonlyMap<string, Course>): Course[] {
    return slugs.map((slug) => courseMap.get(slug)).filter((course): course is Course => Boolean(course));
}

/** Plain, serialisable card data for the client slider. */
function toSubjectCourse(course: Course): SubjectCourse {
    return {
        slug: course.slug,
        title: course.title,
        href: coursePath(course),
        category: course.category,
        level: course.level,
        description: course.description,
        duration: course.duration,
        image: course.image ? { src: course.image.src, alt: course.image.alt } : undefined
    };
}

export async function SubjectAreasSection() {
    const [subjectAreas, courseMap] = await Promise.all([
        getPageSection('home', 'subjectAreas', subjectAreasFallback),
        getCourseMap()
    ]);
    const courses = subjectAreas.rows.flatMap((row) => resolve(row, courseMap)).map(toSubjectCourse);
    return (
        <section className='bg-surface-soft py-16 lg:py-24'>
            <Container>
                <div className='grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:items-end lg:gap-16'>
                    <div>
                        <Reveal>
                            <Eyebrow className='inline-flex w-fit items-center gap-2 rounded-[5px] bg-white px-3 py-1.5 shadow-sm'>
                                <BookOpen className='size-4' aria-hidden='true' />
                                {subjectAreas.eyebrow}
                            </Eyebrow>
                        </Reveal>
                        <Reveal delay={stagger(1)}>
                            <Heading variant='h2' tone='ink' className='mt-4 max-w-[560px]'>
                                {subjectAreas.title}
                            </Heading>
                        </Reveal>
                    </div>
                    <Reveal as='p' delay={stagger(2)} className='max-w-[440px] type-body-alt text-ink-muted lg:ml-auto'>
                        {subjectAreas.intro}
                    </Reveal>
                </div>
                <Reveal animation='fadeIn' duration='slow' className='mt-10 lg:mt-12'>
                    <SubjectSlider
                        courses={courses}
                        ctaLabel={subjectAreas.cardCta}
                        footer={
                            <Button asChild variant='primary' size='cta'>
                                <Link href={subjectAreas.cta.href}>
                                    <BookOpen className='size-4' aria-hidden='true' />
                                    {subjectAreas.cta.label}
                                </Link>
                            </Button>
                        }
                    />
                </Reveal>
            </Container>
        </section>
    );
}
