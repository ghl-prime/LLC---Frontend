import Image from 'next/image';
import Link from 'next/link';

import { ArrowRight, Mail, Phone } from 'lucide-react';

import { BrandLogo } from '@/components/layout/brand-logo';
import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { EyebrowPill, Heading, LlcCrest, Text } from '@/components/shared/typography';
import { Button } from '@/components/ui/button';
import { coursesExplorer as explorerFallback } from '@/content/courses';
import { getCourseCards, getPageSection, getSiteConfig } from '@/lib/api';

/** Navy banner for the subject with the most courses, over one of its photos. */
export async function CoursesPromo() {
    const [copy, courses] = await Promise.all([
        getPageSection('courses', 'coursesExplorer', explorerFallback),
        getCourseCards()
    ]);
    const counts = new Map<string, number>();
    for (const course of courses)
        if (course.category) counts.set(course.category, (counts.get(course.category) ?? 0) + 1);
    const [subject, count] = [...counts.entries()].toSorted((a, b) => b[1] - a[1])[0] ?? [];
    if (!subject || !count) return null;

    return (
        <section className='bg-surface-soft pb-16 lg:pb-24'>
            <Container>
                <Reveal
                    animation='zoomIn'
                    className='group relative isolate overflow-hidden rounded-[5px] bg-navy-dark px-6 py-12 sm:px-12 lg:px-16 lg:py-16'>
                    <Image
                        src='/images/courses/promo-bg.webp'
                        alt=''
                        fill
                        sizes='(min-width: 1300px) 1260px, 100vw'
                        className='-z-20 object-cover transition-[scale] duration-[1.4s] ease-out group-hover:scale-105'
                    />
                    <div
                        aria-hidden='true'
                        className='absolute inset-0 -z-10 bg-linear-to-r from-navy-dark/90 via-navy-dark/55 to-transparent'
                    />
                    <div className='max-w-[560px]'>
                        <span className='flex w-fit rounded-[5px] bg-white px-3 py-2'>
                            <BrandLogo className='h-10' sizes='80px' />
                        </span>
                        <EyebrowPill className='mt-6' icon={<LlcCrest />}>
                            {copy.promo.eyebrow}
                        </EyebrowPill>
                        <Heading variant='h2' tone='white' className='mt-3'>
                            Build Your Future in {subject} at a Leading UK University
                        </Heading>
                        <Text variant='lead' className='mt-4 text-white/80'>
                            {copy.promo.text.replace('{count}', String(count))} Our advisers help you compare courses,
                            check entry requirements and apply, free of charge.
                        </Text>
                        <Link
                            href={`/courses?${new URLSearchParams({ category: subject })}#directory`}
                            className='btn-primary mt-8 inline-flex h-12 items-center gap-2 rounded-control px-6 text-sm font-semibold btn-premium'>
                            {copy.promo.cta.replace('{subject}', subject)}
                            <ArrowRight className='size-4' aria-hidden='true' />
                        </Link>
                    </div>
                </Reveal>
            </Container>
        </section>
    );
}

/** Three-stage study route (a real sequence, so the stages are numbered); the connector draws in on view. */
export async function CoursesPathway() {
    const { pathway } = await getPageSection('courses', 'coursesExplorer', explorerFallback);
    return (
        <section className='bg-white py-16 lg:py-24'>
            <Container>
                <div className='grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:items-end lg:gap-16'>
                    <div>
                        <Reveal>
                            <EyebrowPill icon={<LlcCrest />}>{pathway.eyebrow}</EyebrowPill>
                        </Reveal>
                        <Reveal delay={stagger(1)}>
                            <Heading variant='h2' tone='ink' className='mt-4 max-w-[560px]'>
                                {pathway.title}
                            </Heading>
                        </Reveal>
                    </div>
                    <Reveal delay={stagger(2)}>
                        <Text variant='lead' className='max-w-[440px] lg:ml-auto'>
                            {pathway.intro}
                        </Text>
                    </Reveal>
                </div>

                <ol className='relative mt-12 grid gap-5 md:grid-cols-3 lg:mt-14'>
                    <span
                        aria-hidden='true'
                        className='absolute top-[52px] right-[16%] left-[16%] hidden h-0.5 bg-line md:block'
                    />
                    {pathway.steps.map((step, index) => (
                        <Reveal key={step.title} as='li' delay={stagger(index, 3)} className='relative'>
                            <div className='group h-full rounded-[5px] border border-line bg-white p-6 transition-[border-color,box-shadow,translate] duration-300 hover:-translate-y-1 hover:border-coral hover:shadow-[0_24px_48px_-28px_rgba(255,101,117,0.6)]'>
                                <div className='flex items-start justify-between'>
                                    <span className='rounded-[4px] bg-navy-soft px-2 py-1 text-xs font-semibold text-navy'>
                                        {step.stage}
                                    </span>
                                    <span className='relative z-10 flex size-11 items-center justify-center rounded-full border-2 border-coral bg-white font-poppins text-lg font-semibold text-coral transition-colors duration-300 group-hover:bg-coral group-hover:text-white'>
                                        {index + 1}
                                    </span>
                                </div>
                                <h3 className='mt-6 font-poppins text-xl leading-snug font-semibold text-navy'>
                                    {step.title}
                                </h3>
                                <p className='mt-2 text-sm leading-relaxed text-ink-muted'>{step.text}</p>
                            </div>
                        </Reveal>
                    ))}
                </ol>
            </Container>
        </section>
    );
}

/** White band: admissions pitch with two buttons on the left; adviser photo, direct contacts and what's covered on the right. */
export async function CoursesHelp() {
    const [{ helpSection }, site] = await Promise.all([
        getPageSection('courses', 'coursesExplorer', explorerFallback),
        getSiteConfig()
    ]);
    const phone = site.phones[0];
    const contactLink =
        'flex items-center gap-3 rounded-md bg-surface-soft px-4 py-3 text-[15px] font-semibold text-navy transition-colors duration-150 hover:bg-navy hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy';
    return (
        <section className='bg-surface-soft py-16 lg:py-24'>
            <Container className='grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16'>
                <div>
                    <EyebrowPill icon={<LlcCrest />}>{helpSection.eyebrow}</EyebrowPill>
                    <Heading variant='h2' className='mt-4 max-w-[520px] lg:text-[40px] lg:leading-[1.15]'>
                        {helpSection.title}
                    </Heading>
                    <p className='mt-4 max-w-[520px] text-[17px] leading-[1.7] text-ink-muted'>{helpSection.text}</p>
                    <div className='mt-8 flex flex-wrap gap-3'>
                        <Button asChild variant='primary' size='cta'>
                            <Link href={helpSection.primary.href}>
                                {helpSection.primary.label}
                                <ArrowRight className='size-4' aria-hidden='true' />
                            </Link>
                        </Button>
                        <Button asChild variant='outlineNavy' size='cta'>
                            <Link href={helpSection.secondary.href}>{helpSection.secondary.label}</Link>
                        </Button>
                    </div>
                </div>

                <div className='overflow-hidden rounded-xl bg-surface'>
                    <div className='p-6 sm:p-8'>
                        <p className='font-heading text-[17px] font-semibold text-navy'>{helpSection.deskLabel}</p>
                        <div className='mt-4 grid gap-2'>
                            {phone ? (
                                <a href={phone.href} className={contactLink}>
                                    <Phone className='size-4 shrink-0' aria-hidden='true' />
                                    <span className='tabular-nums'>{phone.display}</span>
                                </a>
                            ) : null}
                            <a href={`mailto:${site.email}`} className={contactLink}>
                                <Mail className='size-4 shrink-0' aria-hidden='true' />
                                <span className='min-w-0 truncate'>{site.email}</span>
                            </a>
                        </div>
                        <ul className='mt-5 flex flex-wrap gap-2 border-t border-line pt-5'>
                            {helpSection.checklist.map((item) => (
                                <li
                                    key={item}
                                    className='rounded-md bg-navy-soft px-3 py-1.5 text-[14px] font-medium text-navy'>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </Container>
        </section>
    );
}
