import Link from 'next/link';

import { ArrowRight, MessageCircle } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { Reveal } from '@/components/motion';
import { courseDetailPage as courseDetailPageFallback, courseDetailLayout as layoutFallback } from '@/content/courses';
import { getPageSection } from '@/lib/api';
import type { Course, CourseTab } from '@/types';

import { CourseContentSections, sectionId } from './course-content-sections';
import { CourseSectionNav } from './course-section-nav';
import { CourseSidebar, courseFacts } from './course-sidebar';

const isFactsTab = (tab: CourseTab) => /fact/i.test(tab.label);

/** Anchor of the first section after "About" (the hero's "Explore the course" target). */
export function exploreAnchor(tabs: ReadonlyArray<CourseTab>): string | undefined {
    const content = tabs.filter((tab) => !isFactsTab(tab));
    const target = content.find((tab) => !/about|overview/i.test(tab.label)) ?? content[0];
    return target ? `#${sectionId(target.label)}` : undefined;
}

/**
 * Course page body: sticky section nav, then every tab as a stacked card (Quick facts move into the sidebar card)
 * and an "Interested in this course?" panel, beside the sticky sidebar.
 */
export async function CourseBodySection({ course, tabs }: { course: Course; tabs: ReadonlyArray<CourseTab> }) {
    const [detail, layout] = await Promise.all([
        getPageSection('course-detail', 'courseDetailPage', courseDetailPageFallback),
        getPageSection('course-detail', 'courseDetailLayout', layoutFallback)
    ]);
    const factsTab = tabs.find(isFactsTab);
    const contentTabs = tabs.filter((tab) => !isFactsTab(tab));

    return (
        <>
            <CourseSectionNav
                sections={contentTabs.map((tab) => ({ id: sectionId(tab.label), label: tab.label }))}
                note={layout.navNote}
            />
            <section className='bg-surface-soft py-12 lg:py-16'>
                <Container className='grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-10'>
                    <div className='flex min-w-0 flex-col gap-6'>
                        <CourseContentSections tabs={contentTabs} />

                        <Reveal>
                            <div className='relative overflow-hidden rounded-[5px] bg-coral p-6 text-white sm:p-8'>
                                <span
                                    aria-hidden='true'
                                    className='absolute -top-16 -right-16 size-56 rounded-full border-[28px] border-white/10'
                                />
                                <p className='font-poppins text-2xl font-semibold'>{detail.interested.title}</p>
                                <p className='mt-2 max-w-[520px] text-white/90'>{detail.interested.description}</p>
                                <div className='mt-6 flex flex-wrap gap-3'>
                                    <Link
                                        href={detail.applyCta.href}
                                        className='inline-flex h-12 items-center gap-2 rounded-[5px] bg-white px-6 text-sm font-semibold text-navy transition-[background-color,color,scale] hover:bg-navy hover:text-white active:scale-[0.98]'>
                                        {detail.applyCta.label}
                                        <ArrowRight className='size-4' aria-hidden='true' />
                                    </Link>
                                    <Link
                                        href={detail.contactCta.href}
                                        className='inline-flex h-12 items-center gap-2 rounded-[5px] border border-white/50 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/15 active:scale-[0.98]'>
                                        <MessageCircle className='size-4' aria-hidden='true' />
                                        {detail.contactCta.label}
                                    </Link>
                                </div>
                            </div>
                        </Reveal>
                    </div>

                    <CourseSidebar
                        course={course}
                        facts={courseFacts(course, factsTab)}
                        copy={{ ...layout, apply: detail.applyCta }}
                    />
                </Container>
            </section>
        </>
    );
}
