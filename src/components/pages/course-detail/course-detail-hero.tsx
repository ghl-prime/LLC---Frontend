import Image from 'next/image';
import Link from 'next/link';

import { ArrowDown, ArrowRight, ChevronRight, Clock, GraduationCap } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { Heading, Text } from '@/components/shared/typography';
import { imageUnoptimized } from '@/lib/api/config';
import { SubjectIcon } from '@/lib/subject-icons';
import type { Course, ImageAsset } from '@/types';

interface CourseDetailHeroProps {
    course: Course;
    image: ImageAsset;
    applyCta: { label: string; href: string };
    /** Anchor of the first content section after "About" (usually the modules). */
    exploreHref?: string;
    exploreLabel: string;
}

/**
 * Course banner: navy field with a faint campus photo, breadcrumb, subject/level/duration badges, title, summary and
 * two actions on the left; the course photo in a framed panel on the right.
 */
export function CourseDetailHero({ course, image, applyCta, exploreHref, exploreLabel }: CourseDetailHeroProps) {
    return (
        <section className='relative isolate overflow-hidden bg-navy-dark py-12 lg:py-16'>
            <Image
                src={image.src}
                alt=''
                fill
                priority
                unoptimized={imageUnoptimized(image.src)}
                sizes='100vw'
                className='-z-20 object-cover opacity-25 blur-[2px]'
            />
            <div
                aria-hidden='true'
                className='absolute inset-0 -z-10 bg-linear-to-r from-navy-dark via-navy-dark/95 to-navy/80'
            />
            <Container className='grid items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-14'>
                <div>
                    <nav aria-label='Breadcrumb'>
                        <ol className='flex flex-wrap items-center gap-1.5 text-sm text-white/65'>
                            <li>
                                <Link href='/' className='transition-colors hover:text-white'>
                                    Home
                                </Link>
                            </li>
                            <li className='flex items-center gap-1.5'>
                                <ChevronRight className='size-3.5' aria-hidden='true' />
                                <Link href='/courses' className='transition-colors hover:text-white'>
                                    Courses
                                </Link>
                            </li>
                            <li aria-current='page' className='flex min-w-0 items-center gap-1.5 text-white'>
                                <ChevronRight className='size-3.5 shrink-0 text-white/65' aria-hidden='true' />
                                <span className='line-clamp-1'>{course.title}</span>
                            </li>
                        </ol>
                    </nav>

                    <Reveal>
                        <ul className='mt-6 flex flex-wrap gap-2'>
                            {course.category ? (
                                <li className='inline-flex items-center gap-1.5 rounded-[4px] bg-coral px-2.5 py-1 text-xs font-semibold text-white'>
                                    <SubjectIcon subject={course.category} className='size-3.5' />
                                    {course.category}
                                </li>
                            ) : null}
                            {course.level ? (
                                <li className='inline-flex items-center gap-1.5 rounded-[4px] bg-white/15 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-md'>
                                    <GraduationCap className='size-3.5' aria-hidden='true' />
                                    {course.level}
                                </li>
                            ) : null}
                            {course.duration ? (
                                <li className='inline-flex items-center gap-1.5 rounded-[4px] bg-white/15 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-md'>
                                    <Clock className='size-3.5' aria-hidden='true' />
                                    {course.duration}
                                </li>
                            ) : null}
                        </ul>
                    </Reveal>
                    <Reveal delay={stagger(1)}>
                        <Heading
                            as='h1'
                            variant='h1'
                            tone='white'
                            balance
                            className='mt-5 text-[32px] leading-[1.15] sm:text-[40px] lg:text-[48px]'>
                            {course.title}
                        </Heading>
                    </Reveal>
                    {course.description ? (
                        <Reveal delay={stagger(2)}>
                            <Text variant='lead' className='mt-5 line-clamp-4 max-w-[600px] text-white/80'>
                                {course.description}
                            </Text>
                        </Reveal>
                    ) : null}
                    <Reveal delay={stagger(3)} className='mt-8 flex flex-wrap gap-3'>
                        <Link
                            href={applyCta.href}
                            className='btn-premium inline-flex h-12 items-center gap-2 rounded-[5px] bg-coral px-6 text-sm font-semibold text-white [--btn-fill:var(--color-surface)] hover:text-navy'>
                            {applyCta.label}
                            <ArrowRight className='size-4' aria-hidden='true' />
                        </Link>
                        {exploreHref ? (
                            <a
                                href={exploreHref}
                                className='inline-flex h-12 items-center gap-2 rounded-[5px] border border-white/30 bg-white/10 px-6 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white hover:text-navy active:scale-[0.98]'>
                                {exploreLabel}
                                <ArrowDown className='size-4' aria-hidden='true' />
                            </a>
                        ) : null}
                    </Reveal>
                </div>

                <Reveal delay={stagger(2)} animation='fadeInLeft' className='hidden lg:block'>
                    <div className='group relative aspect-[4/3] overflow-hidden rounded-[5px] border-4 border-white/15 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)]'>
                        <Image
                            src={image.src}
                            alt={image.alt || course.title}
                            fill
                            unoptimized={imageUnoptimized(image.src)}
                            sizes='520px'
                            className='object-cover transition-[scale] duration-[1.2s] ease-out group-hover:scale-105'
                        />
                    </div>
                </Reveal>
            </Container>
        </section>
    );
}
