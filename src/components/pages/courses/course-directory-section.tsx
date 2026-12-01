import { Container } from '@/components/layout/container';
import { CourseContactAside } from '@/components/shared/course-contact-aside';
import { coursesPage } from '@/content/courses';
import { coursePath, getDirectoryCourses } from '@/lib/courses';

import { CourseDirectory } from './course-directory';

/**
 * Live 70/30 row: search + course list on the left, navy contact card on the right. Like live, the two columns
 * plus the 24px gap overflow the 1160px container by 24px on wide screens; the card is hidden on mobile.
 */
export function CourseDirectorySection() {
    const entries = getDirectoryCourses().map((course) => ({
        href: coursePath(course),
        label: course.directoryTitle ?? course.title
    }));

    return (
        <section className='bg-surface py-10 md:pt-20 md:pb-20'>
            <Container>
                <div className='flex flex-col gap-6 md:flex-row md:items-start'>
                    <div className='min-w-0 md:basis-[70%] xl:shrink-0'>
                        <CourseDirectory
                            entries={entries}
                            placeholder={coursesPage.searchPlaceholder}
                            searchLabel={coursesPage.searchLabel}
                            buttonLabel={coursesPage.searchButtonLabel}
                            emptyState={coursesPage.emptyState}
                        />
                    </div>
                    <CourseContactAside className='hidden md:flex md:basis-[30%] xl:shrink-0' />
                </div>
            </Container>
        </section>
    );
}
