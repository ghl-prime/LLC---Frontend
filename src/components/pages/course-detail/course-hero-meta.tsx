import type { Course } from '@/types';

/** Category, level and duration chips under the course banner title. */
export function CourseHeroMeta({ course }: { course: Pick<Course, 'category' | 'level' | 'duration'> }) {
    const chips = [course.category, course.level, course.duration].filter((chip): chip is string => Boolean(chip));
    if (chips.length === 0) return null;
    return (
        <ul className='mx-auto mt-5 flex max-w-[1000px] flex-wrap justify-center gap-2'>
            {chips.map((chip) => (
                <li
                    key={chip}
                    className='rounded-full border border-white/40 bg-white/15 px-3 py-1 type-small text-white backdrop-blur-sm'>
                    {chip}
                </li>
            ))}
        </ul>
    );
}
