import Image from 'next/image';
import Link from 'next/link';

import { ArrowRight, ArrowUpRight, Clock, Wallet } from 'lucide-react';

import { imageUnoptimized } from '@/lib/api/config';
import { coursePath } from '@/lib/courses';
import { SubjectIcon } from '@/lib/subject-icons';
import { cn } from '@/lib/utils';
import type { Course, ImageAsset } from '@/types';

/** First fee row that names an amount ("UK fee: £9,790" → "£9,790"). */
function feeAmount(course: Course): string | undefined {
    const fee = course.fees?.find((row) => row.value.includes('£'));
    return fee ? /£\s?\d[\d,]*(?:\.\d+)?/.exec(fee.value)?.[0] : undefined;
}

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
 * One result of the course finder: photo with subject and level badges and a duration chip, then title, summary and
 * a "View course" row. The explorer wrapper sets `data-view`; in list view every card becomes a row. Featured cards
 * span two columns as a horizontal card in grid view. Results rise in with a short stagger.
 */
export function CourseCard({ course, fallbackImage, cta, index, featured = false, featuredLabel }: CourseCardProps) {
    const image = course.image ?? fallbackImage;
    const fee = feeAmount(course);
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
                    'group relative flex h-full flex-col overflow-hidden rounded-[5px] border border-line bg-white transition-[border-color,box-shadow,translate,scale] duration-300 ease-out hover:-translate-y-1 hover:border-navy/25 hover:shadow-[0_28px_50px_-28px_rgba(32,50,106,0.55)] focus-visible:ring-2 focus-visible:ring-coral focus-visible:outline-none active:translate-y-0 active:scale-[0.985] motion-reduce:hover:translate-y-0',
                    'group-data-[view=list]/explorer:flex-row group-data-[view=list]/explorer:hover:translate-x-1 group-data-[view=list]/explorer:hover:translate-y-0',
                    featured && 'md:flex-row'
                )}>
                <span
                    className={cn(
                        'relative block aspect-[16/10] shrink-0 overflow-hidden bg-navy',
                        'group-data-[view=list]/explorer:aspect-auto group-data-[view=list]/explorer:w-[132px] sm:group-data-[view=list]/explorer:w-[220px]',
                        featured && 'md:aspect-auto md:w-[46%]'
                    )}>
                    {image ? (
                        <Image
                            src={image.src}
                            alt=''
                            fill
                            unoptimized={imageUnoptimized(image.src)}
                            sizes={featured ? '(min-width: 768px) 320px, 100vw' : '(min-width: 1024px) 300px, 50vw'}
                            className='object-cover transition-[scale] duration-700 ease-out group-hover:scale-[1.07] motion-reduce:group-hover:scale-100'
                        />
                    ) : null}
                    <span
                        aria-hidden='true'
                        className='absolute inset-0 bg-linear-to-t from-navy-dark/70 via-transparent to-navy-dark/20'
                    />
                    <span className='absolute inset-x-3 top-3 flex items-start justify-between gap-2 group-data-[view=list]/explorer:hidden'>
                        {featured && featuredLabel ? (
                            <span className='rounded-[4px] bg-coral px-2 py-1 text-[11px] font-semibold text-white'>
                                {featuredLabel}
                            </span>
                        ) : (
                            <span className='inline-flex min-w-0 items-center gap-1.5 rounded-[4px] bg-white/95 px-2 py-1 text-[11px] font-semibold text-navy'>
                                <SubjectIcon subject={course.category} className='size-3.5 shrink-0 text-coral' />
                                <span className='truncate'>{course.category}</span>
                            </span>
                        )}
                        {course.level ? (
                            <span className='shrink-0 rounded-[4px] bg-navy px-2 py-1 text-[11px] font-semibold text-white'>
                                {course.level}
                            </span>
                        ) : null}
                    </span>
                    {duration ? (
                        <span className='absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-[4px] bg-black/45 px-2 py-1 text-[11px] font-medium text-white backdrop-blur-md group-data-[view=list]/explorer:hidden'>
                            <Clock className='size-3.5' aria-hidden='true' />
                            {duration}
                        </span>
                    ) : null}
                </span>

                <span className={cn('flex flex-1 flex-col p-5', featured && 'md:p-7')}>
                    <span
                        className={cn(
                            'items-center gap-1.5 text-xs font-semibold text-coral',
                            featured ? 'inline-flex' : 'hidden group-data-[view=list]/explorer:inline-flex'
                        )}>
                        <SubjectIcon subject={course.category} className='size-3.5' />
                        {course.category}
                    </span>
                    <span
                        className={cn(
                            'font-poppins leading-snug font-semibold text-navy transition-colors duration-200 group-hover:text-coral',
                            featured ? 'mt-2 text-xl md:text-2xl' : 'text-[17px] group-data-[view=list]/explorer:mt-1'
                        )}>
                        {course.directoryTitle ?? course.title}
                    </span>
                    {course.description ? (
                        <span
                            className={cn(
                                'mt-2 text-sm leading-relaxed text-ink-muted',
                                featured ? 'line-clamp-4' : 'line-clamp-3 group-data-[view=list]/explorer:line-clamp-2'
                            )}>
                            {course.description}
                        </span>
                    ) : null}

                    {fee || (duration && featured) ? (
                        <span className='mt-4 flex flex-wrap gap-1.5'>
                            {duration && featured ? (
                                <span className='inline-flex items-center gap-1.5 rounded-[4px] bg-navy-soft px-2 py-1 text-xs font-medium text-navy'>
                                    <Clock className='size-3.5' aria-hidden='true' />
                                    {duration}
                                </span>
                            ) : null}
                            {fee ? (
                                <span className='inline-flex items-center gap-1.5 rounded-[4px] bg-coral-soft px-2 py-1 text-xs font-medium text-navy'>
                                    <Wallet className='size-3.5 text-coral' aria-hidden='true' />
                                    <span className='sr-only'>Fee</span>
                                    {fee}
                                </span>
                            ) : null}
                        </span>
                    ) : null}

                    <span aria-hidden='true' className='min-h-4 flex-1' />
                    <span className='mt-4 flex items-center justify-between border-t border-line pt-4 text-sm font-semibold text-coral group-data-[view=list]/explorer:hidden'>
                        <span className='inline-flex items-center gap-1.5'>
                            {cta}
                            {featured ? (
                                <ArrowRight
                                    className='size-4 transition-[translate] duration-300 group-hover:translate-x-1'
                                    aria-hidden='true'
                                />
                            ) : null}
                        </span>
                        {featured ? null : (
                            <span className='flex size-8 items-center justify-center rounded-full border border-line text-navy transition-[background-color,border-color,color,rotate] duration-300 group-hover:rotate-45 group-hover:border-coral group-hover:bg-coral group-hover:text-white'>
                                <ArrowUpRight className='size-4' aria-hidden='true' />
                            </span>
                        )}
                    </span>
                </span>

                <span className='hidden shrink-0 items-center pr-5 group-data-[view=list]/explorer:flex'>
                    <span className='flex size-9 items-center justify-center rounded-full border border-line text-navy transition-[background-color,border-color,color,rotate] duration-300 group-hover:rotate-45 group-hover:border-coral group-hover:bg-coral group-hover:text-white'>
                        <ArrowUpRight className='size-4' aria-hidden='true' />
                    </span>
                </span>
            </Link>
        </li>
    );
}
