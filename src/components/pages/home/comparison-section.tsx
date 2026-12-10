import Image from 'next/image';
import Link from 'next/link';

import { CalendarCheck, Check, LayoutList, Scale, X } from 'lucide-react';

import { BrandLogo } from '@/components/layout/brand-logo';
import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { Eyebrow, Heading, Text } from '@/components/shared/typography';
import { Button } from '@/components/ui/button';
import { comparison as comparisonFallback } from '@/content/home';
import { getPageSection } from '@/lib/api';

/** Speech-bubble outline: a rectangle whose bottom-left corner drops into a tail. */
const BUBBLE = 'polygon(0 0, 100% 0, 100% calc(100% - 44px), 76px calc(100% - 44px), 0 100%)';

/**
 * Two glass speech bubbles over a photo: the dim one lists applying alone, the bright one what LLC does instead.
 * A large white logo sits behind them as a watermark.
 */
export async function ComparisonSection() {
    const copy = await getPageSection('home', 'comparison', comparisonFallback);

    return (
        <section className='relative isolate overflow-hidden py-16 lg:py-24'>
            <Image src={copy.image.src} alt='' fill sizes='100vw' className='-z-30 object-cover object-[center_15%]' />
            <div
                aria-hidden='true'
                className='absolute inset-0 -z-20 bg-gradient-to-br from-navy-dark/90 via-navy-dark/80 to-navy/85'
            />
            <BrandLogo
                variant='white'
                sizes='900px'
                className='pointer-events-none absolute -right-24 -bottom-16 -z-10 h-[420px] opacity-[0.07] select-none lg:h-[560px]'
            />

            <Container>
                <div className='mx-auto flex max-w-[720px] flex-col items-center text-center'>
                    <Reveal>
                        <Eyebrow className='inline-flex w-fit items-center gap-2 rounded-[5px] bg-white px-3 py-1.5 text-navy'>
                            <Scale className='size-4' aria-hidden='true' />
                            {copy.eyebrow}
                        </Eyebrow>
                    </Reveal>
                    <Reveal delay={stagger(1)}>
                        <Heading variant='h2' tone='white' className='mt-4'>
                            {copy.title}
                        </Heading>
                    </Reveal>
                    <Reveal delay={stagger(2)}>
                        <Text variant='lead' className='mt-3 text-white/75'>
                            {copy.intro}
                        </Text>
                    </Reveal>
                </div>

                <div className='mx-auto mt-10 grid max-w-[1100px] gap-6 lg:mt-14 lg:grid-cols-2 lg:gap-5'>
                    <Reveal delay={stagger(3)}>
                        <div
                            style={{ clipPath: BUBBLE }}
                            className='h-full bg-white/10 px-6 pt-8 pb-20 text-white backdrop-blur-md sm:px-9'>
                            <h3 className='font-poppins text-2xl font-semibold text-white/90'>{copy.alone.title}</h3>
                            <ul className='mt-6 divide-y divide-white/15'>
                                {copy.alone.points.map((point) => (
                                    <li key={point} className='flex items-start gap-4 py-4 text-white/70'>
                                        <X className='mt-0.5 size-5 shrink-0 text-white/50' aria-hidden='true' />
                                        {point}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </Reveal>
                    <Reveal delay={stagger(4)}>
                        <div
                            style={{ clipPath: BUBBLE }}
                            className='h-full bg-white/85 px-6 pt-8 pb-20 text-navy backdrop-blur-md sm:px-9'>
                            <h3 className='flex items-center gap-3 font-poppins text-2xl font-semibold'>
                                <LayoutList className='size-6 text-coral' aria-hidden='true' />
                                {copy.llc.title}
                            </h3>
                            <ul className='mt-6 divide-y divide-navy/10'>
                                {copy.llc.points.map((point) => (
                                    <li key={point} className='flex items-start gap-4 py-4 font-medium'>
                                        <span className='mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-coral text-white'>
                                            <Check className='size-3.5' strokeWidth={3} aria-hidden='true' />
                                        </span>
                                        {point}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </Reveal>
                </div>

                <Reveal delay={stagger(5)} className='mt-10 flex flex-wrap justify-center gap-3'>
                    <Button asChild size='cta' variant='primaryOnDark'>
                        <Link href={copy.cta.href}>
                            <CalendarCheck className='size-4' aria-hidden='true' />
                            {copy.cta.label}
                        </Link>
                    </Button>
                    <Button
                        asChild
                        size='cta'
                        variant='outline'
                        className='border-white/40 bg-white/10 text-white backdrop-blur-sm hover:bg-white hover:text-navy'>
                        <Link href={copy.secondaryCta.href}>{copy.secondaryCta.label}</Link>
                    </Button>
                </Reveal>
            </Container>
        </section>
    );
}
