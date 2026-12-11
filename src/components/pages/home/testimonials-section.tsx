import { ArrowRight, PenLine, Star } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { BrandGlyph } from '@/components/layout/social-icon';
import { RefImage } from '@/components/shared/ref-image';
import { EyebrowPill, Heading, LlcCrest } from '@/components/shared/typography';
import { Button } from '@/components/ui/button';
import { testimonials as testimonialsFallback } from '@/content/home';
import { referenceImages } from '@/content/reference-images';
import { getPageSection, getReviews, getSiteConfig } from '@/lib/api';

import { ReviewsSlider, Stars } from './reviews-slider';

/**
 * Google reviews on a veiled campus photo: title and two buttons, then the rating summary beside the arrows over a
 * looping, autoplaying carousel of review cards (3 per row on desktop). Every number comes from the Google settings.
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
                className='-z-20 object-cover object-top'
            />
            {/* Navy veil: text on it is white only. */}
            <div aria-hidden='true' className='absolute inset-0 -z-10 bg-navy/85' />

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
                        <Heading id='testimonials-title' variant='h2' tone='white' className='mt-3'>
                            {testimonials.title}
                        </Heading>
                    </div>
                    <div className='flex flex-wrap gap-3'>
                        <Button asChild size='cta' variant='primaryOnDark'>
                            <a href={google.url} target='_blank' rel='noopener noreferrer'>
                                View all reviews
                                <ArrowRight className='size-4' aria-hidden='true' />
                            </a>
                        </Button>
                        <Button asChild size='cta' variant='outlineOnDark'>
                            <a href={google.url} target='_blank' rel='noopener noreferrer'>
                                <PenLine className='size-4' aria-hidden='true' />
                                {summary.writeReview}
                            </a>
                        </Button>
                    </div>
                </div>

                <div className='mt-10 reveal-on-view'>
                    <ReviewsSlider
                        reviews={reviews.filter((review) => review.text.trim().length >= 60)}
                        readMoreLabel={testimonials.readMore}
                        reviewsUrl={google.url}
                        header={
                            <div className='flex items-center gap-4 text-white'>
                                <span className='font-heading text-[40px] leading-none font-semibold tabular-nums'>
                                    {google.rating}
                                </span>
                                <span>
                                    <Stars size='sm' rating={Number(google.rating)} />
                                    <span className='mt-1 flex items-center gap-1.5 text-[14px] text-on-dark-muted'>
                                        <BrandGlyph glyph='google' className='size-3.5 text-white' />
                                        Based on {google.count}
                                    </span>
                                </span>
                            </div>
                        }
                    />
                </div>
            </Container>
        </section>
    );
}
