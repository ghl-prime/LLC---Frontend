import Image from 'next/image';
import Link from 'next/link';

import {
    ArrowUpRight,
    Brain,
    Briefcase,
    ConciergeBell,
    Cpu,
    GraduationCap,
    HardHat,
    HeartPulse,
    LayoutGrid,
    type LucideIcon,
    Music,
    Palette,
    Scale
} from 'lucide-react';

import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { Eyebrow, Heading, Text } from '@/components/shared/typography';
import { courseCategories as courseCategoriesFallback } from '@/content/home';
import { getCourseCards, getPageSection } from '@/lib/api';

const ICONS: Record<string, LucideIcon> = {
    'Business & Management': Briefcase,
    'Computing & Technology': Cpu,
    'Health & Social Care': HeartPulse,
    'Hospitality & Tourism': ConciergeBell,
    'Fashion & Creative Arts': Palette,
    Psychology: Brain,
    'Music and Performing Arts': Music,
    Law: Scale,
    'Construction & Built Environment': HardHat,
    'Foundation & Pathways': GraduationCap
};

/** Photos for subjects whose courses have none yet. */
const FALLBACK_IMAGES: Record<string, { src: string; alt: string }> = {
    'Music and Performing Arts': { src: '/images/home/subjects/music.webp', alt: 'Microphone on a lit stage' }
};

interface Category {
    name: string;
    count: number;
    image?: { src: string; alt: string };
}

/**
 * Subject tiles built from live course data (largest first). On hover a photo from one of the subject's courses
 * fades in behind the tile under a navy wash, the text turns white and the arrow turns coral. The last tile links
 * to the full course list.
 */
export async function CourseCategoriesSection() {
    const [copy, courses] = await Promise.all([
        getPageSection('home', 'courseCategories', courseCategoriesFallback),
        getCourseCards()
    ]);

    const byName = new Map<string, Category>();
    for (const course of courses) {
        if (!course.category) continue;
        const entry = byName.get(course.category) ?? { name: course.category, count: 0 };
        entry.count += 1;
        if (!entry.image && course.image) entry.image = { src: course.image.src, alt: course.image.alt };
        byName.set(course.category, entry);
    }
    for (const entry of byName.values()) entry.image ??= FALLBACK_IMAGES[entry.name];
    const all = [...byName.values()].toSorted((a, b) => b.count - a.count);
    const shown = all.slice(0, copy.max);
    // The "All courses" tile shows a photo plus a stack of subject thumbnails, starting with subjects not shown above.
    const withImages = [...all.slice(copy.max), ...shown].filter((category) => category.image);
    const allImage = withImages[0]?.image;
    const thumbs = withImages.slice(1, 5);
    const hidden = Math.max(all.length - shown.length, 0);
    const intro = copy.intro.replace('{total}', String(courses.length)).replace('{subjects}', String(all.length));

    return (
        <section className='bg-surface-soft py-16 lg:py-24'>
            <Container>
                <div className='grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:items-end lg:gap-16'>
                    <div>
                        <Reveal>
                            <Eyebrow className='inline-flex w-fit items-center gap-2 rounded-[5px] bg-white px-3 py-1.5 shadow-sm'>
                                <LayoutGrid className='size-4' aria-hidden='true' />
                                {copy.eyebrow}
                            </Eyebrow>
                        </Reveal>
                        <Reveal delay={stagger(1)}>
                            <Heading variant='h2' tone='ink' className='mt-4'>
                                {copy.title}
                            </Heading>
                        </Reveal>
                    </div>
                    <Reveal delay={stagger(2)}>
                        <Text variant='lead' className='max-w-[440px] lg:ml-auto'>
                            {intro}
                        </Text>
                    </Reveal>
                </div>

                <ul className='mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4'>
                    {shown.map((category, index) => {
                        const Icon = ICONS[category.name] ?? GraduationCap;
                        return (
                            <Reveal key={category.name} as='li' delay={stagger(index, 3)}>
                                <Link
                                    href={`/courses?${new URLSearchParams({ category: category.name })}`}
                                    className='group relative isolate flex h-full min-h-[220px] flex-col overflow-hidden rounded-[5px] bg-navy-dark p-6 transition-[box-shadow,translate] duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(32,50,106,0.55)] focus-visible:ring-2 focus-visible:ring-coral focus-visible:outline-none motion-reduce:hover:translate-y-0'>
                                    {category.image ? (
                                        <Image
                                            src={category.image.src}
                                            alt=''
                                            fill
                                            sizes='(min-width: 1024px) 300px, 50vw'
                                            className='-z-20 object-cover transition-[scale] duration-700 ease-out group-hover:scale-110 motion-reduce:group-hover:scale-100'
                                        />
                                    ) : null}
                                    <span
                                        aria-hidden='true'
                                        className='absolute inset-0 -z-10 bg-linear-to-t from-navy-dark via-navy-dark/70 to-navy-dark/25 transition-colors duration-500 group-hover:via-navy/60'
                                    />

                                    <span className='flex items-start justify-between'>
                                        <span className='flex size-12 items-center justify-center rounded-[5px] bg-white/15 text-white backdrop-blur-md transition-colors duration-300 group-hover:bg-coral'>
                                            <Icon className='size-[22px]' aria-hidden='true' />
                                        </span>
                                        <span className='flex size-9 items-center justify-center rounded-full border border-white/40 text-white transition-[background-color,border-color,color,rotate] duration-300 group-hover:rotate-45 group-hover:border-white group-hover:bg-white group-hover:text-navy'>
                                            <ArrowUpRight className='size-4' aria-hidden='true' />
                                        </span>
                                    </span>
                                    <span aria-hidden='true' className='min-h-6 flex-1' />
                                    <span className='font-poppins text-lg leading-snug font-semibold text-white'>
                                        {category.name}
                                    </span>
                                    <span className='mt-1 text-sm text-white/75'>
                                        {category.count} {category.count === 1 ? 'course' : 'courses'}
                                    </span>
                                </Link>
                            </Reveal>
                        );
                    })}

                    <Reveal as='li' delay={stagger(shown.length, 3)}>
                        <Link
                            href={copy.allHref}
                            className='group relative isolate flex h-full min-h-[220px] flex-col justify-between overflow-hidden rounded-[5px] bg-coral p-6 text-white transition-[box-shadow,translate] duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(255,101,117,0.7)] focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2 focus-visible:outline-none motion-reduce:hover:translate-y-0'>
                            {allImage ? (
                                <Image
                                    src={allImage.src}
                                    alt=''
                                    fill
                                    sizes='(min-width: 1024px) 300px, 50vw'
                                    className='-z-20 object-cover transition-[scale] duration-700 ease-out group-hover:scale-110 motion-reduce:group-hover:scale-100'
                                />
                            ) : null}
                            <span
                                aria-hidden='true'
                                className='absolute inset-0 -z-10 bg-linear-to-br from-coral/95 via-coral/85 to-navy/80'
                            />
                            <span className='flex items-start justify-between'>
                                <span className='flex -space-x-3'>
                                    {thumbs.map((category) => (
                                        <span
                                            key={category.name}
                                            className='relative size-10 overflow-hidden rounded-full border-2 border-white bg-navy transition-[translate] duration-300 group-hover:-translate-y-1'>
                                            <Image
                                                src={category.image!.src}
                                                alt=''
                                                fill
                                                sizes='40px'
                                                className='object-cover'
                                            />
                                        </span>
                                    ))}
                                    {hidden > 0 ? (
                                        <span className='relative flex size-10 items-center justify-center rounded-full border-2 border-white bg-navy text-xs font-semibold'>
                                            +{hidden}
                                        </span>
                                    ) : null}
                                </span>
                                <span className='flex size-9 items-center justify-center rounded-full border border-white/60 transition-[background-color,color,rotate] duration-300 group-hover:rotate-45 group-hover:bg-white group-hover:text-coral'>
                                    <ArrowUpRight className='size-4' aria-hidden='true' />
                                </span>
                            </span>
                            <span aria-hidden='true' className='min-h-6 flex-1' />
                            <span className='font-poppins text-4xl font-semibold tabular-nums'>{courses.length}</span>
                            <span className='mt-1 block font-poppins text-lg font-semibold'>{copy.allLabel}</span>
                            <span className='mt-0.5 block text-sm text-white/85'>Across {all.length} subjects</span>
                        </Link>
                    </Reveal>
                </ul>
            </Container>
        </section>
    );
}
