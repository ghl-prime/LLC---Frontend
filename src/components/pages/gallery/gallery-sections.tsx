import Image from 'next/image';
import Link from 'next/link';

import { ArrowDown, ChevronRight } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { galleryPage as galleryFallback } from '@/content/gallery';
import { getPageSection } from '@/lib/api';

import { GalleryGrid } from './gallery-grid';

const getGallery = () => getPageSection('about-us', 'galleryPage', galleryFallback);

/** One brand colour per word of the headline, matching the footer wordmark (navy, coral, blue). */
const WORDS = [
    { text: 'Explore', className: 'text-navy' },
    { text: 'Best', className: 'text-coral' },
    { text: 'Moments', className: 'text-sky-600' }
];

/**
 * Gallery hero on white: the page title set very large in the three brand colours, then the intro beside one tile
 * per photo set (three round thumbnails and the count), each linking to the grid.
 */
export async function GalleryHero() {
    const gallery = await getGallery();
    const sets = gallery.filters
        .filter((item) => item.value !== 'all')
        .map((item) => {
            const photos = gallery.photos.filter((photo) => photo.category === item.value);
            return { value: item.value, label: item.label, count: photos.length, thumbs: photos.slice(0, 3) };
        });

    return (
        <section className='bg-surface pt-8 pb-14 lg:pt-12 lg:pb-16'>
            <Container size='wide'>
                <nav aria-label='Breadcrumb'>
                    <ol className='flex items-center gap-1.5 text-sm text-ink-muted'>
                        <li>
                            <Link href='/' className='transition-colors duration-150 hover:text-navy'>
                                Home
                            </Link>
                        </li>
                        <li className='flex items-center gap-1.5'>
                            <ChevronRight className='size-3.5' aria-hidden='true' />
                            <Link href='/about-us' className='transition-colors duration-150 hover:text-navy'>
                                About Us
                            </Link>
                        </li>
                        <li className='flex items-center gap-1.5'>
                            <ChevronRight className='size-3.5' aria-hidden='true' />
                            <span aria-current='page' className='text-navy'>
                                {gallery.eyebrow}
                            </span>
                        </li>
                    </ol>
                </nav>

                <h1 className='mt-8 lg:mt-10'>
                    <span className='sr-only'>{gallery.title}</span>
                    <span
                        aria-hidden='true'
                        className='flex flex-wrap gap-x-[0.22em] gap-y-[0.05em] font-poppins text-[12vw] leading-[0.95] font-bold tracking-[-0.035em] sm:text-[8.5vw] xl:text-[104px]'>
                        {WORDS.map((word, index) => (
                            <span
                                key={word.text}
                                style={{ animationDelay: `${index * 120}ms` }}
                                className={`${word.className} animate-rise-in`}>
                                {word.text}
                            </span>
                        ))}
                    </span>
                </h1>

                <div className='mt-10 grid gap-10 border-t border-line pt-10 lg:mt-12 lg:grid-cols-12 lg:gap-12'>
                    <Reveal className='flex flex-col justify-between gap-8 lg:col-span-5'>
                        <p className='max-w-[34rem] text-lg leading-relaxed text-pretty text-ink-muted'>
                            {gallery.description}
                        </p>
                        <a
                            href='#photos'
                            className='btn-premium inline-flex h-12 w-fit items-center gap-2 rounded-[5px] bg-navy px-6 text-sm font-semibold text-white [--btn-fill:var(--color-coral)]'>
                            Browse all {gallery.photos.length} photos
                            <ArrowDown className='size-4' aria-hidden='true' />
                        </a>
                    </Reveal>
                    <ul className='grid gap-3 sm:grid-cols-3 lg:col-span-7'>
                        {sets.map((set, index) => (
                            <Reveal as='li' key={set.label} delay={stagger(index + 1)}>
                                <a
                                    href={`#photos-${set.value}`}
                                    className='group flex h-full flex-col justify-between gap-6 rounded-[5px] border border-line bg-surface-soft p-5 transition-colors duration-300 hover:border-navy hover:bg-navy focus-visible:ring-2 focus-visible:ring-coral focus-visible:outline-none'>
                                    <span className='flex -space-x-3'>
                                        {set.thumbs.map((photo) => (
                                            <span
                                                key={photo.src}
                                                className='relative size-12 overflow-hidden rounded-full border-2 border-surface transition-colors duration-300 group-hover:border-navy'>
                                                <Image
                                                    src={photo.src}
                                                    alt=''
                                                    fill
                                                    sizes='48px'
                                                    className='object-cover object-[center_25%]'
                                                />
                                            </span>
                                        ))}
                                    </span>
                                    <span>
                                        <span className='block font-poppins text-[40px] leading-none font-semibold text-navy tabular-nums transition-colors duration-300 group-hover:text-white'>
                                            {set.count}
                                        </span>
                                        <span className='mt-2 block text-sm font-medium text-ink-muted transition-colors duration-300 group-hover:text-white/75'>
                                            {set.label}
                                        </span>
                                    </span>
                                </a>
                            </Reveal>
                        ))}
                    </ul>
                </div>
            </Container>
        </section>
    );
}

/** The filterable photo grid. */
export async function GalleryBody() {
    const gallery = await getGallery();
    return (
        <section id='photos' className='scroll-mt-24 bg-surface py-16 lg:py-20'>
            <Container size='wide'>
                <GalleryGrid photos={gallery.photos} filters={gallery.filters} />
            </Container>
        </section>
    );
}

/** Closing call to action. */
export async function GalleryCta() {
    const { cta } = await getGallery();
    return (
        <section className='bg-surface pb-16 lg:pb-24'>
            <Container size='wide'>
                <Reveal className='flex flex-col gap-6 rounded-[5px] bg-navy p-8 text-white sm:p-12 lg:flex-row lg:items-center lg:justify-between'>
                    <div>
                        <h2 className='font-poppins text-[28px] leading-tight font-semibold sm:text-[36px]'>
                            {cta.title}
                        </h2>
                        <p className='mt-2 text-lg text-white/75'>{cta.text}</p>
                    </div>
                    <div className='flex flex-wrap gap-3'>
                        <Link
                            href={cta.primary.href}
                            className='btn-premium inline-flex h-12 items-center rounded-[5px] bg-coral px-6 text-sm font-semibold text-white [--btn-fill:var(--color-surface)] hover:text-navy'>
                            {cta.primary.label}
                        </Link>
                        <Link
                            href={cta.secondary.href}
                            className='btn-premium inline-flex h-12 items-center rounded-[5px] border border-white/40 px-6 text-sm font-semibold text-white [--btn-fill:var(--color-surface)] hover:text-navy'>
                            {cta.secondary.label}
                        </Link>
                    </div>
                </Reveal>
            </Container>
        </section>
    );
}
