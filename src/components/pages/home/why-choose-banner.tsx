import Link from 'next/link';

import { ArrowRight, Route } from 'lucide-react';

import { BrandLogo } from '@/components/layout/brand-logo';
import { Container } from '@/components/layout/container';
import { CountUp } from '@/components/motion';
import { Eyebrow, Heading } from '@/components/shared/typography';
import {
    homeStats as homeStatsFallback,
    whyChooseJourney as journeyFallback,
    whyChooseSteps as stepsFallback,
    whyChooseBanner as whyChooseBannerFallback
} from '@/content/home';
import { getCourseCards, getPageSection } from '@/lib/api';
import { coursePath } from '@/lib/courses';

import { type PlannerCourse, WhyChoosePlanner } from './why-choose-planner';

/** Most common first, so the default degree is the one with the most courses. */
function byFrequency(values: ReadonlyArray<string>) {
    const counts = new Map<string, number>();
    for (const value of values) counts.set(value, (counts.get(value) ?? 0) + 1);
    return [...counts.entries()].toSorted((a, b) => b[1] - a[1]).map(([value]) => value);
}

/**
 * Why Choose LLC: header and the interactive journey planner (pick a level and a career, then step through the four
 * support stations to the goal) beside the LLC logo, a 2 × 2 board of headline figures and a consultation CTA.
 */
export async function WhyChooseBanner() {
    const [banner, steps, journey, stats, courseCards] = await Promise.all([
        getPageSection('home', 'whyChooseBanner', whyChooseBannerFallback),
        getPageSection('home', 'whyChooseSteps', stepsFallback),
        getPageSection('home', 'whyChooseJourney', journeyFallback),
        getPageSection('home', 'homeStats', homeStatsFallback),
        getCourseCards()
    ]);

    const courses: PlannerCourse[] = courseCards
        .filter((course) => course.level)
        .map((course) => ({
            title: course.directoryTitle ?? course.title,
            href: coursePath(course),
            level: course.level ?? '',
            category: course.category
        }));
    const degrees = byFrequency(courses.map((course) => course.level));
    const careers = byFrequency(courses.map((course) => course.category)).map((category) => ({
        category,
        career: journey.careers[category] ?? `${category} graduate`
    }));
    const fallbackJourney = journeyFallback;
    const stepItems = journey.stepItems ?? fallbackJourney.stepItems;
    const goal = journey.goal ?? fallbackJourney.goal;
    const consultCta = journey.consultCta ?? fallbackJourney.consultCta;
    const plannerSteps = steps.steps.map((title, index) => ({
        title,
        text: journey.stepDetails[index] ?? '',
        items: stepItems[index] ?? []
    }));

    return (
        <div data-pin-track=''>
            <section id='why-choose' className='bg-[#F6F7FB] py-16 lg:py-24'>
                <Container
                    size='wide'
                    className='grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px] xl:grid-cols-[minmax(0,1fr)_360px]'>
                    <div className='flex min-w-0 flex-col gap-10'>
                        <div className='flex flex-col gap-4'>
                            <Eyebrow className='inline-flex w-fit items-center gap-2 rounded-[5px] bg-coral-soft px-3 py-1.5'>
                                <Route className='size-4' aria-hidden='true' />
                                {journey.eyebrow ?? fallbackJourney.eyebrow}
                            </Eyebrow>
                            <Heading as='h2' variant='h2' balance className='lg:text-[40px] lg:leading-[1.2]'>
                                {banner.title}
                            </Heading>
                            <p className='max-w-[680px] text-[17px] leading-[1.7] text-pretty text-ink-muted'>
                                {banner.textBefore}
                                <Link
                                    href={banner.link.href}
                                    className='font-semibold text-navy underline underline-offset-4 transition-colors duration-150 hover:text-coral'>
                                    {banner.link.label}
                                </Link>
                                {banner.textAfter}
                            </p>
                        </div>

                        <WhyChoosePlanner
                            steps={plannerSteps}
                            stepTimes={journey.stepTimes}
                            degrees={degrees}
                            careers={careers}
                            courses={courses}
                            goal={goal}
                            labels={{
                                degree: journey.degreeLabel,
                                career: journey.careerLabel,
                                courseCta: journey.destinationCta.label,
                                fallbackHref: journey.destinationCta.fallbackHref
                            }}
                        />
                    </div>

                    <aside className='flex min-w-0 flex-col gap-4'>
                        <div className='flex min-h-[200px] flex-1 items-center justify-center rounded-[16px] border border-line bg-white p-8'>
                            <BrandLogo className='h-auto max-h-full w-auto max-w-[260px]' sizes='260px' />
                        </div>
                        <dl className='grid grid-cols-2 gap-4'>
                            {stats.map((stat) => (
                                <div
                                    key={stat.label}
                                    className='flex flex-col gap-1.5 rounded-[16px] border border-line bg-white px-5 py-6'>
                                    <dd className='order-1 font-poppins text-[32px] leading-[1.1] font-semibold text-coral tabular-nums'>
                                        <CountUp value={stat.value} />
                                    </dd>
                                    <dt className='order-2 mt-1 text-[15px] leading-snug font-semibold text-navy'>
                                        {stat.label}
                                    </dt>
                                    <dd className='order-3 text-[13px] leading-snug text-ink-muted'>{stat.caption}</dd>
                                </div>
                            ))}
                        </dl>
                        <Link
                            href={consultCta.href}
                            className='group flex min-h-14 items-center justify-between gap-3 rounded-[12px] bg-navy px-5 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-navy-dark focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2 focus-visible:outline-none'>
                            {consultCta.label}
                            <ArrowRight
                                className='size-[18px] transition-transform duration-200 group-hover:translate-x-1'
                                aria-hidden='true'
                            />
                        </Link>
                    </aside>
                </Container>
            </section>
        </div>
    );
}
