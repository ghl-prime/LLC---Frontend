import Link from 'next/link';

import { ArrowRight, CalendarCheck, CalendarDays, Languages, type LucideIcon, Route, Trophy } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { CountUp } from '@/components/motion';
import { EyebrowPill, Heading, LlcCrest } from '@/components/shared/typography';
import { Button } from '@/components/ui/button';
import { homeAbout as homeAboutFallback, homeStats as homeStatsFallback } from '@/content/home';
import { getPageSection, getSiteConfig } from '@/lib/api';
import { cn } from '@/lib/utils';

import { AboutCollage } from './about-collage';
import { GrowBar, RiseIn } from './stats-bento-motion';

/** One glyph per reason, in content order (guidance, team, success, founding year). */
const REASON_ICONS: ReadonlyArray<LucideIcon> = [Route, Languages, Trophy, CalendarDays];

/**
 * About LLC as an asymmetric bento. Header: eyebrow (founding year badge) and title left, lead and two CTAs right.
 * Body: a staggered four-photo collage with a lightbox (5 cols) beside a navy outcomes bar with count-up figures and
 * growing bars, over four reason cards tagged with real facts (7 cols). Both columns end at the same height.
 */
export async function AboutSection() {
    const [homeAbout, homeStats, site] = await Promise.all([
        getPageSection('home', 'homeAbout', homeAboutFallback),
        getPageSection('home', 'homeStats', homeStatsFallback),
        getSiteConfig()
    ]);
    const reasons = [...homeAbout.cardsTop, ...homeAbout.cardsBottom];
    const secondaryCta = homeAbout.secondaryCta ?? homeAboutFallback.secondaryCta;
    const collage = homeAbout.collage ?? homeAboutFallback.collage;
    const founded = site.founded ?? 2017;
    const enrolled = homeStats.find((stat) => /enrol/i.test(stat.label))?.value;
    const languages = homeStats.find((stat) => /language/i.test(stat.label))?.value;
    /** Real facts per reason card, in the same order as `reasons`. */
    const tags = [
        'Free guidance',
        languages ? `${languages} languages` : undefined,
        enrolled ? `${enrolled} enrolled` : undefined,
        `Since ${founded}`
    ];

    return (
        <section id='about' aria-labelledby='about-title' className='bg-surface py-16 lg:py-24'>
            <Container size='wide'>
                <div className='section-head grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10'>
                    <RiseIn className='lg:col-span-7'>
                        <EyebrowPill icon={<LlcCrest />} badge={`Est. ${founded}`}>
                            {homeAbout.eyebrow}
                        </EyebrowPill>
                        <Heading
                            id='about-title'
                            as='h2'
                            variant='h2'
                            balance
                            className='mt-4 lg:text-[40px] lg:leading-[1.15]'>
                            {homeAbout.title}
                        </Heading>
                    </RiseIn>
                    <RiseIn delay={0.1} className='flex flex-col items-start gap-5 lg:col-span-5'>
                        <p className='max-w-[520px] text-[17px] leading-[1.7] text-pretty text-ink-muted'>
                            {homeAbout.lead.before}
                            <Link
                                href={homeAbout.lead.link.href}
                                className='font-semibold text-navy underline decoration-line underline-offset-4 transition-colors duration-150 hover:decoration-navy'>
                                {homeAbout.lead.link.label}
                            </Link>
                            {homeAbout.lead.after}
                        </p>
                        <div className='flex flex-wrap gap-3'>
                            <Button asChild variant='primary' size='cta'>
                                <Link href={homeAbout.cta.href}>
                                    {homeAbout.cta.label}
                                    <ArrowRight className='size-4' aria-hidden='true' />
                                </Link>
                            </Button>
                            <Button asChild variant='outlineNavy' size='cta'>
                                <Link href={secondaryCta.href}>
                                    <CalendarCheck className='size-4' aria-hidden='true' />
                                    {secondaryCta.label}
                                </Link>
                            </Button>
                        </div>
                    </RiseIn>
                </div>

                <div className='mt-10 grid gap-4 lg:mt-12 lg:grid-cols-12 lg:items-stretch lg:gap-6'>
                    <div className='flex flex-col lg:col-span-5 lg:min-h-[540px]'>
                        <AboutCollage photos={collage} />
                    </div>

                    <div className='flex flex-col gap-4 lg:col-span-7 lg:gap-5'>
                        <RiseIn delay={0.15}>
                            <dl className='grid gap-6 rounded-xl bg-navy p-6 text-white sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-white/15 sm:p-8'>
                                {homeAbout.progress.map((stat, index) => (
                                    <div
                                        key={stat.label}
                                        className='flex flex-col gap-3 sm:px-6 sm:first:pl-0 sm:last:pr-0'>
                                        <dd className='order-1 font-heading text-[40px] leading-none font-bold tabular-nums'>
                                            <CountUp value={`${stat.value}%`} delay={index * 150} />
                                        </dd>
                                        <dt className='order-2 min-h-10 text-[15px] leading-5 text-on-dark-muted'>
                                            {stat.label}
                                        </dt>
                                        <span className='order-3'>
                                            <GrowBar
                                                percent={stat.value}
                                                delay={0.3 + index * 0.15}
                                                barClassName='bg-coral'
                                                trackClassName='bg-white'
                                            />
                                        </span>
                                    </div>
                                ))}
                            </dl>
                        </RiseIn>

                        <div className='grid flex-1 gap-4 sm:grid-cols-2 lg:gap-5'>
                            {reasons.map((reason, index) => {
                                const Icon = REASON_ICONS[index % REASON_ICONS.length];
                                const tag = tags[index];
                                return (
                                    <RiseIn key={reason.title} delay={0.2 + index * 0.08} className='h-full'>
                                        <div
                                            className={cn(
                                                'group flex h-full flex-col justify-between gap-8 rounded-xl p-6 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-primary',
                                                index === 0 ? 'bg-navy-soft' : 'bg-surface-soft'
                                            )}>
                                            <div className='flex items-center justify-between gap-3'>
                                                <span className='flex size-11 items-center justify-center rounded-md bg-navy text-white transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:bg-white group-hover:text-primary'>
                                                    <Icon className='size-5' aria-hidden='true' />
                                                </span>
                                                {tag ? (
                                                    <span className='rounded-sm bg-surface px-2.5 py-1 text-[13px] font-semibold text-navy tabular-nums'>
                                                        {tag}
                                                    </span>
                                                ) : null}
                                            </div>
                                            <div>
                                                <h3 className='font-heading text-[20px] leading-7 font-bold text-navy transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-white'>
                                                    {reason.title}
                                                </h3>
                                                <p className='mt-1.5 text-[16px] leading-6 text-ink-muted transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-white'>
                                                    {reason.description}
                                                </p>
                                            </div>
                                        </div>
                                    </RiseIn>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}
