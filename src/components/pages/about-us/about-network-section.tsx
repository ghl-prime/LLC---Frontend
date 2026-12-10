import Image from 'next/image';
import Link from 'next/link';

import { ArrowUpRight, MapPinned } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { Eyebrow, Heading } from '@/components/shared/typography';
import { aboutNetwork as networkFallback } from '@/content/about-us';
import { getPageSection } from '@/lib/api';

/** Navy band: institutions LLC students have enrolled at (real photos), then the coral "network" card. */
export async function AboutNetworkSection() {
    const network = await getPageSection('about-us', 'aboutNetwork', networkFallback);

    return (
        <section className='bg-navy py-16 text-white lg:py-24'>
            <Container size='wide'>
                <div className='mb-10 grid gap-6 lg:grid-cols-12 lg:items-end'>
                    <div className='lg:col-span-6'>
                        <Eyebrow className='mb-4 inline-flex w-fit items-center gap-2 rounded-[5px] bg-white px-3 py-1.5 text-navy'>
                            <MapPinned className='size-4' aria-hidden='true' />
                            {network.eyebrow}
                        </Eyebrow>
                        <Heading as='h2' variant='h2' tone='white' balance>
                            {network.title}
                        </Heading>
                    </div>
                    <p className='text-[15px] leading-relaxed text-pretty text-white/75 lg:col-span-5 lg:col-start-8'>
                        {network.description}
                    </p>
                </div>

                <ul className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
                    {network.institutions.map((institution) => (
                        <li
                            key={institution.name}
                            className='flex flex-col overflow-hidden rounded-[10px] bg-white text-navy'>
                            <div className='relative aspect-[4/3]'>
                                <Image
                                    src={institution.image.src}
                                    alt={institution.image.alt}
                                    fill
                                    sizes='(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw'
                                    className='object-cover object-[center_30%]'
                                />
                            </div>
                            <div className='flex flex-1 flex-col p-5'>
                                <h3 className='font-heading text-lg leading-snug font-semibold text-balance'>
                                    {institution.name}
                                </h3>
                                <p className='mt-2 text-sm text-ink-muted'>{institution.note}</p>
                            </div>
                        </li>
                    ))}
                    <li className='flex flex-col justify-between rounded-[10px] bg-coral p-6 text-white'>
                        <div>
                            <p className='font-poppins text-[56px] leading-none font-semibold tabular-nums'>
                                {network.networkCard.value}
                            </p>
                            <p className='mt-3 max-w-[14rem] text-lg leading-snug font-semibold'>
                                {network.networkCard.label}
                            </p>
                        </div>
                        <Link
                            href={network.networkCard.cta.href}
                            className='group mt-10 flex items-center justify-between border-t border-white/40 pt-4 font-semibold focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none'>
                            {network.networkCard.cta.label}
                            <span className='flex size-9 items-center justify-center rounded-full bg-white text-coral transition-transform duration-300 group-hover:rotate-45 motion-reduce:transition-none'>
                                <ArrowUpRight className='size-4' aria-hidden='true' />
                            </span>
                        </Link>
                    </li>
                </ul>

                <p className='mt-8 text-sm text-white/60'>{network.footnote}</p>
            </Container>
        </section>
    );
}
