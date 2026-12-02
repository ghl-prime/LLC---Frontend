import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { Eyebrow, Heading, Text } from '@/components/shared/typography';
import { aboutStats as aboutStatsFallback, qualityAssurance as qualityAssuranceFallback } from '@/content/about-us';
import { getPageSection } from '@/lib/api';

import { AboutVideo } from './about-video';
import { StatsRow } from './stats-row';

export async function QualityAssuranceSection() {
    const aboutStats = await getPageSection('about-us', 'aboutStats', aboutStatsFallback);
    const qualityAssurance = await getPageSection('about-us', 'qualityAssurance', qualityAssuranceFallback);
    return (
        <section className='bg-surface py-16 lg:py-20'>
            <Container className='grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-[46px]'>
                <div className='lg:pt-2.5 lg:pl-2.5'>
                    <Reveal>
                        <Eyebrow>{qualityAssurance.eyebrow}</Eyebrow>
                    </Reveal>
                    <Reveal delay={stagger(1)}>
                        <Heading variant='h2' tone='ink' className='mt-4 max-w-[476px]'>
                            {qualityAssurance.title}
                        </Heading>
                    </Reveal>
                    <Reveal delay={stagger(2)} className='mt-6 max-w-[483px] border-b-2 border-ink-muted pt-3 pb-6'>
                        <Text>{qualityAssurance.text}</Text>
                    </Reveal>
                    <StatsRow stats={aboutStats} className='mt-9 lg:-ml-1.5' />
                </div>
                <Reveal animation='fadeInRight' delay={stagger(1)}>
                    <AboutVideo video={qualityAssurance.video} className='lg:ml-auto lg:max-w-[522px]' />
                </Reveal>
            </Container>
        </section>
    );
}
