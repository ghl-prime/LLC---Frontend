import Link from 'next/link';

import { ArrowUpRight } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { RefImage } from '@/components/shared/ref-image';
import { EyebrowPill, Heading, LlcCrest } from '@/components/shared/typography';
import { courseCategories as courseCategoriesFallback } from '@/content/home';
import { referenceImages } from '@/content/reference-images';
import { getCourseCards, getPageSection } from '@/lib/api';
import { cn } from '@/lib/utils';

interface Category {
    name: string;
    count: number;
    image?: { src: string; alt: string; fallback?: string; position?: string };
}

/**
 * Bento placement at lg (12 columns). The "All courses" tile takes cols 1-4 over two rows; the subjects fill
 * 5 + 3, then 4 + 4 beside it, then a full row of 4 + 4 + 4.
 */
const SPANS = [
    'lg:col-span-5',
    'lg:col-span-3',
    'lg:col-span-4',
    'lg:col-span-4',
    'lg:col-span-4',
    'lg:col-span-4',
    'lg:col-span-4'
];

/** Every tile is a link; focus uses the site's navy outline. */
const tileBase =
    'group relative isolate flex h-full flex-col justify-between overflow-hidden rounded-lg p-5 text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy';

/**
 * Photo layer + legibility scrim (as in the reference). The scrim is darkest where the text sits: navy-dark 95% at
 * the bottom edge, 70% at mid height, so white text keeps at least 5.9:1 over the lightest pixel of any photo while
 * the top of the photo stays visible. `position` keeps faces in frame (e.g. object-top for portrait-heavy photos).
 */
function TilePhoto({ image, scrim }: { image?: { src: string; fallback?: string; position?: string }; scrim: string }) {
    return (
        <>
            {image ? (
                <RefImage
                    src={image.src}
                    fallback={image.fallback}
                    alt=''
                    fill
                    className={cn(
                        '-z-20 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06] motion-reduce:transition-none motion-reduce:group-hover:scale-100',
                        image.position
                    )}
                />
            ) : null}
            <span aria-hidden='true' className={cn('absolute inset-0 -z-10', scrim)} />
        </>
    );
}

/**
 * Arrow circle in the tile corner (it marks the tile as a link). Hover fills it white with a navy arrow: one visual
 * change, colours only (navy on white 12.17:1; white outline on the scrim above 3:1).
 */
function TileArrow() {
    return (
        <span
            aria-hidden='true'
            className='absolute top-5 right-5 flex size-9 items-center justify-center rounded-full border border-white text-white transition-colors duration-150 group-hover:bg-white group-hover:text-navy motion-reduce:transition-none'>
            <ArrowUpRight className='size-4' />
        </span>
    );
}

const plural = (count: number) => `${count} ${count === 1 ? 'course' : 'courses'}`;

/**
 * Asymmetric bento of subjects built from live course data (largest first). One tall "All courses" tile anchors the
 * grid; each subject tile shows its photo under a navy scrim with the name and real course count.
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
    for (const entry of byName.values()) {
        const reference = referenceImages.categories[entry.name];
        if (reference) entry.image = { ...reference, fallback: entry.image?.src ?? reference.fallback };
    }
    const all = [...byName.values()].toSorted((a, b) => b.count - a.count);
    const shown = all.slice(0, Math.min(copy.max, SPANS.length));
    const hidden = Math.max(all.length - shown.length, 0);
    const thumbs = shown.filter((category) => category.image).slice(0, 4);

    return (
        <section aria-labelledby='course-categories-title' className='bg-surface-soft py-16 lg:py-24'>
            <Container size='wide'>
                <div className='section-head flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between'>
                    <div>
                        <EyebrowPill icon={<LlcCrest />}>{copy.eyebrow}</EyebrowPill>
                        <Heading id='course-categories-title' variant='h2' tone='navy' className='mt-3'>
                            {copy.title}
                        </Heading>
                    </div>
                    <p className='max-w-[400px] type-body text-ink-muted'>
                        {copy.intro.split(/(\{total\}|\{subjects\})/).map((part, index) =>
                            part === '{total}' || part === '{subjects}' ? (
                                <span key={index} className='font-semibold text-ink tabular-nums'>
                                    {part === '{total}' ? courses.length : all.length}
                                </span>
                            ) : (
                                part
                            )
                        )}
                    </p>
                </div>

                <ul className='mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12'>
                    <li className='reveal-on-view sm:col-span-2 lg:col-span-4 lg:row-span-2'>
                        <Link href={copy.allHref} className={cn(tileBase, 'min-h-[320px] p-6 lg:min-h-[496px]')}>
                            <TilePhoto
                                image={referenceImages.categories.all}
                                scrim='bg-linear-to-br from-crimson/90 to-navy-dark/90'
                            />
                            <TileArrow />
                            <span className='flex -space-x-2.5' aria-hidden='true'>
                                {thumbs.map((category) => (
                                    <span
                                        key={category.name}
                                        className='relative size-9 overflow-hidden rounded-full border-2 border-white bg-navy-dark'>
                                        <RefImage
                                            src={category.image!.src}
                                            fallback={category.image!.fallback}
                                            alt=''
                                            fill
                                        />
                                    </span>
                                ))}
                                {hidden > 0 ? (
                                    <span className='relative flex size-9 items-center justify-center rounded-full border-2 border-white bg-navy-dark text-[13px] font-semibold tabular-nums'>
                                        +{hidden}
                                    </span>
                                ) : null}
                            </span>
                            <span className='mt-10 block'>
                                <span className='block font-heading text-5xl leading-none font-semibold tabular-nums'>
                                    {courses.length}
                                </span>
                                <span className='mt-3 block type-h4'>{copy.allLabel}</span>
                                <span className='mt-1 block text-[15px]'>
                                    Across {all.length} UK university subjects
                                </span>
                                <span className='mt-5 block text-[15px] font-semibold'>View full directory</span>
                            </span>
                        </Link>
                    </li>

                    {shown.map((category, index) => (
                        <li key={category.name} className={cn('reveal-on-view', SPANS[index])}>
                            <Link
                                href={`/courses?${new URLSearchParams({ category: category.name })}`}
                                className={cn(tileBase, 'min-h-[220px] justify-end lg:min-h-[240px]')}>
                                <TilePhoto
                                    image={category.image}
                                    scrim='bg-linear-to-t from-navy-dark/95 via-navy-dark/70 via-50% to-navy-dark/15'
                                />
                                {index === 0 ? (
                                    <span className='absolute top-5 left-5 rounded-sm bg-surface px-2 py-0.5 text-[13px] font-semibold text-navy'>
                                        Most courses
                                    </span>
                                ) : null}
                                <TileArrow />
                                <span className='type-h4'>{category.name}</span>
                                <span className='mt-1 text-[15px] tabular-nums'>{plural(category.count)}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </Container>
        </section>
    );
}
