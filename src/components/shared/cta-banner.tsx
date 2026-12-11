import Image from 'next/image';

import { Phone, Star } from 'lucide-react';

import { Container, type ContainerSize } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { ctaBannerDetails as ctaBannerDetailsFallback, ctaBanner as ctaBannerFallback } from '@/content/shared';
import { getPageSection, getSiteConfig } from '@/lib/api';

/**
 * "We Offer Free Consultations" banner at the bottom of every page: boxed navy panel over a photo, copy + CTA + two
 * trust cards on the left, a floating framed photo with a stat badge on the right.
 */
export async function CtaBanner({
    containerSize = 'site'
}: {
    containerSize?: Extract<ContainerSize, 'site' | 'wide'>;
}) {
    const [ctaBanner, details, site] = await Promise.all([
        getPageSection('shared', 'ctaBanner', ctaBannerFallback),
        getPageSection('shared', 'ctaBannerDetails', ctaBannerDetailsFallback),
        getSiteConfig()
    ]);
    const cardClasses =
        'group flex items-center gap-3.5 rounded-[5px] bg-white p-4 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.6)] transition-transform duration-300 ease-card hover:-translate-y-1';

    return (
        <section className='relative isolate overflow-hidden bg-navy-dark'>
            <Image
                // Always the face-free university building (client request), whatever the CMS backdrop is.
                src={ctaBannerFallback.backdrop.src}
                alt=''
                aria-hidden='true'
                fill
                sizes='100vw'
                className='-z-20 object-cover object-[50%_45%]'
            />
            <div aria-hidden='true' className='absolute inset-0 -z-10 bg-navy/75' />
            {/* Soft coral glow behind the photo column. */}
            <div
                aria-hidden='true'
                className='absolute top-1/2 right-[8%] -z-10 hidden size-[420px] -translate-y-1/2 rounded-full bg-coral/25 blur-[120px] lg:block'
            />

            <Container size={containerSize} className='relative py-12 lg:py-16'>
                <div className='grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16'>
                    <div className='section-head'>
                        <Reveal>
                            <p className='flex items-center gap-2.5 text-[15px] font-medium text-coral'>
                                <span className='h-px w-8 bg-coral' aria-hidden='true' />
                                {ctaBanner.eyebrow}
                            </p>
                        </Reveal>
                        <Reveal delay={stagger(1)}>
                            <h2 className='mt-4 font-poppins text-[28px] leading-[1.15] font-semibold text-white sm:text-5xl'>
                                {ctaBanner.titleLight} {ctaBanner.titleBold}
                            </h2>
                        </Reveal>
                        <Reveal delay={stagger(2)}>
                            <p className='mt-5 max-w-[540px] text-base leading-relaxed text-white/75'>
                                {details.description}
                            </p>
                        </Reveal>

                        <Reveal
                            delay={stagger(3)}
                            distance={24}
                            className='mt-10 grid max-w-[560px] grid-cols-1 gap-4 sm:grid-cols-2'>
                            <a
                                href={site.googleReviews.url}
                                target='_blank'
                                rel='noopener noreferrer'
                                className={cardClasses}>
                                <span className='font-poppins text-[32px] leading-none font-semibold text-navy'>
                                    {site.googleReviews.rating}
                                </span>
                                <span>
                                    <span className='flex gap-0.5 text-star' aria-hidden='true'>
                                        {Array.from({ length: 5 }, (_, i) => (
                                            <Star key={i} className='size-3.5 fill-current' />
                                        ))}
                                    </span>
                                    <span className='mt-1 block text-[13px] text-ink-muted'>
                                        {site.googleReviews.count}
                                    </span>
                                </span>
                            </a>
                            <a href={site.phone.href} className={cardClasses}>
                                <span className='flex size-11 shrink-0 items-center justify-center rounded-[5px] bg-navy-soft text-navy transition-colors duration-300 group-hover:bg-navy group-hover:text-white'>
                                    <Phone className='size-[18px]' strokeWidth={2.2} aria-hidden='true' />
                                </span>
                                <span className='min-w-0'>
                                    <span className='block text-[13px] text-ink-muted'>{details.phoneLabel}</span>
                                    <span className='block font-poppins text-[15px] font-medium text-ink'>
                                        {site.phone.display}
                                    </span>
                                </span>
                            </a>
                        </Reveal>
                    </div>

                    <Reveal
                        animation='fadeInRight'
                        delay={stagger(2)}
                        className='relative mx-auto w-full max-w-[320px] lg:mr-4'>
                        <div className='motion-safe:animate-float-soft'>
                            <div className='relative aspect-[4/5] overflow-hidden rounded-[5px] border-[6px] border-white/95 shadow-[0_30px_70px_-25px_rgba(0,0,0,0.7)]'>
                                <Image
                                    src={details.feature.src}
                                    alt={details.feature.alt}
                                    fill
                                    sizes='(min-width: 1024px) 320px, 90vw'
                                    className='object-cover'
                                />
                            </div>
                        </div>
                    </Reveal>
                </div>
            </Container>
        </section>
    );
}
