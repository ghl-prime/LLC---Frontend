import Image from 'next/image';
import Link from 'next/link';

import { ArrowRight } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { Reveal } from '@/components/motion';
import { Eyebrow, Heading, Text } from '@/components/shared/typography';
import { Button } from '@/components/ui/button';
import { geographicCoverage } from '@/content/about-us';

/** Two 580px halves: navy-tinted student photo with copy, and the map photo on a solid navy panel. */
export function GeographicCoverageSection() {
    return (
        <section className='bg-surface'>
            <Container className='grid grid-cols-1 lg:grid-cols-2'>
                <Reveal
                    animation='zoomIn'
                    className='relative overflow-hidden border-t-2 border-ink-muted px-6 pt-12 pb-14 sm:px-[58px] sm:pt-[58px] sm:pb-[94px]'>
                    <Image
                        src={geographicCoverage.backdrop}
                        alt=''
                        aria-hidden='true'
                        fill
                        sizes='(min-width: 1024px) 580px, 100vw'
                        className='object-cover'
                    />
                    <div className='absolute inset-0 bg-navy/90' aria-hidden='true' />
                    <div className='relative flex flex-col items-start'>
                        <Eyebrow>{geographicCoverage.eyebrow}</Eyebrow>
                        <Heading variant='h2' tone='white' className='mt-6'>
                            {geographicCoverage.title}
                        </Heading>
                        <Text tone='inherit' className='mt-10 text-surface-alt lg:mt-[50px]'>
                            <Link href={geographicCoverage.highlight.href} className='text-link hover:underline'>
                                {geographicCoverage.highlight.label}
                            </Link>
                            {geographicCoverage.textAfter}
                        </Text>
                        <Button asChild size='cta' variant='primaryOnDark' className='mt-6'>
                            <Link href={geographicCoverage.cta.href}>
                                {geographicCoverage.cta.label}
                                <ArrowRight className='size-4' aria-hidden='true' />
                            </Link>
                        </Button>
                    </div>
                </Reveal>
                <Reveal animation='zoomIn' className='flex items-center justify-center bg-navy-dark p-6 sm:p-12'>
                    <Image
                        src={geographicCoverage.image.src}
                        alt={geographicCoverage.image.alt}
                        width={436}
                        height={358}
                        sizes='436px'
                        className='h-auto w-full max-w-[436px] rounded-lg'
                    />
                </Reveal>
            </Container>
        </section>
    );
}
