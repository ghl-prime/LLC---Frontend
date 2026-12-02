import Image from 'next/image';
import Link from 'next/link';

import { ArrowRight } from 'lucide-react';

import { Container, type ContainerSize } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { Eyebrow, Heading } from '@/components/shared/typography';
import { Button } from '@/components/ui/button';
import { ctaBanner as ctaBannerFallback } from '@/content/shared';
import { getPageSection } from '@/lib/api';

/**
 * "We Offer Free Consultations" (live site): faded full-width photo, two-tone heading, coral CTA, and a cut-out
 * student group anchored to the bottom-right of the 1160px content column. Rendered at the bottom of every page.
 */
export async function CtaBanner({
    containerSize = 'site'
}: {
    containerSize?: Extract<ContainerSize, 'site' | 'wide'>;
}) {
    const ctaBanner = await getPageSection('shared', 'ctaBanner', ctaBannerFallback);
    return (
        <section className='relative overflow-hidden bg-surface'>
            <Image src={ctaBanner.backdrop.src} alt='' aria-hidden='true' fill sizes='100vw' className='object-cover' />
            <div className='absolute inset-0 bg-surface/75' aria-hidden='true' />
            <Container
                size={containerSize}
                className='relative flex min-h-[366px] flex-col md:flex-row md:items-stretch'>
                <div className='flex flex-col items-start justify-center py-12 md:w-1/2 md:pl-2.5'>
                    <Reveal>
                        <Eyebrow as='span' size='sm'>
                            {ctaBanner.eyebrow}
                        </Eyebrow>
                    </Reveal>
                    <Reveal delay={stagger(1)}>
                        <Heading variant='h2' tone='ink' className='mt-1 lg:leading-[56.1px]'>
                            {ctaBanner.titleLight} <span className='text-navy'>{ctaBanner.titleBold}</span>
                        </Heading>
                    </Reveal>
                    <Reveal delay={stagger(2)} className='mt-6'>
                        <Button asChild size='cta' className='h-[54px] shadow-raised'>
                            <Link href={ctaBanner.cta.href}>
                                {ctaBanner.cta.label}
                                <ArrowRight className='size-4' aria-hidden='true' />
                            </Link>
                        </Button>
                    </Reveal>
                </div>
                <Reveal distance={40} delay={stagger(1)} className='relative min-h-[260px] md:w-1/2'>
                    <Image
                        src={ctaBanner.photo.src}
                        alt={ctaBanner.photo.alt}
                        fill
                        sizes='(min-width: 768px) 520px, 100vw'
                        className='object-contain object-bottom md:object-right-bottom'
                    />
                </Reveal>
            </Container>
        </section>
    );
}
