import Image from 'next/image';
import Link from 'next/link';

import { ArrowUpRight, Clock } from 'lucide-react';

import { imageUnoptimized } from '@/lib/api/config';
import { coursePath } from '@/lib/courses';
import { cn } from '@/lib/utils';
import type { Course, ImageAsset } from '@/types';

/** "3 Years (Full-time) or 4 Years with Foundation" → "3 Years". */
const shortDuration = (duration?: string) => duration?.split(/\s*[(,]|\s+or\s+/i)[0]?.trim();

interface CourseCardProps {
    course: Course;
    /** Photo to use when the course has none (another course in the same subject). */
    fallbackImage?: ImageAsset;
    cta: string;
    index: number;
    /** Wide horizontal card spanning two grid columns (first results of the unfiltered list). */
    featured?: boolean;
    featuredLabel?: string;
}

/**
 * One result of the course finder: photo with an optional level tag, then subject, title, a short summary and a footer
 * with duration and an arrow tile. No fees. Hover changes the border colour only. The explorer wrapper sets
 * `data-view`; in list view every card becomes a row. Featured cards span two columns as a horizontal card.
 */
export function CourseCard({ course, fallbackImage, cta, index, featured = false, featuredLabel }: CourseCardProps) {
    const image = course.image ?? fallbackImage;
    const duration = shortDuration(course.duration);

    return (
        <li
            style={{ animationDelay: `${Math.min(index, 12) * 45}ms` }}
            className={cn(
                'animate-rise-in motion-reduce:animate-none',
                featured && 'group-data-[view=list]/explorer:col-span-1 sm:col-span-2'
            )}>
            <Link
                href={coursePath(course)}
                className={cn(
                    'group flex h-full flex-col overflow-hidden rounded-lg border border-line bg-surface p-2 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy',
                    'group-data-[view=list]/explorer:flex-row',
                    featured && 'md:flex-row'
                )}>
                <span
                    className={cn(
                        'relative block aspect-[16/10] shrink-0 overflow-hidden rounded-md bg-surface-strong',
                        'group-data-[view=list]/explorer:aspect-auto group-data-[view=list]/explorer:w-[120px] sm:group-data-[view=list]/explorer:w-[200px]',
                        featured && 'md:aspect-auto md:w-[46%]'
                    )}>
                    {image ? (
                        <Image
                            src={image.src}
                            alt=''
                            fill
                            unoptimized={imageUnoptimized(image.src)}
                            sizes={featured ? '(min-width: 768px) 360px, 100vw' : '(min-width: 1024px) 300px, 50vw'}
                            className='object-cover'
                        />
                    ) : null}
                    {featured && featuredLabel ? (
                        <span className='absolute top-2.5 left-2.5 rounded-sm bg-navy px-2 py-1 text-[13px] font-semibold text-white'>
                            {featuredLabel}
                        </span>
                    ) : course.level ? (
                        <span className='absolute top-2.5 left-2.5 rounded-sm bg-surface px-2 py-1 text-[13px] font-semibold text-navy group-data-[view=list]/explorer:hidden'>
                            {course.level}
                        </span>
                    ) : null}
                </span>

                <span className={cn('flex flex-1 flex-col px-3 pt-4 pb-2', featured && 'md:px-6 md:py-5')}>
                    <span className='text-[13px] font-semibold text-ink-muted'>{course.category}</span>
                    <span
                        className={cn(
                            'mt-1.5 line-clamp-3 font-heading leading-snug font-bold text-navy transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-primary',
                            featured ? 'text-xl md:text-2xl' : 'text-[17px]'
                        )}>
                        {course.directoryTitle ?? course.title}
                    </span>
                    {course.description ? (
                        <span
                            className={cn(
                                'mt-2 text-[15px] leading-relaxed text-ink-muted',
                                featured
                                    ? 'line-clamp-4'
                                    : 'line-clamp-2 group-data-[view=list]/explorer:hidden sm:group-data-[view=list]/explorer:line-clamp-2'
                            )}>
                            {course.description}
                        </span>
                    ) : null}

                    <span aria-hidden='true' className='min-h-4 flex-1' />
                    <span className='flex items-center justify-between gap-3 border-t border-line pt-3'>
                        <span className='inline-flex items-center gap-1.5 text-[14px] font-medium text-ink-muted'>
                            {duration ? (
                                <>
                                    <Clock className='size-4' aria-hidden='true' />
                                    {duration}
                                </>
                            ) : null}
                        </span>
                        <span className='inline-flex items-center gap-1.5 text-[14px] font-semibold text-navy transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-primary'>
                            <span className='sr-only sm:not-sr-only'>{cta}</span>
                            <span className='flex size-8 items-center justify-center rounded-md bg-navy-soft transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:bg-primary group-hover:text-white'>
                                <ArrowUpRight className='size-4' aria-hidden='true' />
                            </span>
                        </span>
                    </span>
                </span>
            </Link>
        </li>
    );
}
