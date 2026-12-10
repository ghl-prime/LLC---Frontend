import Link from 'next/link';

import { ArrowRight, ArrowUpRight, ChevronRight, MessageSquareQuote, Quote, Star } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { IconImage } from '@/components/shared/icon-image';
import { reviewsPage as reviewsFallback } from '@/content/reviews';
import { getPageSection, getReviews, getSiteConfig } from '@/lib/api';

import { ReviewAvatar, ReviewCard, ReviewTime } from './review-card';

const load = () =>
    Promise.all([getPageSection('reviews', 'reviewsPage', reviewsFallback), getReviews(), getSiteConfig()]);

/**
 * Reviews page: a white hero (copy and actions on the left, the Google rating card with the reviewers' faces on the
 * right), the longest review as a navy pull quote, then every review in full on a tinted masonry wall.
 */
export async function ReviewsPageSections() {
    const [copy, reviews, site] = await load();
    const google = site.googleReviews;
    const featured = reviews.toSorted((a, b) => b.text.length - a.text.length)[0];
    const wall = reviews.filter((review) => review !== featured);
    const faces = reviews.slice(0, 5);

    return (
        <>
            <section className='bg-white pt-8 pb-16 lg:pt-12 lg:pb-24'>
                <Container size='wide'>
                    <nav aria-label='Breadcrumb'>
                        <ol className='flex items-center gap-1.5 text-sm text-ink-muted'>
                            <li>
                                <Link href='/' className='transition-colors duration-150 hover:text-navy'>
                                    Home
                                </Link>
                            </li>
                            <li className='flex items-center gap-1.5'>
                                <ChevronRight className='size-3.5' aria-hidden='true' />
                                <Link href='/about-us' className='transition-colors duration-150 hover:text-navy'>
                                    About Us
                                </Link>
                            </li>
                            <li className='flex items-center gap-1.5'>
                                <ChevronRight className='size-3.5' aria-hidden='true' />
                                <span aria-current='page' className='text-navy'>
                                    {copy.eyebrow}
                                </span>
                            </li>
                        </ol>
                    </nav>

                    <div className='mt-10 grid items-center gap-12 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-20'>
                        <div>
                            <Reveal>
                                <p className='inline-flex w-fit items-center gap-2 rounded-[5px] bg-coral-soft px-3 py-1.5 text-sm font-semibold text-coral'>
                                    <MessageSquareQuote className='size-4' aria-hidden='true' />
                                    {copy.eyebrow}
                                </p>
                            </Reveal>
                            <Reveal delay={stagger(1)}>
                                <h1 className='mt-5 max-w-[16ch] font-poppins text-[38px] leading-[1.08] font-semibold tracking-[-0.01em] text-balance text-navy sm:text-[52px] lg:text-[60px]'>
                                    {copy.title}
                                </h1>
                            </Reveal>
                            <Reveal delay={stagger(2)}>
                                <p className='mt-6 max-w-[38rem] text-lg leading-[1.7] text-pretty text-ink-muted'>
                                    {copy.description}
                                </p>
                            </Reveal>
                            <Reveal delay={stagger(3)} className='mt-9 flex flex-wrap gap-3'>
                                <a
                                    href={copy.writeCta.href || google.url}
                                    target='_blank'
                                    rel='noopener noreferrer'
                                    className='btn-premium inline-flex h-[52px] items-center gap-2 rounded-[8px] bg-coral px-7 text-[15px] font-semibold text-white [--btn-fill:var(--color-navy)]'>
                                    {copy.writeCta.label}
                                    <ArrowUpRight className='size-4' aria-hidden='true' />
                                </a>
                                <Link
                                    href={copy.consultCta.href}
                                    className='inline-flex h-[52px] items-center rounded-[8px] border border-line px-7 text-[15px] font-semibold text-navy transition-colors duration-200 hover:border-navy hover:bg-navy hover:text-white'>
                                    {copy.consultCta.label}
                                </Link>
                            </Reveal>
                        </div>

                        {/* Google rating card. */}
                        <Reveal
                            delay={stagger(2)}
                            className='overflow-hidden rounded-[20px] bg-navy text-white shadow-[0_40px_80px_-40px_rgb(24_39_90/0.7)]'>
                            <div className='p-7 sm:p-8'>
                                <div className='flex items-center gap-2.5'>
                                    <span className='flex size-9 items-center justify-center rounded-full bg-white'>
                                        <IconImage src='/images/icons/google-g.svg' size={20} className='size-5' />
                                    </span>
                                    <span className='text-sm font-semibold text-white/80'>{copy.ratingLabel}</span>
                                </div>
                                <div className='mt-6 flex items-end gap-4'>
                                    <span className='font-poppins text-[80px] leading-[0.85] font-semibold tabular-nums'>
                                        {google.rating}
                                    </span>
                                    <span className='pb-1'>
                                        <span className='flex text-star' aria-hidden='true'>
                                            {Array.from({ length: 5 }, (_, index) => (
                                                <Star key={index} className='size-5 fill-current stroke-0' />
                                            ))}
                                        </span>
                                        <span className='mt-1.5 block text-sm text-white/70'>{google.count}</span>
                                    </span>
                                </div>
                                <div className='mt-8 flex items-center gap-4 border-t border-white/15 pt-6'>
                                    <span className='flex -space-x-2.5'>
                                        {faces.map((review) => (
                                            <span
                                                key={`${review.name}-${review.date}`}
                                                className='rounded-full ring-[3px] ring-navy'>
                                                <ReviewAvatar review={review} size={40} />
                                            </span>
                                        ))}
                                    </span>
                                    <span className='text-sm leading-snug text-white/75'>
                                        {reviews.length} reviews on this page, written by LLC students
                                    </span>
                                </div>
                            </div>
                            <a
                                href={google.url}
                                target='_blank'
                                rel='noopener noreferrer'
                                className='group flex items-center justify-between gap-3 bg-white/[0.07] px-7 py-4 text-[15px] font-semibold transition-colors duration-200 hover:bg-coral sm:px-8'>
                                {copy.allReviewsLabel}
                                <ArrowRight
                                    className='size-[18px] transition-transform duration-200 group-hover:translate-x-1'
                                    aria-hidden='true'
                                />
                            </a>
                        </Reveal>
                    </div>
                </Container>
            </section>

            {featured ? (
                <section aria-label={copy.featuredLabel} className='bg-navy-dark py-16 text-white lg:py-24'>
                    <Container size='wide'>
                        <Reveal className='mx-auto max-w-[920px] text-center'>
                            <Quote className='mx-auto size-12 fill-coral text-coral' aria-hidden='true' />
                            <p className='mt-4 text-xs font-semibold tracking-[0.12em] text-white/50 uppercase'>
                                {copy.featuredLabel}
                            </p>
                            <blockquote className='mt-6 font-poppins text-[19px] leading-[1.65] font-medium text-pretty sm:text-[21px] lg:text-[23px]'>
                                {featured.text}
                            </blockquote>
                            <div className='mt-10 flex items-center justify-center gap-3.5'>
                                <ReviewAvatar review={featured} size={48} />
                                <div className='text-left'>
                                    <p className='font-poppins font-semibold'>{featured.name}</p>
                                    <p className='text-sm text-white/60'>
                                        <ReviewTime date={featured.date} />
                                    </p>
                                </div>
                            </div>
                        </Reveal>
                    </Container>
                </section>
            ) : null}

            <section className='bg-[#F6F7FB] py-16 lg:py-24'>
                <Container size='wide'>
                    <Reveal className='flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between'>
                        <h2 className='font-poppins text-[30px] leading-tight font-semibold text-navy sm:text-[36px]'>
                            {copy.wallTitle}
                        </h2>
                        <a
                            href={google.url}
                            target='_blank'
                            rel='noopener noreferrer'
                            className='inline-flex items-center gap-1.5 text-sm font-semibold text-navy underline underline-offset-4 transition-colors duration-150 hover:text-coral'>
                            {copy.allReviewsLabel}
                            <ArrowUpRight className='size-4' aria-hidden='true' />
                        </a>
                    </Reveal>
                    <div className='mt-10 gap-6 [column-fill:_balance] sm:columns-2 lg:columns-3'>
                        {wall.map((review, index) => (
                            <Reveal
                                key={`${review.name}-${review.date}`}
                                delay={stagger(index % 3, 3)}
                                className='mb-6 break-inside-avoid'>
                                <ReviewCard review={review} />
                            </Reveal>
                        ))}
                    </div>
                </Container>
            </section>
        </>
    );
}
