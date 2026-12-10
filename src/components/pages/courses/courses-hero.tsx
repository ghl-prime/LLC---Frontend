import type { ReactNode } from 'react';

import Image from 'next/image';
import Link from 'next/link';

import { ArrowDown, BookOpen, CalendarCheck, ChevronRight, CircleCheck, MessageCircle, Star } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { CountUp, Reveal, stagger } from '@/components/motion';
import { Eyebrow, Heading, Text } from '@/components/shared/typography';
import { coursesPage as coursesPageFallback, coursesExplorer as explorerFallback } from '@/content/courses';
import { getCourseCards, getPageSection, getSiteConfig } from '@/lib/api';
import { SubjectIcon } from '@/lib/subject-icons';
import type { ImageAsset } from '@/types';

/** Photo tile of the bento. */
function PhotoTile({ image, className, children }: { image?: ImageAsset; className?: string; children?: ReactNode }) {
    return (
        <div className={`group relative overflow-hidden rounded-[5px] bg-navy ${className ?? ''}`}>
            {image ? (
                <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes='240px'
                    className='object-cover transition-[scale] duration-700 ease-out group-hover:scale-110'
                />
            ) : null}
            <span aria-hidden='true' className='absolute inset-0 bg-linear-to-t from-navy-dark/60 to-transparent' />
            {children}
        </div>
    );
}

/**
 * Course finder banner: campus photo under a navy wash. Copy, two actions and trust ticks on the left; a 2 × 2 bento
 * (two course photos, a glass subjects tile and a white courses tile) on the right.
 */
export async function CoursesHero() {
    const [coursesPage, copy, courses, site] = await Promise.all([
        getPageSection('courses', 'coursesPage', coursesPageFallback),
        getPageSection('courses', 'coursesExplorer', explorerFallback),
        getCourseCards(),
        getSiteConfig()
    ]);
    const byFrequency = (values: ReadonlyArray<string | undefined>) => {
        const counts = new Map<string, number>();
        for (const value of values) if (value) counts.set(value, (counts.get(value) ?? 0) + 1);
        return [...counts.entries()].toSorted((a, b) => b[1] - a[1]).map(([name]) => name);
    };
    const subjectNames = byFrequency(courses.map((course) => course.category));
    const levelNames = byFrequency(courses.map((course) => course.level));
    const photos = courses.flatMap((course) => (course.image ? [course.image] : []));

    return (
        <section className='relative isolate overflow-hidden bg-navy-dark py-14 lg:py-20'>
            <Image src={coursesPage.hero.image.src} alt='' fill priority sizes='100vw' className='-z-20 object-cover' />
            <div aria-hidden='true' className='absolute inset-0 -z-10 bg-navy-dark/85' />

            <Container className='grid items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16'>
                <div>
                    <nav aria-label='Breadcrumb' className='flex items-center gap-1.5 text-sm text-white/70'>
                        <Link href='/' className='transition-colors hover:text-white'>
                            Home
                        </Link>
                        <ChevronRight className='size-3.5' aria-hidden='true' />
                        <span aria-current='page' className='text-white'>
                            {coursesPage.hero.title}
                        </span>
                    </nav>
                    <Reveal>
                        <Eyebrow className='mt-6 inline-flex w-fit items-center gap-2 rounded-[5px] bg-white px-3 py-1.5 text-navy'>
                            <BookOpen className='size-4' aria-hidden='true' />
                            {copy.eyebrow}
                        </Eyebrow>
                    </Reveal>
                    <Reveal delay={stagger(1)}>
                        <Heading
                            as='h1'
                            variant='h1'
                            tone='white'
                            balance
                            className='mt-5 text-[34px] leading-[1.12] sm:text-[44px] lg:text-[52px]'>
                            {copy.title}
                        </Heading>
                    </Reveal>
                    <Reveal delay={stagger(2)}>
                        <Text variant='lead' className='mt-5 max-w-[560px] text-white/80'>
                            {copy.description}
                        </Text>
                    </Reveal>
                    <Reveal delay={stagger(3)} className='mt-8 flex flex-wrap gap-3'>
                        <a
                            href={copy.browseCta.href}
                            className='btn-premium inline-flex h-12 items-center gap-2 rounded-[5px] bg-coral px-6 text-sm font-semibold text-white [--btn-fill:var(--color-surface)] hover:text-navy'>
                            {copy.browseCta.label}
                            <ArrowDown className='size-4' aria-hidden='true' />
                        </a>
                        <Link
                            href={copy.adviserCta.href}
                            className='inline-flex h-12 items-center gap-2 rounded-[5px] border border-white/30 bg-white/10 px-6 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white hover:text-navy active:scale-[0.98]'>
                            <MessageCircle className='size-4' aria-hidden='true' />
                            {copy.adviserCta.label}
                        </Link>
                    </Reveal>
                    <Reveal delay={stagger(4)}>
                        <ul className='mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/15 pt-6'>
                            {copy.trust.map((item) => (
                                <li key={item} className='flex items-center gap-2 text-sm text-white/80'>
                                    <CircleCheck className='size-4 text-coral' aria-hidden='true' />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </Reveal>
                </div>

                <Reveal delay={stagger(2)} animation='fadeInLeft'>
                    <div className='grid grid-cols-2 gap-4'>
                        <PhotoTile image={photos[0]} className='aspect-[4/3.6]'>
                            <span className='absolute inset-x-3 bottom-3 rounded-[5px] border border-white/20 bg-navy-dark/55 p-3 text-white backdrop-blur-md'>
                                <span className='flex items-center gap-1.5 text-xs font-semibold text-coral'>
                                    <CalendarCheck className='size-3.5' aria-hidden='true' />
                                    {copy.showcase.since}
                                </span>
                                <span className='mt-1 block text-[13px] leading-snug text-white/85'>
                                    {copy.showcase.sinceText}
                                </span>
                            </span>
                        </PhotoTile>

                        <div className='flex flex-col justify-between gap-4 rounded-[5px] border border-white/20 bg-white/10 p-5 text-white backdrop-blur-md transition-[translate] duration-300 hover:-translate-y-1'>
                            <div className='flex -space-x-2'>
                                {subjectNames.slice(0, 5).map((name) => (
                                    <span
                                        key={name}
                                        title={name}
                                        className='flex size-9 items-center justify-center rounded-full border-2 border-navy-dark bg-white text-navy'>
                                        <SubjectIcon subject={name} className='size-4' />
                                    </span>
                                ))}
                                {subjectNames.length > 5 ? (
                                    <span className='flex size-9 items-center justify-center rounded-full border-2 border-navy-dark bg-coral text-xs font-semibold'>
                                        +{subjectNames.length - 5}
                                    </span>
                                ) : null}
                            </div>
                            <div>
                                <p className='font-poppins text-4xl font-semibold tabular-nums'>
                                    <CountUp value={String(subjectNames.length)} />
                                </p>
                                <p className='mt-1 text-sm text-white/70'>{copy.facts.subjects}</p>
                            </div>
                        </div>

                        <div className='flex flex-col justify-between gap-4 rounded-[5px] bg-white p-5 shadow-[0_24px_48px_-24px_rgba(0,0,0,0.5)] transition-[translate] duration-300 hover:-translate-y-1'>
                            <div className='flex flex-wrap gap-1.5'>
                                {levelNames.slice(0, 3).map((name) => (
                                    <span
                                        key={name}
                                        className='rounded-[4px] bg-navy-soft px-2 py-1 text-[11px] font-semibold text-navy'>
                                        {name}
                                    </span>
                                ))}
                            </div>
                            <div>
                                <p className='font-poppins text-4xl font-semibold text-navy tabular-nums'>
                                    <CountUp value={String(courses.length)} />
                                </p>
                                <p className='mt-1 text-sm text-ink-muted'>{copy.facts.courses}</p>
                            </div>
                        </div>

                        <PhotoTile image={photos[1]} className='aspect-[4/3.6]'>
                            <a
                                href={site.googleReviews.url}
                                target='_blank'
                                rel='noopener noreferrer'
                                className='absolute inset-x-3 bottom-3 flex items-center gap-3 rounded-[5px] bg-white p-3 shadow-lg transition-[translate] duration-300 hover:-translate-y-0.5'>
                                <span className='font-poppins text-2xl font-semibold text-navy'>
                                    {site.googleReviews.rating}
                                </span>
                                <span className='flex flex-col'>
                                    <span className='flex text-amber-400' aria-hidden='true'>
                                        {Array.from({ length: 5 }, (_, index) => (
                                            <Star key={index} className='size-3.5 fill-current' />
                                        ))}
                                    </span>
                                    <span className='text-[11px] text-ink-muted'>{site.googleReviews.count}</span>
                                </span>
                            </a>
                        </PhotoTile>
                    </div>
                </Reveal>
            </Container>
        </section>
    );
}
