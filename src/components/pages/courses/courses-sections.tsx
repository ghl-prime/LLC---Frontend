import Image from 'next/image';
import Link from 'next/link';

import { ArrowRight, CircleCheck, Headset, Mail, Phone, Route, Sparkles } from 'lucide-react';

import { BrandLogo } from '@/components/layout/brand-logo';
import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { Eyebrow, Heading, Text } from '@/components/shared/typography';
import { coursesExplorer as explorerFallback } from '@/content/courses';
import { getCourseCards, getPageSection, getSiteConfig } from '@/lib/api';
import { SubjectIcon } from '@/lib/subject-icons';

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
    const image = courses.find((course) => course.category === subject && course.image)?.image;

    return (
        <section className='bg-surface-soft pb-16 lg:pb-24'>
            <Container>
                <Reveal
                    animation='zoomIn'
                    className='group relative isolate overflow-hidden rounded-[5px] bg-navy-dark px-6 py-12 sm:px-12 lg:px-16 lg:py-16'>
                    {image ? (
                        <Image
                            src={image.src}
                            alt=''
                            fill
                            sizes='(min-width: 1300px) 1260px, 100vw'
                            className='-z-20 object-cover opacity-60 transition-[scale] duration-[1.4s] ease-out group-hover:scale-105'
                        />
                    ) : null}
                    <div
                        aria-hidden='true'
                        className='absolute inset-0 -z-10 bg-linear-to-r from-navy-dark via-navy-dark/90 to-navy-dark/30'
                    />
                    <div className='max-w-[560px]'>
                        <span className='flex w-fit rounded-[5px] bg-white px-3 py-2'>
                            <BrandLogo className='h-10' sizes='80px' />
                        </span>
                        <p className='mt-6 flex items-center gap-2 text-sm font-medium text-coral'>
                            <SubjectIcon subject={subject} className='size-4' />
                            {copy.promo.eyebrow}
                        </p>
                        <Heading variant='h2' tone='white' className='mt-3'>
                            Build Your Future in {subject}
                        </Heading>
                        <Text variant='lead' className='mt-4 text-white/80'>
                            {copy.promo.text.replace('{count}', String(count))}
                        </Text>
                        <Link
                            href={`/courses?${new URLSearchParams({ category: subject })}#directory`}
                            className='btn-premium mt-8 inline-flex h-12 items-center gap-2 rounded-[5px] bg-coral px-6 text-sm font-semibold text-white [--btn-fill:var(--color-surface)] hover:text-navy'>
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
                            <Eyebrow className='inline-flex w-fit items-center gap-2 rounded-[5px] bg-coral-soft px-3 py-1.5'>
                                <Route className='size-4' aria-hidden='true' />
                                {pathway.eyebrow}
                            </Eyebrow>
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
                                    <span className='rounded-[4px] bg-coral-soft px-2 py-1 text-xs font-semibold text-coral'>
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

/** Photo band with the admissions pitch on the left and a glass contact card with a checklist on the right. */
export async function CoursesHelp() {
    const [{ helpSection }, site] = await Promise.all([
        getPageSection('courses', 'coursesExplorer', explorerFallback),
        getSiteConfig()
    ]);
    const phone = site.phones[0];
    return (
        <section className='relative isolate overflow-hidden bg-navy-dark py-20 lg:py-28'>
            <Image src='/images/home/advisors.webp' alt='' fill sizes='100vw' className='-z-20 object-cover' />
            <div
                aria-hidden='true'
                className='absolute inset-0 -z-10 bg-linear-to-r from-navy-dark via-navy-dark/85 to-navy-dark/60'
            />
            <Container className='grid items-center gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-16'>
                <div>
                    <Reveal>
                        <Eyebrow className='inline-flex w-fit items-center gap-2 rounded-[5px] border border-white/25 bg-white/10 px-3 py-1.5 text-white backdrop-blur-md'>
                            <Headset className='size-4' aria-hidden='true' />
                            {helpSection.eyebrow}
                        </Eyebrow>
                    </Reveal>
                    <Reveal delay={stagger(1)}>
                        <Heading variant='h2' tone='white' className='mt-4 max-w-[520px]'>
                            {helpSection.title}
                        </Heading>
                    </Reveal>
                    <Reveal delay={stagger(2)}>
                        <Text variant='lead' className='mt-4 max-w-[520px] text-white/80'>
                            {helpSection.text}
                        </Text>
                    </Reveal>
                    <Reveal delay={stagger(3)} className='mt-8 flex flex-wrap gap-3'>
                        <Link
                            href={helpSection.primary.href}
                            className='btn-premium inline-flex h-12 items-center gap-2 rounded-[5px] bg-coral px-6 text-sm font-semibold text-white [--btn-fill:var(--color-surface)] hover:text-navy'>
                            <Sparkles className='size-4' aria-hidden='true' />
                            {helpSection.primary.label}
                        </Link>
                        <Link
                            href={helpSection.secondary.href}
                            className='inline-flex h-12 items-center rounded-[5px] border border-white/30 px-6 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-navy active:scale-[0.98]'>
                            {helpSection.secondary.label}
                        </Link>
                    </Reveal>
                </div>

                <Reveal delay={stagger(2)} animation='fadeInLeft'>
                    <div className='rounded-[5px] border border-white/20 bg-white/10 p-6 text-white backdrop-blur-xl sm:p-8'>
                        <p className='text-sm font-medium text-white/60'>{helpSection.deskLabel}</p>
                        <div className='mt-4 flex flex-col gap-3'>
                            {phone ? (
                                <a
                                    href={phone.href}
                                    className='group flex items-center gap-3 font-poppins text-xl font-semibold transition-colors hover:text-coral'>
                                    <span className='flex size-11 items-center justify-center rounded-full bg-coral text-white transition-[rotate] duration-300 group-hover:-rotate-12'>
                                        <Phone className='size-5' aria-hidden='true' />
                                    </span>
                                    <span className='tabular-nums'>{phone.display}</span>
                                </a>
                            ) : null}
                            <a
                                href={`mailto:${site.email}`}
                                className='group flex items-center gap-3 text-base font-medium break-all transition-colors hover:text-coral'>
                                <span className='flex size-11 shrink-0 items-center justify-center rounded-full bg-white/15 transition-[rotate] duration-300 group-hover:-rotate-12'>
                                    <Mail className='size-5' aria-hidden='true' />
                                </span>
                                {site.email}
                            </a>
                        </div>
                        <ul className='mt-6 flex flex-col gap-3 border-t border-white/15 pt-6'>
                            {helpSection.checklist.map((item) => (
                                <li key={item} className='flex items-center gap-3 text-sm text-white/85'>
                                    <CircleCheck className='size-5 shrink-0 text-coral' aria-hidden='true' />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </Reveal>
            </Container>
        </section>
    );
}
