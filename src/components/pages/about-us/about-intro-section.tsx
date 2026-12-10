import Image from 'next/image';
import Link from 'next/link';

import { ArrowRight, Check, ChevronRight, Info } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { CountUp, Reveal, stagger } from '@/components/motion';
import { aboutIntro as aboutIntroFallback, aboutStats as aboutStatsFallback } from '@/content/about-us';
import { getPageSection } from '@/lib/api';

/**
 * About hero: a full-resolution campus photo under a left-weighted navy gradient. Wide headline, lead, three promise
 * ticks and CTAs on the left; on the right a white "admissions record" panel (crest, founding line, the four
 * counting figures on a hairline 2 × 2 board, adviser link).
 */
export async function AboutIntroSection() {
    const [intro, stats] = await Promise.all([
        getPageSection('about-us', 'aboutIntro', aboutIntroFallback),
        getPageSection('home', 'homeStats', aboutStatsFallback)
    ]);
    const points = intro.points ?? aboutIntroFallback.points;
    const card = { ...aboutIntroFallback.card, ...intro.card };

    return (
        <section className='relative isolate overflow-hidden bg-navy-dark text-white'>
            <div aria-hidden='true' className='absolute inset-0 -z-10'>
                <Image
                    src={intro.photos.main.src}
                    alt=''
                    fill
                    priority
                    sizes='100vw'
                    className='animate-hero-settle object-cover object-[center_40%]'
                />
                <div className='absolute inset-0 bg-[linear-gradient(95deg,var(--color-navy-dark)_0%,color-mix(in_oklab,var(--color-navy-dark)_85%,transparent)_35%,color-mix(in_oklab,var(--color-navy)_40%,transparent)_70%,color-mix(in_oklab,var(--color-navy)_20%,transparent)_100%)]' />
                <div className='absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-navy-dark to-transparent' />
            </div>

            <Container size='wide' className='pt-8 pb-16 lg:pt-12 lg:pb-28'>
                <nav aria-label='Breadcrumb'>
                    <ol className='flex items-center gap-1.5 text-sm text-white/70'>
                        <li>
                            <Link href='/' className='transition-colors duration-150 hover:text-white'>
                                Home
                            </Link>
                        </li>
                        <li className='flex items-center gap-1.5'>
                            <ChevronRight className='size-3.5' aria-hidden='true' />
                            <span aria-current='page' className='text-white'>
                                About Us
                            </span>
                        </li>
                    </ol>
                </nav>

                <div className='mt-10 grid items-center gap-14 lg:mt-16 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-16 xl:grid-cols-[minmax(0,1fr)_420px] xl:gap-24'>
                    <div>
                        <Reveal>
                            <p className='inline-flex w-fit items-center gap-2 rounded-[5px] bg-white px-3 py-1.5 text-sm font-semibold text-navy'>
                                <Info className='size-4 text-coral' aria-hidden='true' />
                                {intro.eyebrow}
                            </p>
                        </Reveal>
                        <Reveal delay={stagger(1)}>
                            <h1 className='mt-6 max-w-[20ch] font-poppins text-[36px] leading-[1.1] font-semibold tracking-[-0.01em] text-balance sm:text-[48px] lg:text-[58px] xl:text-[64px]'>
                                {intro.title}
                            </h1>
                        </Reveal>
                        <Reveal delay={stagger(2)}>
                            <p className='mt-6 max-w-[44rem] text-lg leading-[1.7] text-pretty text-white/80'>
                                {intro.description}
                            </p>
                        </Reveal>
                        <Reveal delay={stagger(3)}>
                            <ul className='mt-7 flex flex-wrap gap-x-7 gap-y-3'>
                                {points.map((point) => (
                                    <li
                                        key={point}
                                        className='inline-flex items-center gap-2.5 text-[15px] font-medium'>
                                        <span className='flex size-5 items-center justify-center rounded-full bg-coral'>
                                            <Check className='size-3' strokeWidth={3} aria-hidden='true' />
                                        </span>
                                        {point}
                                    </li>
                                ))}
                            </ul>
                        </Reveal>
                        <Reveal delay={stagger(4)} className='mt-10 flex flex-wrap gap-3'>
                            <Link
                                href={intro.primaryCta.href}
                                className='btn-premium inline-flex h-[52px] items-center gap-2 rounded-[8px] bg-coral px-7 text-[15px] font-semibold text-white [--btn-fill:var(--color-surface)] hover:text-navy'>
                                {intro.primaryCta.label}
                                <ArrowRight className='size-4' aria-hidden='true' />
                            </Link>
                            <Link
                                href={intro.secondaryCta.href}
                                className='btn-premium inline-flex h-[52px] items-center rounded-[8px] border border-white/40 px-7 text-[15px] font-semibold text-white [--btn-fill:var(--color-surface)] hover:text-navy'>
                                {intro.secondaryCta.label}
                            </Link>
                        </Reveal>
                    </div>

                    {/* Admissions record panel. */}
                    <Reveal
                        delay={stagger(2)}
                        className='w-full max-w-[460px] overflow-hidden rounded-[16px] bg-white text-navy shadow-[0_30px_80px_-20px_rgb(10_18_48/0.6)] max-lg:mx-auto'>
                        <div className='flex items-center gap-3.5 px-6 pt-6 pb-5 sm:px-7'>
                            <span className='flex size-12 shrink-0 items-center justify-center rounded-[10px] bg-[#F6F7FB] p-2'>
                                <Image
                                    src={intro.card.crest.src}
                                    alt={intro.card.crest.alt}
                                    width={36}
                                    height={36}
                                    className='h-auto w-full object-contain'
                                />
                            </span>
                            <span className='min-w-0 flex-1'>
                                <span className='block truncate font-poppins text-[17px] font-semibold'>
                                    {card.name}
                                </span>
                                <span className='block text-sm text-ink-muted'>
                                    {card.since} · {card.badge}
                                </span>
                            </span>
                        </div>
                        <dl className='grid grid-cols-2 border-y border-line'>
                            {stats.map((stat) => (
                                <div
                                    key={stat.label}
                                    className='flex flex-col gap-1 px-6 py-5 odd:border-r odd:border-line nth-[n+3]:border-t nth-[n+3]:border-line sm:px-7 sm:py-6'>
                                    <dd className='order-1 font-poppins text-[30px] leading-none font-semibold text-coral tabular-nums sm:text-[34px]'>
                                        <CountUp value={stat.value} />
                                    </dd>
                                    <dt className='order-2 mt-1.5 text-sm leading-snug font-semibold'>{stat.label}</dt>
                                    <dd className='order-3 text-xs text-ink-muted'>{stat.caption}</dd>
                                </div>
                            ))}
                        </dl>
                        <Link
                            href={card.cta.href}
                            className='group flex items-center justify-between gap-3 bg-navy px-6 py-4 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-coral sm:px-7'>
                            {card.cta.label}
                            <ArrowRight
                                className='size-[18px] transition-transform duration-200 group-hover:translate-x-1'
                                aria-hidden='true'
                            />
                        </Link>
                    </Reveal>
                </div>
            </Container>
        </section>
    );
}
