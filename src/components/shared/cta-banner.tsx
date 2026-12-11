import Image from 'next/image';
import Link from 'next/link';

import { ArrowRight } from 'lucide-react';

import { BrandLogo } from '@/components/layout/brand-logo';
import { Container, type ContainerSize } from '@/components/layout/container';
import { BrandGlyph } from '@/components/layout/social-icon';
import { Button } from '@/components/ui/button';
import { ctaBannerDetails as ctaBannerDetailsFallback, ctaBanner as ctaBannerFallback } from '@/content/shared';
import { getPageSection, getSiteConfig } from '@/lib/api';

/**
 * "We Offer Free Consultations" banner at the bottom of every page: a rounded photo panel inside the container, navy
 * overlay fading from the left, logo card, short label, title, description, contact button and WhatsApp button.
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

    return (
        <section className='bg-surface py-12 lg:py-16'>
            <Container size={containerSize}>
                <div className='relative isolate overflow-hidden rounded-xl bg-primary'>
                    <Image
                        src='/images/shared/cta-backdrop.webp'
                        alt=''
                        aria-hidden='true'
                        fill
                        sizes='(min-width: 1280px) 1280px, 100vw'
                        className='-z-20 object-cover object-[70%_30%]'
                    />
                    <div
                        aria-hidden='true'
                        className='absolute inset-0 -z-10 bg-[linear-gradient(90deg,color-mix(in_oklab,var(--color-primary)_90%,transparent)_0%,color-mix(in_oklab,var(--color-primary)_80%,transparent)_45%,transparent_68%)] max-md:bg-primary/90'
                    />

                    <div className='max-w-[600px] px-6 py-10 sm:px-12 sm:py-12'>
                        <span className='inline-flex rounded-lg bg-surface px-4 py-2.5'>
                            <BrandLogo className='h-11' sizes='90px' />
                        </span>
                        <p className='mt-6 text-[14px] font-semibold text-white'>{ctaBanner.eyebrow}</p>
                        <h2 className='mt-2 font-heading text-[30px] leading-[1.15] font-bold text-white sm:text-[40px]'>
                            {ctaBanner.titleLight} {ctaBanner.titleBold}
                        </h2>
                        <p className='mt-4 text-[16px] leading-[1.65] text-white'>{details.description}</p>
                        <div className='mt-7 flex flex-wrap items-center gap-3'>
                            <Button asChild variant='primaryOnDark' size='cta'>
                                <Link href={ctaBanner.cta.href}>
                                    {ctaBanner.cta.label}
                                    <ArrowRight className='size-4' aria-hidden='true' />
                                </Link>
                            </Button>
                            <Button asChild variant='outlineOnDark' size='cta'>
                                <a href={site.whatsapp.href} target='_blank' rel='noopener noreferrer'>
                                    <BrandGlyph glyph='whatsapp' className='size-[18px]' />
                                    WhatsApp us
                                </a>
                            </Button>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}
