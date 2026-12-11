import Link from 'next/link';

import { ArrowUpRight, MapPin, Target } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { EyebrowPill, Heading, LlcCrest, Text } from '@/components/shared/typography';
import { missionVision as missionVisionFallback, aboutWhoWeAre as whoFallback } from '@/content/about-us';
import { getPageSection } from '@/lib/api';
import { siteConfig } from '@/lib/site-config';

/** Who we are: the LLC story on the left, the navy mission card (with the office address) on the right. */
export async function WhoWeAreSection() {
    const [who, missionVision] = await Promise.all([
        getPageSection('about-us', 'aboutWhoWeAre', whoFallback),
        getPageSection('about-us', 'missionVision', missionVisionFallback)
    ]);

    return (
        <section className='border-y border-line bg-surface-soft py-16 lg:py-24'>
            <Container size='wide' className='grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16'>
                <div className='lg:col-span-7'>
                    <EyebrowPill className='mb-4' icon={<LlcCrest />}>
                        {who.eyebrow}
                    </EyebrowPill>
                    <Heading as='h2' variant='h2' balance className='max-w-[34rem]'>
                        {who.title}
                    </Heading>
                    {who.paragraphs.map((paragraph) => (
                        <Text key={paragraph} variant='lead' pretty className='mt-5 max-w-[38rem]'>
                            {paragraph}
                        </Text>
                    ))}
                </div>

                <article className='rounded-[10px] bg-navy p-7 text-white sm:p-8 lg:col-span-5'>
                    <span className='flex size-12 items-center justify-center rounded-[8px] bg-coral'>
                        <Target className='size-6' aria-hidden='true' />
                    </span>
                    <h3 className='mt-6 font-heading text-2xl font-semibold'>{who.missionLabel}</h3>
                    <p className='mt-3 text-[15px] leading-relaxed text-pretty text-white/80'>
                        {missionVision.mission.text}
                    </p>
                    <div className='mt-7 flex flex-col gap-4 border-t border-white/15 pt-5 sm:flex-row sm:items-center sm:justify-between'>
                        <p className='flex items-start gap-2 text-sm text-white/70'>
                            <MapPin className='mt-0.5 size-4 shrink-0 text-coral' aria-hidden='true' />
                            {siteConfig.address}
                        </p>
                        <Link
                            href={who.missionCta.href}
                            className='group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-white underline decoration-white/30 underline-offset-4 transition-colors duration-150 hover:decoration-coral'>
                            {who.missionCta.label}
                            <ArrowUpRight
                                className='size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                                aria-hidden='true'
                            />
                        </Link>
                    </div>
                </article>
            </Container>
        </section>
    );
}
