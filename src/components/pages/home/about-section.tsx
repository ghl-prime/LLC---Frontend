import Image from 'next/image';
import Link from 'next/link';

import { Users } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { ProgressFill, Reveal, stagger } from '@/components/motion';
import { IconImage } from '@/components/shared/icon-image';
import { Eyebrow, Heading, Text } from '@/components/shared/typography';
import { Button } from '@/components/ui/button';
import { homeAbout as homeAboutFallback } from '@/content/home';
import { getPageSection } from '@/lib/api';

type ProgressValue = (typeof homeAboutFallback.progress)[number]['value'];

/** Static width classes so Tailwind can see them at build time. */
const PROGRESS_WIDTH: Record<ProgressValue, string> = {
    95: 'w-[95%]',
    99: 'w-[99%]',
    98: 'w-[98%]'
};

/**
 * Headline row (title left, lead right), then a wide team photo carrying a glass panel of the three success metrics
 * (with the collaboration photo inset in its corner), beside a divided list of the four reasons and the CTA.
 */
export async function AboutSection() {
    const homeAbout = await getPageSection('home', 'homeAbout', homeAboutFallback);
    const reasons = [...homeAbout.cardsTop, ...homeAbout.cardsBottom];
    return (
        <section id='about' className='bg-surface py-16 lg:py-24'>
            <Container>
                <div className='grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-16'>
                    <div>
                        <Reveal>
                            <Eyebrow className='w-fit rounded-[5px] bg-coral-soft px-3 py-1.5'>
                                <Link
                                    href={homeAbout.eyebrowHref}
                                    className='inline-flex items-center gap-2 hover:underline'>
                                    <Users className='size-4' aria-hidden='true' />
                                    {homeAbout.eyebrow}
                                </Link>
                            </Eyebrow>
                        </Reveal>
                        <Reveal delay={stagger(1)}>
                            <Heading variant='h2' tone='ink' className='mt-4 max-w-[520px]'>
                                {homeAbout.title}
                            </Heading>
                        </Reveal>
                    </div>
                    <Reveal delay={stagger(2)}>
                        <Text variant='lead' pretty className='max-w-[480px] lg:ml-auto'>
                            {homeAbout.lead.before}
                            <Link
                                href={homeAbout.lead.link.href}
                                className='font-medium text-navy underline decoration-coral decoration-2 underline-offset-4 transition-colors duration-150 hover:text-coral'>
                                {homeAbout.lead.link.label}
                            </Link>
                            {homeAbout.lead.after}
                        </Text>
                    </Reveal>
                </div>

                <div className='mt-10 grid grid-cols-1 gap-10 lg:mt-14 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-14'>
                    {/* Wide team photo + metrics */}
                    <Reveal
                        animation='imageReveal'
                        className='relative min-h-[460px] overflow-hidden rounded-[5px] bg-navy lg:min-h-[560px]'>
                        <Image
                            src={homeAbout.teamImage.src}
                            alt={homeAbout.teamImage.alt}
                            fill
                            sizes='(min-width: 1024px) 60vw, 100vw'
                            className='object-cover object-top'
                        />
                        <div
                            aria-hidden='true'
                            className='absolute inset-0 bg-linear-to-t from-navy-dark/85 via-navy-dark/10 to-transparent'
                        />

                        <div className='absolute top-5 right-5 hidden w-[190px] overflow-hidden rounded-[5px] border-4 border-white shadow-[0_20px_40px_-20px_rgba(0,0,0,0.6)] sm:block lg:w-[220px]'>
                            <div className='relative aspect-[4/3]'>
                                <Image
                                    src={homeAbout.collabImage.src}
                                    alt={homeAbout.collabImage.alt}
                                    fill
                                    sizes='220px'
                                    className='object-cover'
                                />
                            </div>
                        </div>

                        <div className='absolute inset-x-4 bottom-4 grid gap-5 rounded-[5px] border border-white/20 bg-white/10 p-5 backdrop-blur-md sm:inset-x-6 sm:bottom-6 sm:grid-cols-3 sm:gap-6'>
                            {homeAbout.progress.map((item, index) => (
                                <div key={item.label} className='flex flex-col justify-end gap-2.5'>
                                    <span className='text-[13px] leading-snug font-medium text-white'>
                                        {item.label}
                                    </span>
                                    <ProgressFill
                                        value={item.value}
                                        label={item.label}
                                        delay={300 + index * 150}
                                        className='h-5 w-full rounded-[3px] bg-white/15'
                                        barClassName={`flex h-full items-center justify-end rounded-[3px] bg-coral pr-2 text-[11px] font-semibold text-white tabular-nums ${PROGRESS_WIDTH[item.value]}`}
                                    />
                                </div>
                            ))}
                        </div>
                    </Reveal>

                    {/* Reasons + CTA */}
                    <div className='flex flex-col'>
                        <ul className='flex flex-col divide-y divide-line border-y border-line'>
                            {reasons.map((reason, index) => (
                                <Reveal key={reason.title} as='li' animation='fadeInRight' delay={stagger(index, 2)}>
                                    <div className='group flex items-start gap-5 py-6'>
                                        <span className='flex size-12 shrink-0 items-center justify-center rounded-[5px] bg-navy-soft transition-colors duration-300 group-hover:bg-coral-soft'>
                                            <IconImage src={reason.iconSrc} size={24} className='size-6' />
                                        </span>
                                        <span className='flex flex-col gap-1'>
                                            <Heading as='h3' variant='h4-alt' tone='navy'>
                                                {reason.title}
                                            </Heading>
                                            <Text>{reason.description}</Text>
                                        </span>
                                    </div>
                                </Reveal>
                            ))}
                        </ul>
                        <Reveal className='mt-8'>
                            <Button asChild size='cta'>
                                <Link href={homeAbout.cta.href}>
                                    <Users className='size-4' aria-hidden='true' />
                                    {homeAbout.cta.label}
                                </Link>
                            </Button>
                        </Reveal>
                    </div>
                </div>
            </Container>
        </section>
    );
}
