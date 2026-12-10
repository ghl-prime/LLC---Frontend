import Image from 'next/image';
import Link from 'next/link';

import {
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

import { Container } from '@/components/layout/container';
import { homeHeroContent as contentFallback, homeHero as homeHeroFallback } from '@/content/home';
import { getPageSection } from '@/lib/api';

import { HeroVideo } from './hero-video';

const ICONS: Record<string, LucideIcon> = {
    star: Star,
    graduation: GraduationCap,
    university: Landmark,
    languages: Languages,
    support: BadgeCheck,
    location: MapPin
};

/** Icon tile colour per tone. */
const TONES: Record<string, string> = {
    amber: 'bg-[#f6bb06] text-[#3a2c00]',
    blue: 'bg-[#1f6fb2] text-white',
    crimson: 'bg-crimson text-white',
    navy: 'bg-white text-navy',
    orange: 'bg-[#e0601f] text-white',
    teal: 'bg-[#14826f] text-white'
};

const GOOGLE_LOGO = '/images/icons/google-g.svg';

/**
 * Full-width hero over a campus photo under a navy tint. Left: H1, lead, two calls to action and the KPI tiles.
 * Right: the intro video at 16:9, vertically centred and bleeding to the viewport's right edge. Stacks (copy first, video below) under `lg`.
 */
export async function HeroSection() {
    const [homeHero, content] = await Promise.all([
        getPageSection('home', 'homeHero', homeHeroFallback),
        getPageSection('home', 'homeHeroContent', contentFallback)
    ]);
    const backdrop = homeHero.backdrop ?? homeHeroFallback.backdrop;

    return (
        <section aria-labelledby='home-hero-title' className='relative isolate overflow-hidden bg-navy-dark'>
            <Image src={backdrop.src} alt={backdrop.alt} fill priority sizes='100vw' className='-z-20 object-cover' />
            <div aria-hidden='true' className='absolute inset-0 -z-10 bg-navy-dark/80' />

            <Container
                size='wide'
                className='grid items-center gap-12 py-14 lg:min-h-[680px] lg:grid-cols-[minmax(0,520px)_minmax(0,1fr)] lg:gap-14 lg:py-16 xl:grid-cols-[minmax(0,600px)_minmax(0,1fr)] 2xl:min-h-[720px]'>
                <div className='min-w-0'>
                    <h1
                        id='home-hero-title'
                        className='max-w-[600px] font-heading text-[36px] leading-[1.12] font-semibold tracking-[-0.02em] text-balance text-white sm:text-[44px] xl:text-[52px]'>
                        {content.title}
                    </h1>
                    <p className='mt-5 max-w-[540px] text-base leading-relaxed text-white/80 lg:text-lg'>
                        {content.lead}
                    </p>
                    <div className='mt-8 flex flex-wrap gap-3'>
                        <Link
                            href={content.primaryCta.href}
                            className='btn-premium inline-flex h-12 items-center gap-2 rounded-[5px] bg-coral px-6 type-button text-white [--btn-fill:var(--color-surface)] hover:text-navy'>
                            <CalendarCheck className='size-[18px]' aria-hidden='true' />
                            {content.primaryCta.label}
                        </Link>
                        <Link
                            href={content.secondaryCta.href}
                            className='inline-flex h-12 items-center gap-2 rounded-xl border border-white/50 px-6 type-button text-white transition-colors duration-150 hover:border-white hover:bg-white/10'>
                            <BookOpen className='size-[18px]' aria-hidden='true' />
                            {content.secondaryCta.label}
                        </Link>
                    </div>

                    <ul className='mt-10 grid max-w-[600px] grid-cols-2 gap-3 sm:grid-cols-3'>
                        {content.highlights.map((item) => {
                            const Icon = ICONS[item.icon] ?? BadgeCheck;
                            return (
                                <li
                                    key={item.label}
                                    className='flex items-center gap-3 rounded-[5px] border border-white/15 bg-white/[0.07] px-3.5 py-3 backdrop-blur-md transition-colors duration-200 hover:border-white/35 hover:bg-white/[0.18]'>
                                    <span
                                        className={`flex size-8 shrink-0 items-center justify-center rounded-[5px] ${TONES[item.tone] ?? TONES.navy}`}>
                                        {item.icon === 'google' ? (
                                            <Image
                                                src={GOOGLE_LOGO}
                                                alt=''
                                                aria-hidden='true'
                                                width={18}
                                                height={18}
                                                unoptimized
                                                className='size-[18px]'
                                            />
                                        ) : (
                                            <Icon className='size-4' aria-hidden='true' />
                                        )}
                                    </span>
                                    <span className='min-w-0'>
                                        <span className='flex items-center gap-2 font-poppins text-lg leading-tight font-semibold text-white tabular-nums'>
                                            {item.value}
                                            {item.icon === 'google' ? (
                                                <span className='flex gap-px' aria-hidden='true'>
                                                    {[0, 1, 2, 3, 4].map((star) => (
                                                        <Star key={star} className='size-3 fill-star text-star' />
                                                    ))}
                                                </span>
                                            ) : null}
                                        </span>
                                        <span className='block text-xs leading-tight text-white/65'>{item.label}</span>
                                    </span>
                                </li>
                            );
                        })}
                    </ul>
                </div>

                {/*
                  Video card: full 16:9 (the video has text burned in, so it is never cropped), bleeding from the
                  column start to the viewport's right edge. The negative margin is the gap between the container's
                  content edge and the viewport: half the space outside the 1300px container plus its 20px padding.
                */}
                <div className='relative -mr-5 aspect-video overflow-hidden rounded-l-[16px] bg-navy shadow-[0_40px_80px_-30px_rgba(0,0,0,0.75)] ring-1 ring-white/20 lg:mr-[calc(-1*(max(0px,(100vw-1300px)/2)+1.25rem))]'>
                    <HeroVideo src={homeHero.videoSrc} poster={homeHero.poster.src} />
                </div>
            </Container>
        </section>
    );
}
