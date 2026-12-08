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

import { homeHeroContent as contentFallback, homeHero as homeHeroFallback } from '@/content/home';
import { getPageSection } from '@/lib/api';

import { HeroVideo } from './hero-video';
import { HeroVideoFrame } from './hero-video-frame';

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

/**
 * Full-width split hero on solid navy (not boxed to the site container). Left: page H1, lead, two calls to action and
 * a compact translucent KPI panel. Right: the intro video filling the full hero height (16:9 at minimum). Stacks
 * (copy first, video below) under `lg`.
 */
export async function HeroSection() {
    const [homeHero, content] = await Promise.all([
        getPageSection('home', 'homeHero', homeHeroFallback),
        getPageSection('home', 'homeHeroContent', contentFallback)
    ]);
    return (
        <section
            aria-labelledby='home-hero-title'
            className='@container grid grid-cols-1 bg-navy lg:grid-cols-[600px_minmax(0,1fr)] 2xl:grid-cols-[770px_minmax(0,1fr)]'>
            <div className='flex min-w-0 flex-col justify-center px-5 py-14 sm:px-10 lg:py-12 lg:pr-10 lg:pl-14 xl:pl-20 2xl:pl-28'>
                <h1
                    id='home-hero-title'
                    className='max-w-[580px] font-heading text-[36px] leading-[1.12] font-semibold tracking-[-0.02em] text-balance text-white sm:text-[44px] xl:text-[52px]'>
                    {content.title}
                </h1>
                <p className='mt-5 max-w-[520px] text-base leading-relaxed text-white/80 lg:text-lg'>{content.lead}</p>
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

                <ul className='mt-10 grid max-w-[580px] grid-cols-2 gap-3 sm:grid-cols-3'>
                    {content.highlights.map((item) => {
                        const Icon = ICONS[item.icon] ?? BadgeCheck;
                        return (
                            <li
                                key={item.label}
                                className='flex items-center gap-3 rounded-[5px] border border-white/15 bg-white/[0.07] px-3.5 py-3 backdrop-blur-md transition-colors duration-200 hover:border-white/35 hover:bg-white/[0.18]'>
                                <span
                                    className={`flex size-8 shrink-0 items-center justify-center rounded-[5px] ${TONES[item.tone] ?? TONES.navy}`}>
                                    <Icon className='size-4' aria-hidden='true' />
                                </span>
                                <span className='min-w-0'>
                                    <span className='block font-poppins text-lg leading-tight font-semibold text-white tabular-nums'>
                                        {item.value}
                                    </span>
                                    <span className='block text-xs leading-tight text-white/65'>{item.label}</span>
                                </span>
                            </li>
                        );
                    })}
                </ul>
            </div>

            <HeroVideoFrame>
                <HeroVideo src={homeHero.videoSrc} poster={homeHero.poster.src} />
            </HeroVideoFrame>
        </section>
    );
}
