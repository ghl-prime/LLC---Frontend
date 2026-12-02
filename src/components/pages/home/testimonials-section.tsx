import Image from 'next/image';

import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { Eyebrow, Heading } from '@/components/shared/typography';
import { testimonials as testimonialsFallback } from '@/content/home';
import { getPageSection, getReviews, getSiteConfig } from '@/lib/api';

import { ReviewsSlider, Stars } from './reviews-slider';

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
        <section className='bg-surface py-16 lg:pt-[100px] lg:pb-[100px]'>
            <Container>
                <div className='text-center'>
                    <Reveal>
                        <Eyebrow>{testimonials.eyebrow}</Eyebrow>
                    </Reveal>
                    <Reveal delay={stagger(1)}>
                        <Heading variant='h2-sm' tone='ink' className='mt-1'>
                            {testimonials.title}
                        </Heading>
                    </Reveal>
                </div>
                <div className='mt-14 grid grid-cols-1 items-center gap-10 lg:grid-cols-[290px_minmax(0,1fr)] lg:gap-0'>
                    <Reveal animation='fadeInLeft' className='flex items-start gap-4 lg:pl-2'>
                        <Image
                            src={summary.avatar.src}
                            alt={summary.avatar.alt}
                            width={65}
                            height={65}
                            sizes='65px'
                            className='size-[65px] shrink-0 rounded-sm object-cover'
                        />
                        <div>
                            <p className='max-w-[190px] type-review text-base font-semibold text-black'>
                                {summary.name}
                            </p>
                            <div className='mt-1.5'>
                                <Stars size='lg' rating={Number(google.rating)} />
                            </div>
                            <p className='mt-1.5 type-review text-sm text-black'>{google.count}</p>
                            <a
                                href={google.url}
                                target='_blank'
                                rel='noopener noreferrer'
                                className='mt-3 inline-flex h-[35px] items-center rounded-[5px] border border-ink-muted px-[17px] type-review text-sm font-semibold text-black transition-colors duration-150 hover:bg-surface-soft'>
                                {summary.writeReview}
                            </a>
                        </div>
                    </Reveal>
                    <Reveal animation='fadeInRight' delay={stagger(1)} className='lg:pr-4'>
                        <ReviewsSlider
                            reviews={reviews}
                            readMoreLabel={testimonials.readMore}
                            reviewsUrl={google.url}
                        />
                    </Reveal>
                </div>
            </Container>
        </section>
    );
}
