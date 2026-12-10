import Image from 'next/image';
import Link from 'next/link';

import { ArrowRight, Award, CalendarDays, GraduationCap, type LucideIcon, SquareCheckBig, Users } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { CountUp } from '@/components/motion';
import { Eyebrow, Heading, Text } from '@/components/shared/typography';
import { Button } from '@/components/ui/button';
import { homeAbout as homeAboutFallback } from '@/content/home';
import { getPageSection } from '@/lib/api';

/** One glyph per reason, in content order (guidance, team, success, founding year). */
const REASON_ICONS: ReadonlyArray<LucideIcon> = [SquareCheckBig, Users, Award, CalendarDays];

/**
 * Why students choose LLC. Left: the team photo with an "Established in 2017" badge, and a bordered strip of the
 * three headline percentages. Right: eyebrow, title and lead, the four reasons as divided rows, and two CTAs.
 */
export async function AboutSection() {
    const homeAbout = await getPageSection('home', 'homeAbout', homeAboutFallback);
    const reasons = [...homeAbout.cardsTop, ...homeAbout.cardsBottom];
    const badge = homeAbout.badge ?? homeAboutFallback.badge;
    const secondaryCta = homeAbout.secondaryCta ?? homeAboutFallback.secondaryCta;

    return (
        <section id='about' className='bg-surface py-16 lg:py-24'>
            <Container size='wide' className='grid items-start gap-12 lg:grid-cols-2 lg:gap-16'>
                {/* Photo + stats */}
                <div className='flex min-w-0 flex-col gap-5'>
                    <div className='relative h-[380px] overflow-hidden rounded-[16px] bg-surface-strong sm:h-[460px] lg:h-[520px]'>
                        <Image
                            src={homeAbout.teamImage.src}
                            alt={homeAbout.teamImage.alt}
                            fill
                            sizes='(min-width: 1024px) 600px, 100vw'
                            className='object-cover object-top'
                        />
                        <div className='absolute bottom-5 left-5 flex items-center gap-3 rounded-[12px] bg-white px-4 py-3 shadow-[0_8px_24px_rgba(17,26,62,0.12)]'>
                            <span className='flex size-10 items-center justify-center rounded-[10px] bg-navy text-white'>
                                <GraduationCap className='size-5' aria-hidden='true' />
                            </span>
                            <span className='flex flex-col gap-0.5'>
                                <span className='text-[15px] font-semibold text-navy'>{badge.title}</span>
                                <span className='text-[13px] text-ink-muted'>{badge.subtitle}</span>
                            </span>
                        </div>
                    </div>

                    <dl className='grid grid-cols-1 divide-y divide-line rounded-[16px] border border-line bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0'>
                        {homeAbout.progress.map((stat) => (
                            <div key={stat.label} className='flex flex-col gap-2 px-6 py-5'>
                                <dd className='order-1 font-poppins text-[32px] leading-none font-semibold text-navy tabular-nums'>
                                    <CountUp value={`${stat.value}%`} />
                                </dd>
                                <dt className='order-2 text-sm leading-snug text-ink-muted'>{stat.label}</dt>
                            </div>
                        ))}
                    </dl>
                </div>

                {/* Copy, reasons, CTAs */}
                <div className='flex min-w-0 flex-col gap-8'>
                    <div className='flex flex-col gap-4'>
                        <Eyebrow className='w-fit rounded-[5px] bg-coral-soft px-3 py-1.5'>
                            <Link
                                href={homeAbout.eyebrowHref}
                                className='inline-flex items-center gap-2 hover:underline'>
                                <Users className='size-4' aria-hidden='true' />
                                {homeAbout.eyebrow}
                            </Link>
                        </Eyebrow>
                        <Heading as='h2' variant='h2' balance className='lg:text-[40px] lg:leading-[1.2]'>
                            {homeAbout.title}
                        </Heading>
                        <Text variant='lead' pretty className='text-[17px] leading-[1.7]'>
                            {homeAbout.lead.before}
                            <Link
                                href={homeAbout.lead.link.href}
                                className='font-semibold text-navy underline underline-offset-4 transition-colors duration-150 hover:text-coral'>
                                {homeAbout.lead.link.label}
                            </Link>
                            {homeAbout.lead.after}
                        </Text>
                    </div>

                    <ul className='flex flex-col divide-y divide-line'>
                        {reasons.map((reason, index) => {
                            const Icon = REASON_ICONS[index % REASON_ICONS.length];
                            return (
                                <li key={reason.title} className='flex items-start gap-[18px] py-5 first:pt-0'>
                                    <span className='flex size-12 shrink-0 items-center justify-center rounded-[12px] bg-surface-soft text-navy'>
                                        <Icon className='size-[22px]' strokeWidth={1.8} aria-hidden='true' />
                                    </span>
                                    <span className='flex flex-col gap-1'>
                                        <h3 className='font-poppins text-lg font-semibold text-navy'>{reason.title}</h3>
                                        <span className='text-[15px] leading-relaxed text-ink-muted'>
                                            {reason.description}
                                        </span>
                                    </span>
                                </li>
                            );
                        })}
                    </ul>

                    <div className='flex flex-wrap gap-3'>
                        <Button asChild size='lg' className='h-12 rounded-[8px] px-6'>
                            <Link href={homeAbout.cta.href}>
                                {homeAbout.cta.label}
                                <ArrowRight className='size-4' aria-hidden='true' />
                            </Link>
                        </Button>
                        <Button asChild variant='outline' size='lg' className='h-12 rounded-[8px] px-[22px]'>
                            <Link href={secondaryCta.href}>{secondaryCta.label}</Link>
                        </Button>
                    </div>
                </div>
            </Container>
        </section>
    );
}
