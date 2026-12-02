import { Container } from '@/components/layout/container';
import { CourseCard } from '@/components/shared/course-card';
import { Heading } from '@/components/shared/typography';
import { getRelatedCourses } from '@/lib/api';

/** "Related courses" cards from `GET /courses/:slug/related` (same category first, then featured). Hidden when empty. */
export async function RelatedCoursesSection({ slug, title = 'Related courses' }: { slug: string; title?: string }) {
    const related = await getRelatedCourses(slug, 3);
    if (related.length === 0) return null;
    return (
        <section className='bg-surface-alt py-12 lg:py-16' aria-labelledby='related-courses-title'>
            <Container>
                <Heading as='h2' variant='h2' tone='navy' id='related-courses-title' className='mb-8 text-center'>
                    {title}
                </Heading>
                <ul className='grid grid-cols-1 gap-6 md:grid-cols-3'>
                    {related.map((course) => (
                        <li key={course.slug} className='flex'>
                            <CourseCard course={course} headingLevel='h3' className='w-full' />
                        </li>
                    ))}
                </ul>
            </Container>
        </section>
    );
}
