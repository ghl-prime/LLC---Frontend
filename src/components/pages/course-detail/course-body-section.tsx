import { Container } from '@/components/layout/container';
import { CourseContactAside } from '@/components/shared/course-contact-aside';
import { courseDetailPage as courseDetailPageFallback } from '@/content/courses';
import { getPageSection } from '@/lib/api';
import { getCourseTabs } from '@/lib/courses';
import type { Course } from '@/types';

import { CourseInterestedCard } from './course-interested-card';
import { CourseTabPanel } from './course-tab-panel';
import { CourseTabs } from './course-tabs';

/**
 * Live course template body: 300px navy contact card on the left, tabbed course content (About, Quick facts,
 * Modules, …) and the "Interested in this course?" box on the right.
 */
export async function CourseBodySection({ course }: { course: Course }) {
    const detail = await getPageSection('course-detail', 'courseDetailPage', courseDetailPageFallback);
    const tabs = getCourseTabs(course, detail.fallbackTabs);
    return (
        <section className='bg-surface py-10 lg:py-20'>
            <Container>
                <div className='flex flex-col gap-5 lg:flex-row lg:items-start lg:p-2.5'>
                    <div className='order-last w-full lg:order-none lg:w-[320px] lg:shrink-0 lg:p-2.5'>
                        <CourseContactAside variant='detail' className='w-full sm:max-w-[348px] lg:max-w-none' />
                    </div>
                    <div className='flex min-w-0 flex-1 flex-col gap-10 lg:p-6'>
                        {tabs.length > 0 ? (
                            <CourseTabs
                                labels={tabs.map((tab) => tab.label)}
                                panels={tabs.map((tab) => (
                                    <CourseTabPanel key={tab.label} tab={tab} />
                                ))}
                            />
                        ) : null}
                        <CourseInterestedCard />
                    </div>
                </div>
            </Container>
        </section>
    );
}
