import Image from 'next/image';
import Link from 'next/link';

import { ArrowRight } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { Eyebrow, Heading, Text } from '@/components/shared/typography';
import { Button } from '@/components/ui/button';
import { geographicCoverage as geographicCoverageFallback } from '@/content/about-us';
import { getPageSection } from '@/lib/api';

/** Two 580px halves: navy-tinted student photo with copy, and the map photo on a solid navy panel. */
export async function GeographicCoverageSection() {
    const geographicCoverage = await getPageSection('about-us', 'geographicCoverage', geographicCoverageFallback);
    return (
        <section className='bg-surface'>
            <Container className='grid grid-cols-1 lg:grid-cols-2'>
                <div className='relative overflow-hidden border-t-2 border-ink-muted px-6 pt-12 pb-14 sm:px-[58px] sm:pt-[58px] sm:pb-[94px]'>
                    <Reveal animation='imageReveal' className='absolute inset-0'>
                        <Image
                            src={geographicCoverage.backdrop}
                            alt=''
                            aria-hidden='true'
                            fill
                            sizes='(min-width: 1024px) 580px, 100vw'
                            className='object-cover'
                        />
                    </Reveal>
                    <div className='absolute inset-0 bg-navy/90' aria-hidden='true' />
                    <div className='relative flex flex-col items-start'>
                        <Reveal>
                            <Eyebrow>{geographicCoverage.eyebrow}</Eyebrow>
                        </Reveal>
                        <Reveal delay={stagger(1)}>
                            <Heading variant='h2' tone='white' className='mt-6'>
                                {geographicCoverage.title}
                            </Heading>
                        </Reveal>
                        <Reveal delay={stagger(2)}>
                            <Text tone='inherit' className='mt-10 text-surface-alt lg:mt-[50px]'>
                                <Link href={geographicCoverage.highlight.href} className='text-link hover:underline'>
                                    {geographicCoverage.highlight.label}
                                </Link>
                                {geographicCoverage.textAfter}
                            </Text>
                        </Reveal>
                        <Reveal delay={stagger(3)} className='mt-6'>
                            <Button asChild size='cta' variant='primaryOnDark'>
                                <Link href={geographicCoverage.cta.href}>
                                    {geographicCoverage.cta.label}
                                    <ArrowRight className='size-4' aria-hidden='true' />
                                </Link>
                            </Button>
                        </Reveal>
                    </div>
                </div>
                <div className='flex items-center justify-center bg-navy-dark p-6 sm:p-12'>
                    <Reveal animation='fadeInRight' delay={stagger(1)} className='w-full max-w-[436px]'>
                        <Image
                            src={geographicCoverage.image.src}
                            alt={geographicCoverage.image.alt}
                            width={436}
                            height={358}
                            sizes='436px'
                            className='h-auto w-full max-w-[436px] rounded-lg'
                        />
                    </Reveal>
                </div>
            </Container>
        </section>
    );
}
