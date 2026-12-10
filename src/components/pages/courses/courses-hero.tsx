import Image from 'next/image';
import Link from 'next/link';

import { ArrowDown, BookOpen, ChevronRight, CircleCheck, MessageCircle, Search, Star } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { CountUp, Reveal, stagger } from '@/components/motion';
import { Eyebrow, Heading, Text } from '@/components/shared/typography';
import { coursesPage as coursesPageFallback, coursesExplorer as explorerFallback } from '@/content/courses';
import { getCourseCards, getPageSection, getSiteConfig } from '@/lib/api';

/**
 * Course finder banner: campus photo under a navy wash. Copy, two actions and trust ticks on the left; on the right a
 * compact finder panel (keyword search, level chips, three figures); the subject list lives in the sections below.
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
        return [...counts.entries()].toSorted((a, b) => b[1] - a[1]);
    };
    const subjectCounts = byFrequency(courses.map((course) => course.category));
    const levelNames = byFrequency(courses.map((course) => course.level)).map(([name]) => name);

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
                    <div className='rounded-[20px] bg-white p-5 text-navy shadow-[0_40px_80px_-30px_rgb(0_0_0/0.55)] sm:p-7'>
                        <p className='font-poppins text-lg font-semibold'>Start your search</p>
                        <form action='/courses#directory' method='get' role='search' className='mt-4 flex gap-2'>
                            <label className='relative flex-1'>
                                <span className='sr-only'>Search courses</span>
                                <Search
                                    className='pointer-events-none absolute top-1/2 left-4 size-[18px] -translate-y-1/2 text-ink-muted'
                                    aria-hidden='true'
                                />
                                <input
                                    type='search'
                                    name='q'
                                    placeholder='Course, subject or university'
                                    className='h-12 w-full rounded-[10px] border border-line bg-[#F6F7FB] pr-3 pl-11 text-[15px] text-navy placeholder:text-ink-muted focus:border-navy focus:bg-white focus:outline-none'
                                />
                            </label>
                            <button
                                type='submit'
                                className='h-12 shrink-0 rounded-[10px] bg-coral px-5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-crimson'>
                                Search
                            </button>
                        </form>

                        <div className='mt-4 flex flex-wrap gap-2'>
                            {levelNames.slice(0, 4).map((name) => (
                                <Link
                                    key={name}
                                    href={`/courses?level=${encodeURIComponent(name)}#directory`}
                                    className='rounded-full border border-line px-3 py-1.5 text-[13px] font-medium text-navy transition-colors duration-200 hover:border-navy hover:bg-navy hover:text-white'>
                                    {name}
                                </Link>
                            ))}
                        </div>

                        <dl className='mt-6 grid grid-cols-3 divide-x divide-line rounded-[12px] bg-[#F6F7FB] py-4 text-center'>
                            <div>
                                <dd className='font-poppins text-2xl font-semibold tabular-nums'>
                                    <CountUp value={String(courses.length)} />
                                </dd>
                                <dt className='mt-0.5 text-xs text-ink-muted'>{copy.facts.courses}</dt>
                            </div>
                            <div>
                                <dd className='font-poppins text-2xl font-semibold tabular-nums'>
                                    <CountUp value={String(subjectCounts.length)} />
                                </dd>
                                <dt className='mt-0.5 text-xs text-ink-muted'>{copy.facts.subjects}</dt>
                            </div>
                            <div>
                                <dd className='flex items-center justify-center gap-1 font-poppins text-2xl font-semibold'>
                                    {site.googleReviews.rating}
                                    <Star className='size-4 fill-star text-star' aria-hidden='true' />
                                </dd>
                                <dt className='mt-0.5 text-xs text-ink-muted'>Google rating</dt>
                            </div>
                        </dl>
                    </div>
                </Reveal>
            </Container>
        </section>
    );
}
