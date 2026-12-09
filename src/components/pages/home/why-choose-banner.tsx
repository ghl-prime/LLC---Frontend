import { BrandLogo } from '@/components/layout/brand-logo';
import { CountUp } from '@/components/motion';
import {
    homeStats as homeStatsFallback,
    whyChooseJourney as journeyFallback,
    whyChooseSteps as stepsFallback,
    whyChooseBanner as whyChooseBannerFallback
} from '@/content/home';
import { getCourseCards, getPageSection } from '@/lib/api';
import { coursePath } from '@/lib/courses';

import { type JourneyCourse, JourneyPlanner } from './journey-planner';

/** Most common first, so the default degree is the one with the most courses. */
function byFrequency(values: ReadonlyArray<string>) {
    const counts = new Map<string, number>();
    for (const value of values) counts.set(value, (counts.get(value) ?? 0) + 1);
    return [...counts.entries()].toSorted((a, b) => b[1] - a[1]).map(([value]) => value);
}

/**
 * Why Choose LLC: a scroll-pinned journey planner (pick a degree and a career, then scroll to walk the
 * four support steps to that destination) beside the LLC logo and four KPI cards.
 */
export async function WhyChooseBanner() {
    const [banner, steps, journey, stats, courseCards] = await Promise.all([
        getPageSection('home', 'whyChooseBanner', whyChooseBannerFallback),
        getPageSection('home', 'whyChooseSteps', stepsFallback),
        getPageSection('home', 'whyChooseJourney', journeyFallback),
        getPageSection('home', 'homeStats', homeStatsFallback),
        getCourseCards()
    ]);

    const courses: JourneyCourse[] = courseCards
        .filter((course) => course.level)
        .map((course) => ({
            slug: course.slug,
            title: course.title,
            href: coursePath(course),
            level: course.level ?? '',
            category: course.category,
            duration: course.duration
        }));
    const degrees = byFrequency(courses.map((course) => course.level));
    const careers = byFrequency(courses.map((course) => course.category)).map((category) => ({
        category,
        career: journey.careers[category] ?? `${category} graduate`
    }));

    const aside = (
        <div className='flex flex-col items-center justify-center gap-8'>
            <BrandLogo className='h-auto w-full max-w-[320px]' sizes='320px' />
            <dl className='grid w-full grid-cols-2 gap-3'>
                {stats.map((stat) => (
                    <div
                        key={stat.label}
                        className='flex flex-col rounded-[5px] border border-line bg-surface-soft p-4 transition-colors duration-300 hover:border-coral/50'>
                        <dt className='order-2 mt-1 text-[13px] leading-snug font-medium text-navy'>{stat.label}</dt>
                        <dd className='order-1 font-poppins text-2xl font-semibold text-coral tabular-nums lg:text-[28px]'>
                            <CountUp value={stat.value} />
                        </dd>
                        <dd className='order-3 text-xs text-ink-muted'>{stat.caption}</dd>
                    </div>
                ))}
            </dl>
        </div>
    );

    return (
        <section className='relative bg-surface'>
            <JourneyPlanner
                title={banner.title}
                intro={{ before: banner.textBefore, link: banner.link, after: banner.textAfter }}
                steps={steps.steps}
                stepDetails={journey.stepDetails}
                stepTimes={journey.stepTimes}
                degrees={degrees}
                careers={careers}
                courses={courses}
                labels={{
                    degree: journey.degreeLabel,
                    career: journey.careerLabel,
                    success: journey.successTitle,
                    cta: journey.destinationCta.label,
                    fallbackHref: journey.destinationCta.fallbackHref
                }}>
                {aside}
            </JourneyPlanner>
        </section>
    );
}
