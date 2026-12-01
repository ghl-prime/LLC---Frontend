import Image from 'next/image';

import { Reveal } from '@/components/motion';
import { Heading } from '@/components/shared/typography';
import { cn } from '@/lib/utils';
import type { ImageAsset } from '@/types';

interface PageHeroProps {
    title: string;
    image: ImageAsset;
    /** `display` (36px) for long titles such as course names; default is the live 68px hero title. */
    titleVariant?: 'hero' | 'display';
    /** Add a navy tint — only for photos that are not already tinted like the live banners. */
    tint?: boolean;
    position?: 'center' | 'top';
    /** Live sub-pages zoom the banner title in (Elementor `zoomIn`); opt-in per page. */
    animateTitle?: boolean;
    className?: string;
}

/**
 * Live-site sub-page banner: 400px full-bleed photo (pre-tinted navy on the live site) with a white SF Pro 68/600
 * centred title.
 */
export function PageHero({
    title,
    image,
    titleVariant = 'hero',
    tint = false,
    position = 'center',
    animateTitle = false,
    className
}: PageHeroProps) {
    const heading = (
        <Heading as='h1' variant={titleVariant} tone='white' balance className='mx-auto max-w-[1000px] text-center'>
            {title}
        </Heading>
    );
    return (
        <section
            className={cn(
                'relative flex h-[260px] w-full items-center overflow-hidden bg-navy lg:h-[400px]',
                className
            )}>
            <Image
                src={image.src}
                alt={image.alt}
                fill
                priority
                sizes='100vw'
                className={cn('object-cover', position === 'top' ? 'object-top' : 'object-center')}
            />
            {tint ? <div className='absolute inset-0 bg-navy/55' aria-hidden='true' /> : null}
            <div className='relative mx-auto w-full max-w-site px-5'>
                {animateTitle ? <Reveal animation='zoomIn'>{heading}</Reveal> : heading}
            </div>
        </section>
    );
}
