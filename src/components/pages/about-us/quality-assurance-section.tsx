import { Container } from '@/components/layout/container';
import { Reveal } from '@/components/motion';
import { Eyebrow, Heading, Text } from '@/components/shared/typography';
import { aboutStats, qualityAssurance } from '@/content/about-us';

import { AboutVideo } from './about-video';
import { StatsRow } from './stats-row';

export function QualityAssuranceSection() {
    return (
        <section className='bg-surface py-16 lg:py-20'>
            <Container className='grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-[46px]'>
                <Reveal animation='fadeInLeft' className='lg:pt-2.5 lg:pl-2.5'>
                    <Eyebrow>{qualityAssurance.eyebrow}</Eyebrow>
                    <Heading variant='h2' tone='ink' className='mt-4 max-w-[476px]'>
                        {qualityAssurance.title}
                    </Heading>
                    <div className='mt-6 max-w-[483px] border-b-2 border-ink-muted pt-3 pb-6'>
                        <Text>{qualityAssurance.text}</Text>
                    </div>
                    <StatsRow stats={aboutStats} animation='fadeInLeft' className='mt-9 lg:-ml-1.5' />
                </Reveal>
                <Reveal animation='fadeInRight'>
                    <AboutVideo video={qualityAssurance.video} className='lg:ml-auto lg:max-w-[522px]' />
                </Reveal>
            </Container>
        </section>
    );
}
