import Image from 'next/image';
import Link from 'next/link';

import { ArrowRight } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { ProgressFill, Reveal } from '@/components/motion';
import { Heading, Text } from '@/components/shared/typography';
import { Button } from '@/components/ui/button';
import { homeAbout } from '@/content/home';

import { IconCard } from './icon-card';

type ProgressValue = (typeof homeAbout.progress)[number]['value'];

/** Static width classes so Tailwind can see them at build time. */
const PROGRESS_WIDTH: Record<ProgressValue, string> = {
    95: 'w-[95%]',
    99: 'w-[99%]',
    98: 'w-[98%]'
};

export function AboutSection() {
    return (
        <section id='about' className='bg-surface pt-12 pb-16 lg:pt-[88px] lg:pb-[90px]'>
            <Container className='grid grid-cols-1 gap-12 lg:grid-cols-[547px_527px] lg:justify-between lg:gap-0 lg:pr-10 lg:pl-[30px]'>
                {/* Left: eyebrow, heading + rule, photo card with overlapping progress panel */}
                <div>
                    <Reveal animation='zoomIn'>
                        <Link href={homeAbout.eyebrowHref} className='type-eyebrow text-link hover:underline'>
                            {homeAbout.eyebrow}
                        </Link>
                        <Heading variant='h2' tone='ink' className='mt-6 max-w-[360px]'>
                            {homeAbout.title}
                        </Heading>
                        <span className='mt-3 block h-[3px] w-[86px] bg-navy' aria-hidden='true' />
                    </Reveal>

                    <Reveal animation='fadeInLeft' className='relative mt-5 mb-[100px]'>
                        <div className='relative h-[420px] overflow-hidden rounded-xl bg-surface-soft lg:h-[628px]'>
                            <Image
                                src={homeAbout.teamImage.src}
                                alt={homeAbout.teamImage.alt}
                                fill
                                sizes='(min-width: 1024px) 547px, 100vw'
                                className='object-cover object-top'
                            />
                        </div>
                        <div className='absolute inset-x-4 -bottom-[99px] flex flex-col gap-[21px] rounded-xl bg-surface-soft p-5 sm:inset-x-9'>
                            {homeAbout.progress.map((item) => (
                                <div key={item.label}>
                                    <Text as='span' variant='body' tone='navy' className='block'>
                                        {item.label}
                                    </Text>
                                    <ProgressFill
                                        value={item.value}
                                        label={item.label}
                                        className='mt-1.5 h-3.5 w-full bg-track'
                                        barClassName={`flex h-full items-center justify-end bg-navy pr-3 text-[11px] leading-[15px] text-white ${PROGRESS_WIDTH[item.value]}`}>
                                        {item.value}%
                                    </ProgressFill>
                                </div>
                            ))}
                        </div>
                    </Reveal>
                </div>

                {/* Right: lead, icon cards, photo, icon cards, CTA */}
                <div>
                    <Reveal animation='zoomIn'>
                        <Text variant='lead-lg' pretty>
                            {homeAbout.lead.before}
                            <Link href={homeAbout.lead.link.href} className='text-link hover:underline'>
                                {homeAbout.lead.link.label}
                            </Link>
                            {homeAbout.lead.after}
                        </Text>
                    </Reveal>

                    <Reveal animation='fadeInRight'>
                        <div className='mt-16 grid grid-cols-1 gap-[15px] sm:grid-cols-2'>
                            {homeAbout.cardsTop.map((card) => (
                                <IconCard key={card.title} card={card} className='min-h-[148px]' />
                            ))}
                        </div>

                        <div className='relative mt-5 h-[339px] overflow-hidden rounded-xl'>
                            <Image
                                src={homeAbout.collabImage.src}
                                alt={homeAbout.collabImage.alt}
                                fill
                                sizes='(min-width: 1024px) 527px, 100vw'
                                className='object-cover'
                            />
                        </div>

                        <div className='mt-5 grid grid-cols-1 gap-[15px] sm:grid-cols-2'>
                            {homeAbout.cardsBottom.map((card) => (
                                <IconCard key={card.title} card={card} className='min-h-[124px]' />
                            ))}
                        </div>

                        <Button asChild size='cta' className='mt-8 ml-0.5'>
                            <Link href={homeAbout.cta.href}>
                                {homeAbout.cta.label}
                                <ArrowRight className='size-4' aria-hidden='true' />
                            </Link>
                        </Button>
                    </Reveal>
                </div>
            </Container>
        </section>
    );
}
