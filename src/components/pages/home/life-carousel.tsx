'use client';

import { useEffect, useState } from 'react';

import Image from 'next/image';

import { ChevronLeft, ChevronRight } from 'lucide-react';

import { Carousel, type CarouselApi, CarouselContent, CarouselItem } from '@/components/ui/carousel';
import { cn } from '@/lib/utils';
import type { ImageAsset } from '@/types';

/** Live image-carousel `autoplay_speed: 3000`. */
const AUTOPLAY_MS = 3000;

/** Live-site photo slider: 5 × 216×288 slides, arrows overlaid on the edge slides, dot pagination, autoplay. */
export function LifeCarousel({ photos }: { photos: ReadonlyArray<ImageAsset> }) {
    const [api, setApi] = useState<CarouselApi>();
    const [selected, setSelected] = useState(0);
    const [paused, setPaused] = useState(false);

    useEffect(() => {
        if (!api) return;
        const onSelect = () => setSelected(api.selectedScrollSnap());
        onSelect();
        api.on('select', onSelect);
        api.on('reInit', onSelect);
        return () => {
            api.off('select', onSelect);
            api.off('reInit', onSelect);
        };
    }, [api]);

    useEffect(() => {
        if (!api || paused) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const timer = window.setInterval(() => api.scrollNext(), AUTOPLAY_MS);
        return () => window.clearInterval(timer);
    }, [api, paused]);

    const arrow =
        'absolute top-1/2 z-10 flex size-[26px] -translate-y-1/2 items-center justify-center rounded-full bg-surface/80 text-ink shadow-card transition-colors duration-150 hover:bg-surface';

    return (
        <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}>
            <Carousel opts={{ align: 'start', loop: true }} setApi={setApi} aria-label='Life at LLC photos'>
                <div className='relative'>
                    <CarouselContent className='-ml-5'>
                        {photos.map((photo) => (
                            <CarouselItem key={photo.src} className='basis-1/2 pl-5 sm:basis-1/3 lg:basis-1/5'>
                                <div className='relative aspect-[216/288] overflow-hidden rounded-md'>
                                    <Image
                                        src={photo.src}
                                        alt={photo.alt}
                                        fill
                                        sizes='(min-width: 1024px) 216px, (min-width: 640px) 33vw, 50vw'
                                        className='object-cover'
                                    />
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <button
                        type='button'
                        aria-label='Previous photo'
                        onClick={() => api?.scrollPrev()}
                        className={cn(arrow, 'left-2.5')}>
                        <ChevronLeft className='size-4' aria-hidden='true' />
                    </button>
                    <button
                        type='button'
                        aria-label='Next photo'
                        onClick={() => api?.scrollNext()}
                        className={cn(arrow, 'right-2.5')}>
                        <ChevronRight className='size-4' aria-hidden='true' />
                    </button>
                </div>
            </Carousel>
            <div className='mt-3 flex flex-wrap items-center justify-center gap-2.5'>
                {photos.map((photo, index) => (
                    <button
                        key={photo.src}
                        type='button'
                        aria-label={`Go to photo ${index + 1}`}
                        aria-current={index === selected ? 'true' : undefined}
                        onClick={() => api?.scrollTo(index)}
                        className={cn(
                            'size-1.5 rounded-full transition-colors duration-150',
                            index === selected ? 'bg-black' : 'bg-black/20 hover:bg-black/40'
                        )}
                    />
                ))}
            </div>
        </div>
    );
}
