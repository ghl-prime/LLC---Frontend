import Image from 'next/image';
import Link from 'next/link';

import { ArrowRight, Clock } from 'lucide-react';

import { Heading, Text } from '@/components/shared/typography';
import { featuredCoursesSection } from '@/content/courses';
import { coursePath } from '@/lib/courses';
import { cn } from '@/lib/utils';
import type { Course } from '@/types';

interface CourseCardProps {
    course: Course;
    headingLevel?: 'h2' | 'h3';
    className?: string;
}

/** Course card (export component `card-action`) linking to `/course/[slug]`. The whole card is clickable. */
export function CourseCard({ course, headingLevel = 'h3', className }: CourseCardProps) {
    return (
        <article
            className={cn(
                'group relative flex h-full flex-col justify-between overflow-hidden rounded-lg border border-line bg-surface shadow-card transition-shadow duration-200 ease-card hover:shadow-raised',
                className
            )}>
            <div>
                {course.image ? (
                    <div className='relative h-44 w-full overflow-hidden'>
                        <Image
                            src={course.image.src}
                            alt={course.image.alt}
                            fill
                            sizes='(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw'
                            className='object-cover transition-transform duration-200 ease-card group-hover:scale-[1.02]'
                        />
                    </div>
                ) : null}
                <div className='flex flex-col gap-2 p-4'>
                    <Heading as={headingLevel} variant='h4'>
                        <Link
                            href={coursePath(course)}
                            className='after:absolute after:inset-0 after:content-[""] focus-visible:outline-none'>
                            {course.title}
                        </Link>
                    </Heading>
                    {course.description ? <Text variant='small'>{course.description}</Text> : null}
                </div>
            </div>
            <footer className='flex flex-col gap-1 border-t border-line px-4 pt-2 pb-4'>
                {course.duration ? (
                    <div className='flex items-center gap-1 text-ink-muted'>
                        <Clock className='size-[15px]' aria-hidden='true' />
                        <Text as='span' variant='label' tone='inherit'>
                            {course.duration}
                        </Text>
                    </div>
                ) : null}
                <span className='inline-flex items-center gap-1 type-nav text-coral' aria-hidden='true'>
                    {featuredCoursesSection.cardCta}
                    <ArrowRight className='size-4 transition-transform duration-150 group-hover:translate-x-0.5' />
                </span>
            </footer>
            {/* Focus ring for the stretched link */}
            <span className='pointer-events-none absolute inset-0 rounded-lg ring-coral ring-offset-2 group-has-[a:focus-visible]:ring-2' />
        </article>
    );
}
