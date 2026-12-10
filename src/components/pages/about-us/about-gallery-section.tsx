import Image from 'next/image';

import { Container } from '@/components/layout/container';
import { SectionHeader } from '@/components/shared/section-header';
import { aboutGallery as galleryFallback } from '@/content/about-us';
import { getPageSection } from '@/lib/api';
import { cn } from '@/lib/utils';

/**
 * Staggered brick on a 4 × 3 grid (md+): each column has one tall and one short tile, alternating which comes
 * first, so the 8 portrait photos fill every cell.
 */
const SPANS = [
    'md:col-start-1 md:row-start-1 md:row-span-2',
    'md:col-start-2 md:row-start-1',
    'md:col-start-3 md:row-start-1 md:row-span-2',
    'md:col-start-4 md:row-start-1',
    'md:col-start-1 md:row-start-3',
    'md:col-start-2 md:row-start-2 md:row-span-2',
    'md:col-start-3 md:row-start-3',
    'md:col-start-4 md:row-start-2 md:row-span-2'
];

/** Life at LLC: a bento of real student photos, each captioned on a small white label. */
export async function AboutGallerySection() {
    const gallery = await getPageSection('about-us', 'aboutGallery', galleryFallback);

    return (
        <section className='bg-surface py-16 lg:py-24'>
            <Container size='wide'>
                <SectionHeader
                    layout='split'
                    eyebrow={gallery.eyebrow}
                    eyebrowSize='md'
                    title={gallery.title}
                    description={gallery.description}
                />
                <ul className='grid auto-rows-[180px] grid-cols-2 gap-3 md:auto-rows-[210px] md:grid-cols-4 lg:auto-rows-[230px]'>
                    {gallery.photos.map((photo, index) => (
                        <li
                            key={photo.src}
                            className={cn(
                                'group relative overflow-hidden rounded-[10px] bg-surface-soft',
                                SPANS[index]
                            )}>
                            <Image
                                src={photo.src}
                                alt={photo.alt}
                                fill
                                sizes='(min-width: 768px) 25vw, 50vw'
                                className='object-cover object-[center_30%] transition-transform duration-500 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-[1.03] motion-reduce:transition-none'
                            />
                            <span className='absolute bottom-3 left-3 max-w-[calc(100%-1.5rem)] rounded-[5px] bg-white px-2.5 py-1 text-xs font-medium text-navy'>
                                {photo.caption}
                            </span>
                        </li>
                    ))}
                </ul>
            </Container>
        </section>
    );
}
