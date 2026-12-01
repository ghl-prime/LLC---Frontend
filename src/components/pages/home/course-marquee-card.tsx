import Image from 'next/image';
import Link from 'next/link';

import { Clock, MoveRight } from 'lucide-react';

import { Heading, Text } from '@/components/shared/typography';
import { coursePath } from '@/lib/courses';
import type { Course } from '@/types';

/** 373px course card from the live marquee: 220px photo, navy title, 2-line summary, duration, "more details". */
export function CourseMarqueeCard({
    course,
    ctaLabel,
    hidden
}: {
    course: Course;
    ctaLabel: string;
    hidden?: boolean;
}) {
    return (
        <article
            className='group flex h-full w-[300px] flex-col overflow-hidden rounded-2xl bg-surface-alt sm:w-[373px]'
            aria-hidden={hidden ? 'true' : undefined}>
            {course.image ? (
                <div className='relative h-[220px] w-full overflow-hidden rounded-t-xl'>
                    <Image
                        src={course.image.src}
                        alt={hidden ? '' : course.image.alt}
                        fill
                        sizes='373px'
                        className='object-cover transition-transform duration-300 ease-card group-hover:scale-[1.03]'
                    />
                </div>
            ) : null}
            <div className='flex flex-1 flex-col p-4'>
                <Heading as='h3' variant='h4' tone='navy' className='line-clamp-3'>
                    <Link href={coursePath(course)} tabIndex={hidden ? -1 : undefined} className='hover:underline'>
                        {course.title}
                    </Link>
                </Heading>
                {course.description ? (
                    <Text className='mt-3 line-clamp-2' variant='body'>
                        {course.description}
                    </Text>
                ) : null}
                <div className='mt-auto pt-8'>
                    {course.duration ? (
                        <div className='flex items-center gap-2'>
                            <Clock className='size-3.5 text-navy' aria-hidden='true' />
                            <Text as='span' variant='small' tone='text'>
                                {course.duration}
                            </Text>
                        </div>
                    ) : null}
                    <Link
                        href={coursePath(course)}
                        tabIndex={hidden ? -1 : undefined}
                        className='mt-3 inline-flex items-center gap-2 type-nav text-coral capitalize hover:text-navy'>
                        {ctaLabel}
                        <MoveRight className='size-4' aria-hidden='true' />
                        <span className='sr-only'> about {course.title}</span>
                    </Link>
                </div>
            </div>
        </article>
    );
}
