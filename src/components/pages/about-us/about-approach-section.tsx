import Image from 'next/image';

import { Compass, Globe2 } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { IconImage } from '@/components/shared/icon-image';
import { Heading, Text } from '@/components/shared/typography';
import { uniqueApproach as approachFallback, studentPortfolio as portfolioFallback } from '@/content/about-us';
import { getPageSection } from '@/lib/api';

const PHOTO = { src: '/images/home/life-13.jpg', alt: 'LLC student outside her new campus' };

/**
 * Our approach: a tall real photo with the student-portfolio note pinned under it, beside the four approach
 * principles as a 2 × 2 grid and one full-width row.
 */
export async function AboutApproachSection() {
    const [approach, portfolio] = await Promise.all([
        getPageSection('about-us', 'uniqueApproach', approachFallback),
        getPageSection('about-us', 'studentPortfolio', portfolioFallback)
    ]);

    return (
        <section className='bg-surface py-16 lg:py-24'>
            <Container size='wide' className='grid gap-10 lg:grid-cols-12 lg:gap-16'>
                {/* The photo stretches to the height of the copy column; the portfolio note sits inside it. */}
                <Reveal animation='fadeIn' className='relative lg:col-span-5'>
                    <figure className='relative isolate h-full min-h-[460px] overflow-hidden rounded-[5px]'>
                        <Image
                            src={PHOTO.src}
                            alt={PHOTO.alt}
                            fill
                            sizes='(min-width: 1024px) 480px, 100vw'
                            className='-z-10 object-cover object-[center_30%]'
                        />
                        <span
                            aria-hidden='true'
                            className='absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-navy/70 to-transparent'
                        />
                        <figcaption className='absolute inset-x-4 bottom-4 rounded-[5px] border border-white/20 bg-navy/85 p-5 text-sm leading-relaxed text-white/80 backdrop-blur-md sm:inset-x-5 sm:bottom-5 sm:p-6'>
                            <span className='mb-1.5 block font-poppins text-base font-semibold text-white'>
                                {portfolio.title}
                            </span>
                            {portfolio.description}
                        </figcaption>
                    </figure>
                </Reveal>

                <div className='flex flex-col justify-center lg:col-span-7'>
                    <Reveal>
                        <p className='inline-flex w-fit items-center gap-2 rounded-[5px] bg-coral-soft px-3 py-1.5 text-sm font-semibold text-coral'>
                            <Compass className='size-4' aria-hidden='true' />
                            {approach.eyebrow}
                        </p>
                        <Heading as='h2' variant='h2' balance className='mt-5'>
                            {approach.title}
                        </Heading>
                        <Text variant='lead' pretty className='mt-4 max-w-[36rem]'>
                            {approach.description}
                        </Text>
                    </Reveal>

                    <ul className='mt-9 grid overflow-hidden rounded-[5px] border border-line sm:grid-cols-2'>
                        {approach.items.map((item, index) => (
                            <Reveal
                                as='li'
                                key={item.title}
                                delay={stagger(index)}
                                className='group relative flex gap-4 border-line bg-surface p-6 transition-colors duration-300 not-last:border-b hover:bg-navy sm:odd:border-r sm:nth-last-[-n+2]:border-b-0'>
                                <span className='flex size-11 shrink-0 items-center justify-center rounded-[8px] bg-coral-soft transition-colors duration-300 group-hover:bg-white'>
                                    <IconImage src={item.icon.src} size={24} className='size-6' />
                                </span>
                                <div>
                                    <h3 className='font-poppins font-semibold text-navy transition-colors duration-300 group-hover:text-white'>
                                        {item.title}
                                    </h3>
                                    <p className='mt-1.5 text-sm leading-relaxed text-ink-muted transition-colors duration-300 group-hover:text-white/75'>
                                        {item.description}
                                    </p>
                                </div>
                            </Reveal>
                        ))}
                    </ul>

                    {portfolio.points[1] ? (
                        <Reveal delay={stagger(2)}>
                            <p className='mt-4 flex items-center gap-4 rounded-[12px] bg-navy px-5 py-4 text-[15px] leading-relaxed text-white/85 sm:px-6'>
                                <span className='flex size-10 shrink-0 items-center justify-center rounded-full bg-coral text-white'>
                                    <Globe2 className='size-5' aria-hidden='true' />
                                </span>
                                {portfolio.points[1]}
                            </p>
                        </Reveal>
                    ) : null}
                </div>
            </Container>
        </section>
    );
}
