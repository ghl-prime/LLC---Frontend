import { BrandLogo } from '@/components/layout/brand-logo';
import { Container } from '@/components/layout/container';
import { Reveal } from '@/components/motion';
import { Eyebrow, Heading } from '@/components/shared/typography';
import { testimonials } from '@/content/home';
import { siteConfig } from '@/lib/site-config';

import { ReviewsSlider, Stars } from './reviews-slider';

export function TestimonialsSection() {
    return (
        <section className='bg-surface py-16 lg:pt-[100px] lg:pb-[100px]'>
            <Container>
                <Reveal className='text-center'>
                    <Eyebrow>{testimonials.eyebrow}</Eyebrow>
                    <Heading variant='h2-sm' tone='ink' className='mt-1'>
                        {testimonials.title}
                    </Heading>
                </Reveal>
                <Reveal className='mt-14 grid grid-cols-1 items-center gap-10 lg:grid-cols-[290px_1fr] lg:gap-0'>
                    <div className='flex items-start gap-4 lg:pl-2'>
                        <div className='flex size-[65px] shrink-0 items-center justify-center overflow-hidden rounded-sm bg-surface-soft'>
                            <BrandLogo variant='color' className='h-12' sizes='80px' />
                        </div>
                        <div>
                            <p className='max-w-[190px] type-review text-base font-semibold text-black'>
                                {testimonials.summary.name}
                            </p>
                            <div className='mt-1.5'>
                                <Stars size='lg' />
                            </div>
                            <p className='mt-1.5 type-review text-sm text-black'>{siteConfig.googleReviews.count}</p>
                            <a
                                href={siteConfig.googleReviews.url}
                                target='_blank'
                                rel='noopener noreferrer'
                                className='mt-3 inline-flex h-[35px] items-center rounded-[5px] border border-ink-muted px-[17px] type-review text-sm font-semibold text-black transition-colors duration-150 hover:bg-surface-soft'>
                                {testimonials.summary.writeReview}
                            </a>
                        </div>
                    </div>
                    <div className='lg:pr-4'>
                        <ReviewsSlider
                            reviews={testimonials.reviews}
                            readMoreLabel={testimonials.readMore}
                            reviewsUrl={siteConfig.googleReviews.url}
                        />
                    </div>
                </Reveal>
            </Container>
        </section>
    );
}
