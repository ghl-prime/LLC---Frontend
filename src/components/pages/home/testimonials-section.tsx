import Image from 'next/image';

import { ArrowRight, PenLine, Star } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { BrandGlyph } from '@/components/layout/social-icon';
import { RefImage } from '@/components/shared/ref-image';
import { EyebrowPill, Heading, LlcCrest } from '@/components/shared/typography';
import { Button } from '@/components/ui/button';
import { testimonials as testimonialsFallback } from '@/content/home';
import { referenceImages } from '@/content/reference-images';
import { getPageSection, getReviews, getSiteConfig } from '@/lib/api';

import { Stars } from './reviews-slider';
import { ReviewsSpotlight } from './reviews-spotlight';

/**
 * Editorial trust bento: a Google rating summary card (4 columns) beside the review spotlight and its avatar strip
 * (8 columns), on a veiled campus photo. Every number comes from the Google reviews settings.
 */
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
        <section aria-labelledby='testimonials-title' className='relative isolate overflow-hidden py-16 lg:py-24'>
            <RefImage
                src={referenceImages.campus.src}
                fallback={referenceImages.campus.fallback}
                alt=''
                fill
                className='-z-20'
            />
            {/* Flat 80% veil keeps the campus visible; text on it is navy only (at least 7:1 over a black pixel). */}
            <div aria-hidden='true' className='absolute inset-0 -z-10 bg-dash-bg/80' />

            <Container size='wide'>
                <div className='section-head flex reveal-on-view flex-col gap-5 lg:flex-row lg:items-end lg:justify-between'>
                    <div>
                        <EyebrowPill
                            icon={<LlcCrest />}
                            badge={
                                <>
                                    {google.rating}
                                    <Star className='size-3 fill-current stroke-0' aria-hidden='true' />
                                    <span className='sr-only'> out of 5</span>
                                </>
                            }>
                            {testimonials.eyebrow}
                        </EyebrowPill>
                        <Heading id='testimonials-title' variant='h2' tone='navy' className='mt-3'>
                            {testimonials.title}
                        </Heading>
                    </div>
                    <Button asChild size='cta' variant='primary' className='w-fit'>
                        <a href={google.url} target='_blank' rel='noopener noreferrer'>
                            View all reviews
                            <ArrowRight className='size-4' aria-hidden='true' />
                        </a>
                    </Button>
                </div>

                <div className='mt-8 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12'>
                    <div className='flex reveal-on-view flex-col justify-between gap-6 rounded-xl border border-line bg-surface/90 p-6 lg:col-span-4'>
                        <div>
                            <div className='flex items-center gap-3 border-b border-line pb-5'>
                                <span className='relative shrink-0'>
                                    <Image
                                        src={summary.avatar.src}
                                        alt={summary.avatar.alt}
                                        width={44}
                                        height={44}
                                        sizes='44px'
                                        className='size-11 rounded-md object-cover'
                                    />
                                    {/* Google mark: says where the rating and reviews come from. */}
                                    <span className='absolute -right-1.5 -bottom-1.5 flex size-6 items-center justify-center rounded-full border border-line bg-surface'>
                                        <BrandGlyph glyph='google' className='size-3.5 text-navy' />
                                        <span className='sr-only'>Google</span>
                                    </span>
                                </span>
                                <div className='min-w-0 flex-1'>
                                    <p className='truncate text-[15px] font-semibold text-ink'>{summary.name}</p>
                                    <p className='text-[13px] text-ink-muted'>Reviews on Google</p>
                                </div>
                                {Number(google.rating) >= 4.5 ? (
                                    <span className='shrink-0 rounded-sm bg-success-soft px-2 py-0.5 text-[13px] font-semibold text-success'>
                                        Excellent
                                    </span>
                                ) : null}
                            </div>
                            <div className='flex items-end gap-3 pt-6'>
                                <span className='font-heading text-5xl leading-none font-semibold text-navy tabular-nums'>
                                    {google.rating}
                                </span>
                                <span>
                                    <Stars size='sm' rating={Number(google.rating)} />
                                    <span className='mt-1 block text-[15px] text-ink-muted'>
                                        Based on {google.count}
                                    </span>
                                </span>
                            </div>
                            <p className='mt-6 type-body text-ink-muted'>
                                Students rate their experience with us {google.rating} out of 5 on Google. Read how our
                                advisers helped them apply to UK universities, in their own words, or leave a review of
                                your own.
                            </p>
                        </div>
                        <div className='flex flex-col gap-4'>
                            <Button asChild size='cta' variant='outlineNavy' className='w-full'>
                                <a href={google.url} target='_blank' rel='noopener noreferrer'>
                                    <PenLine className='size-4' aria-hidden='true' />
                                    {summary.writeReview}
                                </a>
                            </Button>
                            <p className='border-t border-line pt-4 text-[13px] text-ink-muted'>
                                Advising students since {site.founded}
                            </p>
                        </div>
                    </div>

                    <div className='reveal-on-view lg:col-span-8'>
                        <ReviewsSpotlight
                            reviews={reviews}
                            readMoreLabel={testimonials.readMore}
                            reviewsUrl={google.url}
                        />
                    </div>
                </div>
            </Container>
        </section>
    );
}
