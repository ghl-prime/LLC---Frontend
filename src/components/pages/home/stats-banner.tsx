import Image from 'next/image';
import Link from 'next/link';

import { ArrowRight, Building2, CalendarClock, GraduationCap, Languages, type LucideIcon } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { CountUp, Reveal, stagger } from '@/components/motion';
import { Eyebrow, Heading } from '@/components/shared/typography';
import {
    homeStatsBackdrop as homeStatsBackdropFallback,
    homeStats as homeStatsFallback,
    homeStatsIntro as homeStatsIntroFallback
} from '@/content/home';
import { getPageSection } from '@/lib/api';

const STAT_ICONS: ReadonlyArray<LucideIcon> = [GraduationCap, Languages, Building2, CalendarClock];

/**
 * LLC in numbers: navy band, intro + CTA on the left, the four headline figures on a hairline 2 × 2 board on the right
 * (index, icon, counting coral figure, label, caption), the campus photo fading in behind the board.
 */
export async function StatsBanner() {
    const [homeStats, backdrop, intro] = await Promise.all([
        getPageSection('home', 'homeStats', homeStatsFallback),
        getPageSection('home', 'homeStatsBackdrop', homeStatsBackdropFallback),
        getPageSection('home', 'homeStatsIntro', homeStatsIntroFallback)
    ]);
    const total = String(homeStats.length).padStart(2, '0');

    return (
        <section className='relative isolate overflow-hidden bg-navy-dark py-16 text-white lg:py-24'>
            <Image
                src={backdrop.src}
                alt=''
                aria-hidden='true'
                fill
                sizes='100vw'
                className='-z-20 object-cover object-[center_20%] opacity-35'
            />
            <div
                aria-hidden='true'
                className='absolute inset-0 -z-10 bg-[linear-gradient(90deg,var(--color-navy-dark)_0%,var(--color-navy-dark)_38%,rgb(24_39_90/0.82)_100%)] max-lg:bg-navy-dark/90'
            />

            <Container
                size='wide'
                className='grid items-center gap-12 lg:grid-cols-[minmax(0,400px)_minmax(0,1fr)] lg:gap-16 xl:gap-24'>
                <div className='flex flex-col items-start gap-5'>
                    <Eyebrow className='inline-flex w-fit items-center gap-2 rounded-[5px] bg-white px-3 py-1.5 text-navy'>
                        <GraduationCap className='size-4 text-coral' aria-hidden='true' />
                        {intro.eyebrow}
                    </Eyebrow>
                    <Heading as='h2' variant='h2' balance className='text-white lg:text-[40px] lg:leading-[1.2]'>
                        {intro.title}
                    </Heading>
                    <p className='text-[17px] leading-[1.7] text-pretty text-white/75'>{intro.text}</p>
                    <Link
                        href={intro.cta.href}
                        className='group mt-2 inline-flex min-h-12 items-center gap-2 rounded-[10px] bg-coral px-6 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-crimson focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy focus-visible:outline-none'>
                        {intro.cta.label}
                        <ArrowRight
                            className='size-[18px] transition-transform duration-200 group-hover:translate-x-1'
                            aria-hidden='true'
                        />
                    </Link>
                </div>

                <dl className='grid grid-cols-2'>
                    {homeStats.map((stat, index) => {
                        const Icon = STAT_ICONS[index % STAT_ICONS.length];
                        const delay = stagger(index, 2);
                        return (
                            <Reveal
                                key={stat.label}
                                delay={delay}
                                className='group flex flex-col gap-3 border-white/15 px-4 py-7 odd:border-r odd:pl-0 even:pr-0 nth-[n+3]:border-t sm:gap-4 sm:px-8 sm:py-10 lg:odd:pr-10 lg:even:pl-10'>
                                <div className='flex items-center justify-between'>
                                    <span className='flex size-11 items-center justify-center rounded-[10px] bg-white/[0.08] text-coral transition-colors duration-300 group-hover:bg-coral group-hover:text-white'>
                                        <Icon className='size-5' aria-hidden='true' />
                                    </span>
                                    <span className='font-poppins text-xs font-medium text-white/45 tabular-nums sm:text-sm'>
                                        {String(index + 1).padStart(2, '0')} / {total}
                                    </span>
                                </div>
                                <dd className='font-poppins text-[36px] leading-none font-semibold tracking-tight text-coral tabular-nums sm:text-[52px] lg:text-[64px]'>
                                    <CountUp value={stat.value} delay={delay * 1000} />
                                </dd>
                                <div className='flex flex-col gap-1'>
                                    <dt className='font-poppins text-base font-semibold text-white sm:text-lg'>
                                        {stat.label}
                                    </dt>
                                    <dd className='text-sm text-white/60 sm:text-[15px]'>{stat.caption}</dd>
                                </div>
                                <span
                                    aria-hidden='true'
                                    className='h-0.5 w-10 bg-coral transition-[width] duration-500 ease-out group-hover:w-24'
                                />
                            </Reveal>
                        );
                    })}
                </dl>
            </Container>
        </section>
    );
}
