import Image from 'next/image';
import Link from 'next/link';

import { imageUnoptimized } from '@/lib/api/config';
import { coursePath } from '@/lib/courses';
import type { Course } from '@/types';

/** Font Awesome `book-reader` - the live list bullet. */
function BookReaderIcon({ className }: { className?: string }) {
    return (
        <svg viewBox='0 0 512 512' fill='currentColor' aria-hidden='true' className={className}>
            <path d='M352 96c0-53.02-42.98-96-96-96s-96 42.98-96 96 42.98 96 96 96 96-42.98 96-96zM233.59 241.1c-59.33-36.32-155.43-46.3-203.79-49.05C13.55 191.13 0 203.51 0 219.14v222.8c0 14.33 11.59 26.28 26.49 27.05 43.66 2.29 131.99 10.68 193.04 41.43 9.37 4.72 20.48-1.71 20.48-11.87V252.56c-.01-4.67-2.32-8.95-6.42-11.46zm248.61-49.05c-48.35 2.74-144.46 12.73-203.78 49.05-4.1 2.51-6.41 6.96-6.41 11.63v245.79c0 10.19 11.14 16.63 20.54 11.9 61.04-30.72 149.32-39.11 192.97-41.4 14.9-.78 26.49-12.73 26.49-27.06V219.14c-.01-15.63-13.56-28.01-29.81-27.09z' />
        </svg>
    );
}

/** Fee line for the list: the first fee row that names an amount ("UK fee: £9,790"). */
function feeLine(course: Course): string | undefined {
    const fee = course.fees?.find((row) => row.value.includes('£'));
    if (!fee) return undefined;
    const amount = /£\s?\d[\d,]*(?:\.\d+)?/.exec(fee.value)?.[0];
    return amount ? `${fee.label}: ${amount}` : undefined;
}

/** One course of the Courses directory: live book-icon link plus category / level / duration / fee and a thumbnail. */
export function CourseListItem({ course }: { course: Course }) {
    const meta = [course.category, course.level, course.duration, feeLine(course)].filter(Boolean);
    return (
        <li className='px-2.5 py-[7px]'>
            <Link
                href={coursePath(course)}
                className='group flex items-start gap-[9px] type-body text-navy transition-colors duration-300 hover:text-primary'>
                {course.image ? (
                    <Image
                        src={course.image.src}
                        alt=''
                        width={72}
                        height={54}
                        unoptimized={imageUnoptimized(course.image.src)}
                        className='mt-0.5 h-[54px] w-[72px] shrink-0 rounded-sm object-cover'
                    />
                ) : (
                    <BookReaderIcon className='mt-1.5 size-3.5 shrink-0' />
                )}
                <span className='flex min-w-0 flex-col'>
                    <span>{course.directoryTitle ?? course.title}</span>
                    {meta.length > 0 ? <span className='type-small text-ink-muted'>{meta.join(' · ')}</span> : null}
                </span>
            </Link>
        </li>
    );
}
