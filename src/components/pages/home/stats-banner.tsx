import Image from 'next/image';
import Link from 'next/link';

import { ArrowRight, Building2, CalendarDays, Languages, type LucideIcon } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { SOCIAL_LABELS, SOCIAL_ORDER, SocialIcon } from '@/components/layout/social-icon';
import { CountUp } from '@/components/motion';
import { GoogleG } from '@/components/shared/google-g';
import { Heading } from '@/components/shared/typography';
import { Button } from '@/components/ui/button';
import { aboutNetwork } from '@/content/about-us';
import {
    homeStatsBackdrop as homeStatsBackdropFallback,
    homeStats as homeStatsFallback,
    homeStatsIntro as homeStatsIntroFallback
} from '@/content/home';
import { languages } from '@/content/languages';
import { getCourseCards, getPageSection, getReviews, getSiteConfig } from '@/lib/api';
import { cn } from '@/lib/utils';

import { GrowBar, RiseIn } from './stats-bento-motion';

/** Frosted glass tile on the navy photo (glass requested by the user for this section). */
const glass = 'rounded-2xl border border-white/20 bg-white/10 backdrop-blur-xl';
const pad = (n: number) => String(n).padStart(2, '0');

/** Short names for the partner footer line ("University of Sunderland in London" -> "Sunderland"). */
function shortName(name: string) {
    return name
        .replace(/^University of\s+/i, '')
        .replace(/\s+(in London|University)$/i, '')
        .replace(/^London College of Contemporary Arts$/, 'LCCA');
}

function initials(name: string) {
    const parts = name.trim().split(/\s+/);
    return ((parts[0]?.[0] ?? '') + (parts.length > 1 ? (parts.at(-1)?.[0] ?? '') : '')).toUpperCase();
}

/** Small stat tile: icon, index, counting figure, label, caption, and a real-data footer line. */
function StatTile({
    icon: Icon,
    index,
    total,
    value,
    label,
    caption,
    footer,
    delay
}: {
    icon: LucideIcon;
    index: number;
    total: number;
    value: string;
    label: string;
    caption: string;
    footer: React.ReactNode;
    delay: number;
}) {
    return (
        <RiseIn delay={delay} className='h-full'>
            <div
                className={cn(
                    glass,
                    'flex h-full flex-col justify-between p-6 transition-colors duration-300 hover:bg-white/15'
                )}>
                <div className='flex items-center justify-between'>
                    <span
                        className={cn(
                            'flex size-10 items-center justify-center rounded-lg text-white',
                            'border border-white/20 bg-navy/70 backdrop-blur-md'
                        )}>
                        <Icon className='size-5' aria-hidden='true' />
                    </span>
                    <span className='text-[13px] font-semibold text-on-dark-muted tabular-nums'>
                        {pad(index)} / {pad(total)}
                    </span>
                </div>
                <div className='my-5'>
                    <p className='font-heading text-[40px] leading-none font-bold text-white tabular-nums'>
                        <CountUp value={value} delay={delay * 1000} />
                    </p>
                    <p className='mt-2 font-heading text-[17px] leading-6 font-semibold text-white'>{label}</p>
                    <p className='mt-0.5 text-[13px] text-on-dark-muted'>{caption}</p>
                </div>
                <div className='border-t border-white/15 pt-3 text-[13px] font-medium text-on-dark-muted'>{footer}</div>
            </div>
        </RiseIn>
    );
}

/**
 * LLC in Numbers: frosted-glass bento on a navy-veiled campus photo. Left anchor card (story, Google rating, booking,
 * socials); right, a white hero tile (enrolments, real reviewer avatars, course catalogue by level) over three glass
 * tiles. Every figure is real: the four headline stats, Google rating, founding year, live course levels, the
 * languages list and the partner institutions named on the About page.
 */
export async function StatsBanner() {
    const [homeStats, backdrop, intro, site, reviews, courses] = await Promise.all([
        getPageSection('home', 'homeStats', homeStatsFallback),
        getPageSection('home', 'homeStatsBackdrop', homeStatsBackdropFallback),
        getPageSection('home', 'homeStatsIntro', homeStatsIntroFallback),
        getSiteConfig(),
        getReviews(),
        getCourseCards()
    ]);
    const google = site.googleReviews;
    const [enrolled, ...rest] = homeStats;
    const total = homeStats.length;

    // Course catalogue by study level (live data): the two largest levels, as a share of all courses.
    const levelCounts = new Map<string, number>();
    for (const course of courses)
        if (course.level) levelCounts.set(course.level, (levelCounts.get(course.level) ?? 0) + 1);
    const counted = [...levelCounts.values()].reduce((sum, n) => sum + n, 0);
    const levels = [...levelCounts.entries()]
        .toSorted((a, b) => b[1] - a[1])
        .slice(0, 2)
        .map(([name, count]) => ({ name, percent: Math.round((count / counted) * 100) }));

    const reviewers = reviews.slice(0, 3);
    const moreReviewers = Math.max(reviews.length - reviewers.length, 0);
    const partners = aboutNetwork.institutions.map((item) => shortName(item.name));
    const flags = languages.slice(0, 5);

    const tileIcons: ReadonlyArray<LucideIcon> = [Languages, Building2, CalendarDays];
    const tileFooters = [
        <span key='languages' className='flex items-center gap-2'>
            <span className='flex -space-x-1.5'>
                {flags.map((language) => (
                    <Image
                        key={language.name}
                        src={language.flagSrc}
                        alt=''
                        width={20}
                        height={20}
                        className='size-5 rounded-full ring-2 ring-navy'
                    />
                ))}
            </span>
            <span className='tabular-nums'>+{languages.length - flags.length} more</span>
            <span className='sr-only'>Languages include {flags.map((language) => language.name).join(', ')}</span>
        </span>,
        <span key='partners'>{partners.join(' · ')}</span>,
        <span key='since' className='tabular-nums'>
            Advising students since {site.founded}
        </span>
    ];

    return (
        <section aria-labelledby='stats-title' className='relative isolate overflow-hidden py-16 text-white lg:py-24'>
            <Image src={backdrop.src} alt='' aria-hidden='true' fill sizes='100vw' className='-z-20 object-cover' />
            {/* Solid navy veil (80%): white text stays above 7:1 over the lightest photo pixel. */}
            <div aria-hidden='true' className='absolute inset-0 -z-10 bg-navy/80' />

            <Container size='wide' className='grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12'>
                {/* Left anchor card */}
                <RiseIn className='lg:col-span-4'>
                    <div className={cn(glass, 'section-head flex h-full flex-col justify-between p-6 md:p-8')}>
                        <div>
                            <p className='inline-flex w-fit items-center gap-2 rounded-full bg-white px-3 py-1 text-[13px] font-semibold text-navy'>
                                <Image
                                    src='/images/brand/llc-union-jack-crest.png'
                                    alt=''
                                    width={16}
                                    height={24}
                                    sizes='16px'
                                    className='h-6 w-4 rounded-xs object-cover'
                                />
                                {intro.eyebrow}
                            </p>
                            <Heading id='stats-title' variant='h2' tone='white' balance className='mt-5'>
                                {intro.title}
                            </Heading>
                            <p className='mt-4 text-[16px] leading-7 text-on-dark-muted'>{intro.text}</p>
                        </div>

                        <div className='mt-8 flex flex-col gap-4 border-t border-white/15 pt-6'>
                            <a
                                href={google.url}
                                target='_blank'
                                rel='noopener noreferrer'
                                className='flex items-center justify-between gap-3 text-[15px] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'>
                                <span className='inline-flex items-center gap-2 font-medium text-on-dark-muted'>
                                    <span className='flex size-6 items-center justify-center rounded-full bg-white'>
                                        <GoogleG className='size-4' />
                                    </span>
                                    Google rating
                                </span>
                                <span className='font-semibold text-white tabular-nums'>
                                    {google.rating} ★ · {google.count}
                                </span>
                            </a>
                            <Button asChild size='cta' variant='primary' className='w-full'>
                                <Link href={intro.cta.href}>
                                    {intro.cta.label}
                                    <ArrowRight className='size-4' aria-hidden='true' />
                                </Link>
                            </Button>
                            <div className='flex items-center justify-between gap-3 pt-1'>
                                <span className='text-[13px] font-semibold text-on-dark-muted'>Follow LLC</span>
                                <ul className='flex items-center gap-2'>
                                    {SOCIAL_ORDER.map((platform) => (
                                        <li key={platform}>
                                            <a
                                                href={site.socials[platform]}
                                                target='_blank'
                                                rel='noopener noreferrer'
                                                aria-label={SOCIAL_LABELS[platform]}
                                                className='flex size-10 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white transition-colors duration-150 hover:bg-crimson focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'>
                                                <SocialIcon platform={platform} className='size-4' />
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </RiseIn>

                {/* Right bento */}
                <div className='flex flex-col gap-5 lg:col-span-8'>
                    {enrolled ? (
                        <RiseIn delay={0.1}>
                            <div className='grid grid-cols-1 items-center gap-6 rounded-2xl border border-white bg-surface p-7 text-navy sm:grid-cols-12'>
                                <div className='sm:col-span-6'>
                                    <p className='text-[12px] font-semibold tracking-wide text-crimson uppercase tabular-nums'>
                                        01 / {pad(total)} · Admissions milestone
                                    </p>
                                    <p className='mt-2 font-heading text-[56px] leading-none font-bold tracking-tight text-navy tabular-nums md:text-[64px]'>
                                        <CountUp value={enrolled.value} delay={200} duration={2200} />
                                    </p>
                                    <p className='mt-2 font-heading text-[19px] font-semibold text-navy'>
                                        {enrolled.label}
                                    </p>
                                    <p className='text-[14px] text-ink-muted'>{enrolled.caption}</p>
                                </div>

                                <div className='space-y-4 sm:col-span-6 sm:border-l sm:border-navy/10 sm:pl-6'>
                                    <div className='flex items-center justify-between gap-2'>
                                        <span className='flex -space-x-2'>
                                            {reviewers.map((review) =>
                                                review.avatar ? (
                                                    <Image
                                                        key={review.name}
                                                        src={review.avatar}
                                                        alt=''
                                                        width={32}
                                                        height={32}
                                                        className='size-8 rounded-full object-cover ring-2 ring-white'
                                                    />
                                                ) : (
                                                    <span
                                                        key={review.name}
                                                        className='flex size-8 items-center justify-center rounded-full bg-navy text-[11px] font-bold text-white ring-2 ring-white'>
                                                        {initials(review.name)}
                                                    </span>
                                                )
                                            )}
                                            {moreReviewers > 0 ? (
                                                <span className='flex size-8 items-center justify-center rounded-full bg-success text-[11px] font-bold text-white tabular-nums ring-2 ring-white'>
                                                    +{moreReviewers}
                                                </span>
                                            ) : null}
                                        </span>
                                        <span className='inline-flex items-center gap-1.5 rounded-full bg-success-soft px-2.5 py-1 text-[12px] font-bold text-success tabular-nums'>
                                            <GoogleG className='size-3.5' />
                                            {google.rating} on Google
                                        </span>
                                    </div>

                                    {levels.length ? (
                                        <div className='space-y-2.5'>
                                            <p className='text-[12px] font-medium text-ink-muted'>
                                                Our course catalogue by level
                                            </p>
                                            {levels.map((level, i) => (
                                                <div key={level.name}>
                                                    <div
                                                        className={cn(
                                                            'mb-1 flex justify-between text-[13px] font-semibold tabular-nums',
                                                            i === 0 ? 'text-navy' : 'text-ink-muted'
                                                        )}>
                                                        <span>{level.name}</span>
                                                        <CountUp
                                                            value={`${level.percent}%`}
                                                            delay={400 + i * 200}
                                                            duration={1400}
                                                        />
                                                    </div>
                                                    <GrowBar
                                                        percent={level.percent}
                                                        delay={0.4 + i * 0.2}
                                                        barClassName={i === 0 ? 'bg-navy' : 'bg-crimson'}
                                                    />
                                                </div>
                                            ))}
                                        </div>
                                    ) : null}
                                </div>
                            </div>
                        </RiseIn>
                    ) : null}

                    <div className='grid flex-1 grid-cols-1 gap-5 sm:grid-cols-3'>
                        {rest.map((stat, i) => (
                            <StatTile
                                key={stat.label}
                                icon={tileIcons[i % tileIcons.length]}
                                index={i + 2}
                                total={total}
                                value={stat.value}
                                label={stat.label}
                                caption={stat.caption}
                                footer={tileFooters[i]}
                                delay={0.2 + i * 0.12}
                            />
                        ))}
                    </div>
                </div>
            </Container>
        </section>
    );
}
