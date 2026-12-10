import Image from 'next/image';
import Link from 'next/link';

import { ArrowUpRight, GraduationCap } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { IconImage } from '@/components/shared/icon-image';
import { Eyebrow, Heading, Text } from '@/components/shared/typography';
import { keyServicesDetails as detailsFallback, keyServices as keyServicesFallback } from '@/content/home';
import { getPageSection } from '@/lib/api';
import type { IconCard } from '@/types';

const BACKDROP = { src: '/images/home/services-bg.webp', alt: '' };

/**
 * Glass service card on the photo backdrop. On hover a coral fill rises from the bottom, the card
 * lifts, the icon tile turns coral-soft and the arrow button turns white and rotates.
 */
function ServiceCard({ item, description }: { item: IconCard; description: string }) {
    return (
        <Link
            href={item.href ?? '/services'}
            className='group relative isolate flex h-full flex-col overflow-hidden rounded-[5px] border border-white/15 bg-white/[0.08] p-6 backdrop-blur-md transition-[translate,background-color,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-coral hover:shadow-[0_24px_48px_-20px_rgba(255,101,117,0.55)] focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-7'>
            <span
                aria-hidden='true'
                className='absolute inset-0 -z-10 origin-bottom scale-y-0 bg-coral transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100 motion-reduce:transition-none'
            />

            <span className='flex size-12 items-center justify-center rounded-[5px] bg-white transition-colors duration-300 group-hover:bg-coral-soft'>
                <IconImage src={item.iconSrc} size={24} className='size-6' />
            </span>

            <Heading as='h3' variant='h4-alt' tone='white' className='mt-6'>
                {item.title}
            </Heading>
            <Text tone='white-faint' className='mt-2.5 transition-colors duration-300 group-hover:text-white'>
                {description}
            </Text>

            <span aria-hidden='true' className='min-h-6 flex-1' />
            <span className='flex items-center justify-between border-t border-white/15 pt-5 transition-colors duration-300 group-hover:border-white/35'>
                <span className='text-sm font-medium text-white'>Learn more</span>
                <span className='flex size-9 items-center justify-center rounded-full border border-white/30 text-white transition-[background-color,border-color,color,rotate] duration-300 group-hover:rotate-45 group-hover:border-white group-hover:bg-white group-hover:text-coral motion-reduce:transition-none'>
                    <ArrowUpRight className='size-4' aria-hidden='true' />
                </span>
            </span>
        </Link>
    );
}

export async function KeyServicesSection() {
    const [keyServices, details] = await Promise.all([
        getPageSection('home', 'keyServices', keyServicesFallback),
        getPageSection('home', 'keyServicesDetails', detailsFallback)
    ]);
    return (
        <section id='services' className='relative isolate overflow-hidden bg-navy-dark py-16 lg:py-24'>
            <Image src={BACKDROP.src} alt={BACKDROP.alt} fill sizes='100vw' className='-z-20 object-cover' />
            <div
                aria-hidden='true'
                className='absolute inset-0 -z-10 bg-linear-to-b from-navy-dark/80 via-navy-dark/55 to-navy-dark/80'
            />

            <Container>
                <div className='grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-16'>
                    <div>
                        <Reveal>
                            <Eyebrow className='inline-flex w-fit items-center gap-2 rounded-[5px] bg-white px-3 py-1.5 shadow-sm'>
                                <GraduationCap className='size-4' aria-hidden='true' />
                                {keyServices.eyebrow}
                            </Eyebrow>
                        </Reveal>
                        <Reveal delay={stagger(1)}>
                            <Heading variant='h2' tone='white' className='mt-3 max-w-[560px]'>
                                {keyServices.title}
                            </Heading>
                        </Reveal>
                    </div>
                    <Reveal delay={stagger(2)} className='lg:ml-auto lg:max-w-[310px]'>
                        <Text tone='white-faint' className='lg:text-[18px] lg:leading-[30px]'>
                            {keyServices.description}
                        </Text>
                    </Reveal>
                </div>

                <ul className='mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-5'>
                    {keyServices.items.map((item, index) => (
                        <Reveal key={item.title} as='li' delay={stagger(index, 3)}>
                            <ServiceCard
                                item={item}
                                description={details.descriptions[item.title] ?? item.description}
                            />
                        </Reveal>
                    ))}
                </ul>
            </Container>
        </section>
    );
}
