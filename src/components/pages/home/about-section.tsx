import Image from 'next/image';
import Link from 'next/link';

import { ArrowRight } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { ProgressFill, Reveal, stagger } from '@/components/motion';
import { Heading, Text } from '@/components/shared/typography';
import { Button } from '@/components/ui/button';
import { homeAbout as homeAboutFallback } from '@/content/home';
import { getPageSection } from '@/lib/api';

import { IconCard } from './icon-card';

type ProgressValue = (typeof homeAboutFallback.progress)[number]['value'];

/** Static width classes so Tailwind can see them at build time. */
const PROGRESS_WIDTH: Record<ProgressValue, string> = {
    95: 'w-[95%]',
    99: 'w-[99%]',
    98: 'w-[98%]'
};

export async function AboutSection() {
    const homeAbout = await getPageSection('home', 'homeAbout', homeAboutFallback);
    return (
        <section id='about' className='bg-surface pt-12 pb-16 lg:pt-[88px] lg:pb-[90px]'>
            <Container className='grid grid-cols-1 gap-12 lg:grid-cols-[547px_527px] lg:justify-between lg:gap-0 lg:pr-10 lg:pl-[30px]'>
                {/* Left: eyebrow, heading + rule, photo card with overlapping progress panel */}
                <div>
                    <Reveal>
                        <Link href={homeAbout.eyebrowHref} className='type-eyebrow text-link hover:underline'>
                            {homeAbout.eyebrow}
                        </Link>
                    </Reveal>
                    <Reveal delay={stagger(1)}>
                        <Heading variant='h2' tone='ink' className='mt-6 max-w-[360px]'>
                            {homeAbout.title}
                        </Heading>
                    </Reveal>
                    <Reveal
                        as='span'
                        animation='fadeInLeft'
                        distance={24}
                        delay={stagger(2)}
                        className='mt-3 block h-[3px] w-[86px] bg-navy'
                    />

                    <div className='relative mt-5 mb-[100px]'>
                        <div className='relative h-[420px] overflow-hidden rounded-xl bg-surface-soft lg:h-[628px]'>
                            <Reveal animation='imageReveal' className='absolute inset-0'>
                                <Image
                                    src={homeAbout.teamImage.src}
                                    alt={homeAbout.teamImage.alt}
                                    fill
                                    sizes='(min-width: 1024px) 547px, 100vw'
                                    className='object-cover object-top'
                                />
                            </Reveal>
                        </div>
                        <Reveal
                            delay={stagger(1)}
                            className='absolute inset-x-4 -bottom-[99px] flex flex-col gap-[21px] rounded-xl bg-surface-soft p-5 sm:inset-x-9'>
                            {homeAbout.progress.map((item, index) => (
                                <div key={item.label}>
                                    <Text as='span' variant='body' tone='navy' className='block'>
                                        {item.label}
                                    </Text>
                                    <ProgressFill
                                        value={item.value}
                                        label={item.label}
                                        delay={200 + index * 150}
                                        className='mt-1.5 h-3.5 w-full bg-track'
                                        barClassName={`flex h-full items-center justify-end bg-navy pr-3 text-[11px] leading-[15px] text-white tabular-nums ${PROGRESS_WIDTH[item.value]}`}
                                    />
                                </div>
                            ))}
                        </Reveal>
                    </div>
                </div>

                {/* Right: lead, icon cards, photo, icon cards, CTA */}
                <div>
                    <Reveal delay={stagger(1)}>
                        <Text variant='lead-lg' pretty>
                            {homeAbout.lead.before}
                            <Link href={homeAbout.lead.link.href} className='text-link hover:underline'>
                                {homeAbout.lead.link.label}
                            </Link>
                            {homeAbout.lead.after}
                        </Text>
                    </Reveal>

                    <div className='mt-16 grid grid-cols-1 gap-[15px] sm:grid-cols-2'>
                        {homeAbout.cardsTop.map((card, index) => (
                            <Reveal key={card.title} delay={stagger(index, 2)}>
                                <IconCard card={card} className='h-full min-h-[148px]' />
                            </Reveal>
                        ))}
                    </div>

                    <div className='relative mt-5 h-[339px] overflow-hidden rounded-xl'>
                        <Reveal animation='imageReveal' className='absolute inset-0'>
                            <Image
                                src={homeAbout.collabImage.src}
                                alt={homeAbout.collabImage.alt}
                                fill
                                sizes='(min-width: 1024px) 527px, 100vw'
                                className='object-cover'
                            />
                        </Reveal>
                    </div>

                    <div className='mt-5 grid grid-cols-1 gap-[15px] sm:grid-cols-2'>
                        {homeAbout.cardsBottom.map((card, index) => (
                            <Reveal key={card.title} delay={stagger(index, 2)}>
                                <IconCard card={card} className='h-full min-h-[124px]' />
                            </Reveal>
                        ))}
                    </div>

                    <Reveal className='mt-8 ml-0.5'>
                        <Button asChild size='cta'>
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
