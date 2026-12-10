import Link from 'next/link';

import { ArrowDown, ChevronRight } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { galleryPage as galleryFallback } from '@/content/gallery';
import { getPageSection } from '@/lib/api';

import { GalleryGrid } from './gallery-grid';

const getGallery = () => getPageSection('about-us', 'galleryPage', galleryFallback);

/**
 * Gallery hero: the page title set very large, its letters cut out of the group photo outside a partner university
 * (the photo settles inside the type once on load). Below a rule: the intro and how many photos each set holds.
 */
export async function GalleryHero() {
    const gallery = await getGallery();
    /** A sharp strip of 12 student photos side by side (each letter shows whole faces, not one stretched photo). */
    const fill = '/images/gallery/hero-strip.webp';
    const sets = gallery.filters
        .filter((item) => item.value !== 'all')
        .map((item) => ({
            label: item.label,
            count: gallery.photos.filter((photo) => photo.category === item.value).length
        }));

    return (
        <section className='relative isolate overflow-hidden bg-navy pt-8 pb-14 text-white lg:pt-12 lg:pb-16'>
            <Container size='wide'>
                <nav aria-label='Breadcrumb'>
                    <ol className='flex items-center gap-1.5 text-sm text-white/65'>
                        <li>
                            <Link href='/' className='transition-colors duration-150 hover:text-white'>
                                Home
                            </Link>
                        </li>
                        <li className='flex items-center gap-1.5'>
                            <ChevronRight className='size-3.5' aria-hidden='true' />
                            <Link href='/about-us' className='transition-colors duration-150 hover:text-white'>
                                About Us
                            </Link>
                        </li>
                        <li className='flex items-center gap-1.5'>
                            <ChevronRight className='size-3.5' aria-hidden='true' />
                            <span aria-current='page' className='text-white'>
                                {gallery.eyebrow}
                            </span>
                        </li>
                    </ol>
                </nav>

                <h1 className='mt-8 lg:mt-10'>
                    <span className='sr-only'>{gallery.title}</span>
                    <span
                        aria-hidden='true'
                        style={{ backgroundImage: `url(${fill})` }}
                        className='block animate-type-settle bg-[length:auto_100%] bg-clip-text bg-[position:0%_50%] bg-repeat-x font-poppins text-[19.5vw] leading-[0.85] font-bold tracking-[-0.045em] whitespace-nowrap text-transparent sm:text-[19vw] xl:text-[268px]'>
                        Life at LLC
                    </span>
                </h1>

                <div className='mt-8 grid gap-8 border-t border-white/15 pt-8 lg:mt-10 lg:grid-cols-12 lg:gap-10'>
                    <Reveal className='lg:col-span-6'>
                        <p className='max-w-[34rem] text-lg leading-relaxed text-pretty text-white/75'>
                            {gallery.description}
                        </p>
                    </Reveal>
                    <Reveal delay={stagger(1)} className='lg:col-span-6'>
                        <dl className='grid grid-cols-3 gap-px overflow-hidden rounded-[5px] bg-white/15'>
                            {sets.map((set) => (
                                <div key={set.label} className='bg-navy p-4 sm:p-5'>
                                    <dd className='font-poppins text-[32px] leading-none font-semibold tabular-nums sm:text-[40px]'>
                                        {set.count}
                                    </dd>
                                    <dt className='mt-2 text-sm leading-snug text-white/65'>{set.label}</dt>
                                </div>
                            ))}
                        </dl>
                        <a
                            href='#photos'
                            className='group mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-coral focus-visible:ring-2 focus-visible:ring-coral focus-visible:outline-none'>
                            Browse all {gallery.photos.length} photos
                            <ArrowDown
                                className='size-4 transition-transform duration-200 group-hover:translate-y-0.5'
                                aria-hidden='true'
                            />
                        </a>
                    </Reveal>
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
