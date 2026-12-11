import Image from 'next/image';
import Link from 'next/link';

import { Star, UserPlus } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { EyebrowPill, Heading, LlcCrest } from '@/components/shared/typography';
import { Button } from '@/components/ui/button';
import {
    homeStats as homeStatsFallback,
    whyChooseJourney as journeyFallback,
    whyChooseSteps as stepsFallback,
    whyChooseBanner as whyChooseBannerFallback
} from '@/content/home';
import { headerCta } from '@/content/navigation';
import {
    applicationSubmission as applicationFallback,
    documentVerification as documentsFallback,
    mockInterviews as interviewsFallback
} from '@/content/services';
import { getCourseCards, getPageSection, getSiteConfig } from '@/lib/api';
import { coursePath } from '@/lib/courses';

import { WhyChooseTabs, type WhyStage, type WhySubject } from './why-choose-tabs';

/** Most common first. */
function byFrequency(values: ReadonlyArray<string>) {
    const counts = new Map<string, number>();
    for (const value of values) counts.set(value, (counts.get(value) ?? 0) + 1);
    return [...counts.entries()].toSorted((a, b) => b[1] - a[1]).map(([value]) => value);
}

/**
 * Why Choose LLC: editorial header with an adviser trust chip, then the stage runway (four tabs) over a spotlight
 * bento. Every figure is real: stage times and checklists from the CMS, the languages count and Google rating from
 * site data, and stage one's subject picker names live courses from the catalogue.
 */
export async function WhyChooseBanner() {
    const [banner, steps, journey, stats, site, courseCards, application, documents, interviews] = await Promise.all([
        getPageSection('home', 'whyChooseBanner', whyChooseBannerFallback),
        getPageSection('home', 'whyChooseSteps', stepsFallback),
        getPageSection('home', 'whyChooseJourney', journeyFallback),
        getPageSection('home', 'homeStats', homeStatsFallback),
        getSiteConfig(),
        getCourseCards(),
        getPageSection('services', 'applicationSubmission', applicationFallback),
        getPageSection('services', 'documentVerification', documentsFallback),
        getPageSection('services', 'mockInterviews', interviewsFallback)
    ]);

    // Stage detail taken from the Services page copy (what LLC already says it does), with a link to that part of it.
    const details: ReadonlyArray<Pick<WhyStage, 'highlights' | 'more'>> = [
        { highlights: [], more: { label: 'How personal guidance works', href: '/services#guidance' } },
        {
            highlights: application.items.slice(1).map((item) => ({ title: item })),
            more: { label: 'How we submit your application', href: '/services#application' }
        },
        {
            highlights: documents.items.map((item) => ({ title: item.title, text: item.description })),
            more: { label: 'About document verification', href: '/services#documents' }
        },
        {
            highlights: interviews.items.map((item) => ({ title: item.title, text: item.description })),
            more: { label: 'About interview preparation', href: '/services#interviews' }
        }
    ];

    const tabs = steps.tabs ?? stepsFallback.tabs;
    const photos = steps.photos ?? stepsFallback.photos;
    const stepItems = journey.stepItems ?? journeyFallback.stepItems;
    const times = journey.stepTimes.default ?? journeyFallback.stepTimes.default ?? [];
    const consultCta = journey.consultCta ?? journeyFallback.consultCta;

    const stages: WhyStage[] = steps.steps.map((title, index) => ({
        title,
        label: tabs[index]?.label ?? title,
        caption: tabs[index]?.caption ?? '',
        text: journey.stepDetails[index] ?? '',
        time: times[index] ?? '',
        items: stepItems[index] ?? [],
        photo: photos[index] ?? photos[0] ?? steps.image,
        ...details[index]
    }));

    // Stage one picker: the four subjects with the most courses, each with its most common-level course.
    const withLevel = courseCards.filter((course) => course.level);
    const subjects: WhySubject[] = byFrequency(withLevel.map((course) => course.category))
        .slice(0, 4)
        .map((category) => {
            const course = withLevel.find((item) => item.category === category);
            return {
                category,
                career: journey.careers[category] ?? `${category} graduate`,
                course: course
                    ? {
                          title: course.directoryTitle ?? course.title,
                          level: course.level ?? '',
                          href: coursePath(course)
                      }
                    : undefined
            };
        });

    const languages = stats.find((stat) => /language/i.test(stat.label))?.value;
    const google = site.googleReviews;

    return (
        <section id='why-choose' aria-labelledby='why-choose-title' className='bg-surface py-16 lg:py-24'>
            <Container size='wide'>
                <div className='section-head mb-8 flex flex-col justify-between gap-6 lg:mb-10 lg:flex-row lg:items-end'>
                    <div className='max-w-[680px]'>
                        <EyebrowPill icon={<LlcCrest />}>{journey.eyebrow ?? journeyFallback.eyebrow}</EyebrowPill>
                        <Heading
                            as='h2'
                            id='why-choose-title'
                            variant='h2'
                            balance
                            className='mt-4 lg:text-[40px] lg:leading-[1.15]'>
                            {banner.title}
                        </Heading>
                        <p className='mt-4 text-[17px] leading-[1.7] text-pretty text-ink-muted'>
                            {banner.textBefore}
                            <Link
                                href={banner.link.href}
                                className='font-semibold text-navy underline underline-offset-4 transition-colors duration-150 hover:text-crimson'>
                                {banner.link.label}
                            </Link>
                            {banner.textAfter.replace(/\s*[–—]\s*/g, ', ')}
                        </p>
                    </div>

                    <div className='flex shrink-0 flex-col items-start gap-3 lg:items-end'>
                        <Button asChild variant='primary' size='cta'>
                            <Link href={headerCta.href}>
                                <UserPlus className='size-4' aria-hidden='true' />
                                {headerCta.label}
                            </Link>
                        </Button>
                        <div className='flex w-fit items-center gap-3 rounded-lg border border-line bg-surface-soft py-2.5 pr-5 pl-2.5'>
                            <Image
                                src='/images/home/advisors.webp'
                                alt=''
                                width={44}
                                height={44}
                                className='size-11 rounded-md object-cover'
                            />
                            <div>
                                <p className='inline-flex items-center gap-1 text-[14px] font-bold text-navy tabular-nums'>
                                    {languages ? `${languages} languages · ` : null}
                                    {google.rating}
                                    <Star className='size-3.5 fill-star text-star' aria-hidden='true' />
                                    Google
                                </p>
                                <p className='text-[13px] text-ink-muted'>Free one-to-one admissions guidance</p>
                            </div>
                        </div>
                    </div>
                </div>

                <WhyChooseTabs stages={stages} subjects={subjects} cta={consultCta} coursesHref='/courses' />
            </Container>
        </section>
    );
}
