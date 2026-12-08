import { Compass } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { Eyebrow, Heading, Text } from '@/components/shared/typography';
import { studyFlexibly as studyFlexiblyFallback } from '@/content/home';
import { getCourseCards, getPageSection } from '@/lib/api';
import { coursePath } from '@/lib/courses';

import { type StudySubject, StudySubjects } from './study-subjects';
import { StudyVideo } from './study-video';

/** Courses shown per subject before the "View all" link. */
const PREVIEW = 4;

/** Subject accordion with live course previews (left) and the LLC intro video in an offset frame (right). */
export async function StudyFlexiblySection() {
    const [studyFlexibly, courses] = await Promise.all([
        getPageSection('home', 'studyFlexibly', studyFlexiblyFallback),
        getCourseCards()
    ]);

    const subjects: StudySubject[] = studyFlexibly.subjects.map((name) => {
        // Courses with a photo first, so the preview rows look complete.
        const inSubject = courses
            .filter((course) => course.category === name)
            .toSorted((a, b) => Number(Boolean(b.image)) - Number(Boolean(a.image)));
        return {
            name,
            total: inSubject.length,
            href: `${studyFlexibly.subjectsHref}?${new URLSearchParams({ category: name })}`,
            courses: inSubject.slice(0, PREVIEW).map((course) => ({
                slug: course.slug,
                title: course.title,
                href: coursePath(course),
                level: course.level,
                duration: course.duration,
                image: course.image ? { src: course.image.src, alt: course.image.alt } : undefined
            }))
        };
    });

    return (
        <section className='relative overflow-hidden bg-surface py-16 lg:py-24'>
            <div
                aria-hidden='true'
                className='pointer-events-none absolute top-1/3 -right-40 size-[520px] rounded-full bg-navy-soft blur-3xl'
            />
            <Container className='relative'>
                <div className='grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:items-end lg:gap-16'>
                    <div>
                        <Reveal>
                            <Eyebrow className='inline-flex w-fit items-center gap-2 rounded-[5px] bg-coral-soft px-3 py-1.5'>
                                <Compass className='size-4' aria-hidden='true' />
                                {studyFlexibly.eyebrow}
                            </Eyebrow>
                        </Reveal>
                        <Reveal delay={stagger(1)}>
                            <Heading variant='h2' tone='ink' className='mt-4 max-w-[520px]'>
                                {studyFlexibly.title}
                            </Heading>
                        </Reveal>
                    </div>
                    <Reveal delay={stagger(2)}>
                        <Text variant='lead' className='max-w-[460px] lg:ml-auto'>
                            {studyFlexibly.intro}
                        </Text>
                    </Reveal>
                </div>

                <div className='mt-10 grid grid-cols-1 items-start gap-12 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:gap-16'>
                    <Reveal delay={stagger(2)}>
                        <StudySubjects subjects={subjects} />
                    </Reveal>
                    <Reveal animation='fadeInRight' delay={stagger(3)} className='pr-4 pb-4 lg:sticky lg:top-28'>
                        <StudyVideo src={studyFlexibly.video.src} title={studyFlexibly.video.title} />
                    </Reveal>
                </div>
            </Container>
        </section>
    );
}
