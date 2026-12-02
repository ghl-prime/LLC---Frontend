import Image from 'next/image';

import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { Eyebrow, Heading, Text } from '@/components/shared/typography';
import { aboutStats as aboutStatsFallback, missionVision as missionVisionFallback } from '@/content/about-us';
import { getPageSection } from '@/lib/api';

import { StatsRow } from './stats-row';

export async function MissionVisionSection() {
    const aboutStats = await getPageSection('about-us', 'aboutStats', aboutStatsFallback);
    const missionVision = await getPageSection('about-us', 'missionVision', missionVisionFallback);
    return (
        <section className='bg-surface py-16 lg:py-[90px]'>
            <Container>
                <div className='grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-[46px]'>
                    <div className='lg:pl-2.5'>
                        <Reveal>
                            <Eyebrow>{missionVision.eyebrow}</Eyebrow>
                        </Reveal>
                        <Reveal delay={stagger(1)}>
                            <Heading variant='h2' tone='ink' className='mt-4 max-w-[376px]'>
                                {missionVision.title}
                            </Heading>
                        </Reveal>
                    </div>
                    <StatsRow stats={aboutStats} className='lg:mt-2.5 lg:ml-0.5' />
                </div>

                <div className='mt-12 grid grid-cols-1 items-start gap-6 lg:mt-[55px] lg:grid-cols-2 lg:gap-[46px]'>
                    <Reveal
                        animation='fadeInLeft'
                        className='flex items-center justify-center rounded-lg bg-surface-soft p-2.5 lg:h-[445px]'>
                        <Image
                            src={missionVision.crest.src}
                            alt={missionVision.crest.alt}
                            width={406}
                            height={377}
                            sizes='406px'
                            className='h-auto w-full max-w-[406px]'
                        />
                    </Reveal>
                    {/* Live offsets this column 12px to the right of the content edge. */}
                    <div className='flex flex-col gap-[25px] lg:relative lg:left-3 lg:mt-0.5'>
                        {[missionVision.mission, missionVision.vision].map((block, index) => (
                            <Reveal
                                key={block.title}
                                animation='fadeInRight'
                                delay={stagger(index + 1)}
                                className='rounded-lg bg-surface-soft p-6'>
                                <Heading as='h3' variant='h3'>
                                    {block.title}
                                </Heading>
                                <div className='mt-6 border-t border-footer-text pt-3'>
                                    <Text>{block.text}</Text>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </Container>
        </section>
    );
}
