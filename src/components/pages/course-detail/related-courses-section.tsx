import Link from 'next/link';

import { ArrowRight } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { CourseCard } from '@/components/pages/courses/course-card';
import { EyebrowPill, Heading, LlcCrest } from '@/components/shared/typography';
import { getRelatedCourses } from '@/lib/api';

/** "You may also like": related courses (same subject first) as course-finder cards. Hidden when empty. */
export async function RelatedCoursesSection({ slug, title = 'Related courses' }: { slug: string; title?: string }) {
    const related = await getRelatedCourses(slug, 3);
    if (related.length === 0) return null;
    return (
        <section className='bg-white py-16 lg:py-20' aria-labelledby='related-courses-title'>
            <Container>
                <div className='mb-10 flex flex-wrap items-end justify-between gap-4'>
                    <div>
                        <Reveal>
                            <EyebrowPill icon={<LlcCrest />}>Related courses</EyebrowPill>
                        </Reveal>
                        <Reveal delay={stagger(1)}>
                            <Heading as='h2' variant='h2' tone='ink' id='related-courses-title' className='mt-4'>
                                {title}
                            </Heading>
                        </Reveal>
                    </div>
                    <Link
                        href='/courses'
                        className='group inline-flex items-center gap-2 text-sm font-semibold text-coral'>
                        View all courses
                        <ArrowRight
                            className='size-4 transition-transform group-hover:translate-x-1'
                            aria-hidden='true'
                        />
                    </Link>
                </div>
                <div data-view='grid' className='group/explorer'>
                    <ul className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3'>
                        {related.map((course, index) => (
                            <CourseCard key={course.slug} course={course} index={index} cta='View course' />
                        ))}
                    </ul>
                </div>
            </Container>
        </section>
    );
}
