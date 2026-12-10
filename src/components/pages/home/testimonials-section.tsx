import Image from 'next/image';

import { PenLine } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { testimonials as testimonialsFallback } from '@/content/home';
import { getPageSection, getReviews, getSiteConfig } from '@/lib/api';

import { Stars } from './reviews-slider';
import { ReviewsSpotlight } from './reviews-spotlight';

export async function TestimonialsSection() {
    const { eyebrow, title, summary: summaryFallback, readMore } = testimonialsFallback;
    const copyFallback = { eyebrow, title, summary: summaryFallback, readMore };
    const [testimonials, reviews, site] = await Promise.all([
        getPageSection('home', 'testimonials', copyFallback),
        getReviews(),
        getSiteConfig()
    ]);
    const google = site.googleReviews;
    const summary = {
        name: google.name ?? testimonials.summary.name,
        avatar: google.avatar ?? testimonials.summary.avatar,
        writeReview: google.writeReviewLabel ?? testimonials.summary.writeReview
    };
    return (
        <section className='bg-surface py-16 lg:py-24'>
            <Container>
                <Reveal className='flex flex-col gap-6 md:flex-row md:items-end md:justify-between'>
                    <h2 className='max-w-[640px] font-poppins text-3xl leading-tight font-semibold text-ink lg:text-[40px]'>
                        {testimonials.title}
                    </h2>
                    <div className='flex items-center gap-5'>
                        <a
                            href={google.url}
                            target='_blank'
                            rel='noopener noreferrer'
                            className='flex items-center gap-3 rounded-[5px] transition-opacity hover:opacity-80'>
                            <Image
                                src={summary.avatar.src}
                                alt={summary.avatar.alt}
                                width={44}
                                height={44}
                                sizes='44px'
                                className='size-11 shrink-0 rounded-[5px] object-cover'
                            />
                            <span>
                                <span className='flex items-center gap-2'>
                                    <span className='font-poppins text-xl leading-none font-semibold text-ink'>
                                        {google.rating}
                                    </span>
                                    <Stars size='sm' rating={Number(google.rating)} />
                                </span>
                                <span className='mt-1 block text-sm text-ink-muted'>{google.count}</span>
                            </span>
                        </a>
                        <span className='h-10 w-px bg-line' aria-hidden='true' />
                        <a
                            href={google.url}
                            target='_blank'
                            rel='noopener noreferrer'
                            className='inline-flex h-11 shrink-0 items-center gap-2 rounded-[5px] border border-navy px-4 text-sm font-medium whitespace-nowrap text-navy transition-colors duration-200 hover:bg-navy hover:text-white'>
                            <PenLine className='size-4' strokeWidth={2.2} aria-hidden='true' />
                            {summary.writeReview}
                        </a>
                    </div>
                </Reveal>
                <Reveal delay={stagger(1)} className='mt-10'>
                    <ReviewsSpotlight reviews={reviews} readMoreLabel={testimonials.readMore} reviewsUrl={google.url} />
                </Reveal>
            </Container>
        </section>
    );
}
