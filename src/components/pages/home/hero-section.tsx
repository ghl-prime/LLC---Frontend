import Image from 'next/image';
import Link from 'next/link';

import {
    Award,
    BadgeCheck,
    BookOpen,
    CalendarCheck,
    GraduationCap,
    Landmark,
    Languages,
    type LucideIcon,
    MapPin,
    Star
} from 'lucide-react';

import { CountUp } from '@/components/motion';
import { GoogleG } from '@/components/shared/google-g';
import { EyebrowPill, LlcCrest } from '@/components/shared/typography';
import { Button } from '@/components/ui/button';
import { homeHeroContent as contentFallback, homeHero as homeHeroFallback } from '@/content/home';
import { getPageSection, getSiteConfig } from '@/lib/api';
import { cn } from '@/lib/utils';

import { HeroVideo } from './hero-video';
import { RiseIn } from './stats-bento-motion';

/**
 * Photo KPI cards, matching the client reference: a photo per card under a top-to-bottom wash (32% to 92%) in the
 * reference's colours, white text pinned to the bottom. The wash is 92% behind the text, so it stays readable.
 */
const KPI_CARDS: Record<string, { from: string; to: string; photo: { src: string; position?: string } }> = {
    blue: {
        from: 'rgba(13,68,148,0.32)',
        to: 'rgba(13,68,148,0.92)',
        photo: { src: '/images/shared/students-corridor.webp', position: '50% 30%' }
    },
    crimson: {
        from: 'rgba(114,42,57,0.32)',
        to: 'rgba(114,42,57,0.92)',
        photo: { src: '/images/blog/russell-group-universities.jpg', position: '50% 35%' }
    },
    navy: {
        from: 'rgba(15,39,96,0.32)',
        to: 'rgba(15,39,96,0.92)',
        photo: { src: '/images/shared/students-collaborating.webp', position: '50% 0%' }
    },
    orange: {
        from: 'rgba(168,36,36,0.32)',
        to: 'rgba(143,15,21,0.92)',
        photo: { src: '/images/services/hero-advice.webp', position: '50% 0%' }
    },
    teal: {
        from: 'rgba(28,93,76,0.32)',
        to: 'rgba(22,74,60,0.92)',
        photo: { src: '/images/home/life-1.jpg', position: '50% 14%' }
    }
};

const ICONS: Record<string, LucideIcon> = {
    graduation: GraduationCap,
    university: Landmark,
    languages: Languages,
    support: Award,
    location: MapPin
};

/**
 * Home hero: full-bleed campus photo under a navy veil, content centred in a 1500px frame.
 * Left: split eyebrow pill, H1, lead, primary + outline CTAs and the Google trust line. Right: the autoplaying intro
 * video card. Bottom: separate frosted KPI cards with the real headline figures counting up.
 */
export async function HeroSection() {
    const [homeHero, content, site] = await Promise.all([
        getPageSection('home', 'homeHero', homeHeroFallback),
        getPageSection('home', 'homeHeroContent', contentFallback),
        getSiteConfig()
    ]);
    const backdrop = homeHero.backdrop ?? homeHeroFallback.backdrop;
    const eyebrow = 'eyebrow' in content && content.eyebrow ? content.eyebrow : contentFallback.eyebrow;
    const google = site.googleReviews;
    const kpis = content.highlights.filter((item) => item.icon !== 'google');

    return (
        <section aria-labelledby='home-hero-title' className='relative isolate overflow-hidden bg-navy-dark'>
            <Image
                src={backdrop.src}
                alt={backdrop.alt}
                fill
                priority
                sizes='100vw'
                data-hero-bg=''
                className='-z-20 object-cover'
            />
            {/* Solid veil: white text on navy-dark 85% stays above 10:1 over the lightest photo pixel. */}
            <div aria-hidden='true' className='absolute inset-0 -z-10 bg-navy-dark/85' />

            <div className='mx-auto flex w-full max-w-[1500px] flex-col justify-center px-5 py-16 md:px-8 lg:min-h-[860px] lg:py-24 2xl:min-h-[920px]'>
                <div
                    data-hero-content=''
                    className='grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-14'>
                    {/* Copy */}
                    <RiseIn className='section-head min-w-0 lg:col-span-5'>
                        <EyebrowPill icon={<LlcCrest />} badge={eyebrow.badge}>
                            {eyebrow.label}
                        </EyebrowPill>

                        <h1
                            id='home-hero-title'
                            className='mt-6 max-w-[640px] font-heading text-[30px] leading-[1.1] font-bold tracking-[-0.02em] text-balance text-white sm:text-[44px] xl:text-[56px]'>
                            {content.title}
                        </h1>
                        <p className='mt-5 max-w-[560px] text-[16px] leading-relaxed text-on-dark-muted lg:text-[17px]'>
                            {content.lead}
                        </p>

                        <div className='mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center lg:justify-start'>
                            <Button asChild variant='primary' size='cta' className='h-12 w-full px-6 sm:w-auto'>
                                <Link href={content.primaryCta.href}>
                                    <CalendarCheck className='size-[18px]' aria-hidden='true' />
                                    {content.primaryCta.label}
                                </Link>
                            </Button>
                            <Button asChild variant='outlineOnDark' size='cta' className='h-12 w-full px-6 sm:w-auto'>
                                <Link href={content.secondaryCta.href}>
                                    <BookOpen className='size-[18px]' aria-hidden='true' />
                                    {content.secondaryCta.label}
                                </Link>
                            </Button>
                        </div>

                        <a
                            href={google.url}
                            target='_blank'
                            rel='noopener noreferrer'
                            className='mt-7 inline-flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] text-on-dark-muted underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white'>
                            <span className='flex size-6 items-center justify-center rounded-full bg-white'>
                                <GoogleG className='size-4' />
                            </span>
                            <span className='inline-flex items-center gap-1 font-bold text-white tabular-nums'>
                                {google.rating}
                                <Star className='size-3.5 fill-star text-star' aria-hidden='true' />
                            </span>
                            <span className='tabular-nums'>from {google.count}</span>
                        </a>
                    </RiseIn>

                    {/* Video card */}
                    <RiseIn delay={0.15} className='min-w-0 lg:col-span-7'>
                        <div className='overflow-hidden rounded-xl border border-white/20 bg-navy'>
                            <div className='relative aspect-video'>
                                <HeroVideo src={homeHero.videoSrc} poster={homeHero.poster.src} />
                            </div>
                        </div>
                    </RiseIn>
                </div>

                {/* KPI dock */}
                <RiseIn delay={0.3}>
                    {/* Photo KPI cards (client reference). */}
                    <ul
                        className={cn(
                            'mt-12 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:mt-24 xl:mt-28',
                            kpis.length >= 5 ? 'lg:grid-cols-5' : 'lg:grid-cols-4'
                        )}>
                        {kpis.map((item, index) => {
                            const Icon = ICONS[item.icon] ?? BadgeCheck;
                            const card = KPI_CARDS[item.tone] ?? KPI_CARDS.navy;
                            return (
                                <li
                                    key={item.label}
                                    className={cn(
                                        'group relative isolate flex min-h-[104px] flex-col justify-end overflow-hidden rounded-xl border border-white/20 px-4 py-3.5 text-white shadow-md',
                                        index === kpis.length - 1 &&
                                            kpis.length % 2 === 1 &&
                                            'sm:col-span-2 lg:col-span-1'
                                    )}>
                                    <Image
                                        src={card.photo.src}
                                        alt=''
                                        fill
                                        sizes='(min-width: 1024px) 280px, 50vw'
                                        style={{ objectPosition: card.photo.position }}
                                        className='-z-20 object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none'
                                    />
                                    <span
                                        aria-hidden='true'
                                        className='absolute inset-0 -z-10'
                                        style={{
                                            background: `linear-gradient(180deg, ${card.from} 0%, ${card.to} 100%)`
                                        }}
                                    />
                                    <span className='block font-heading text-[24px] leading-none font-bold tabular-nums'>
                                        <CountUp value={item.value} delay={400 + index * 120} />
                                    </span>
                                    <span className='mt-1.5 flex items-center gap-1.5 text-[13px] leading-snug font-medium'>
                                        <Icon className='size-3.5 shrink-0' strokeWidth={1.75} aria-hidden='true' />
                                        {item.label}
                                    </span>
                                </li>
                            );
                        })}
                    </ul>
                </RiseIn>
            </div>
        </section>
    );
}
