import Link from 'next/link';

import { ArrowRight } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { Eyebrow, Heading, Text } from '@/components/shared/typography';
import { Button } from '@/components/ui/button';
import { careerOpportunity as careerOpportunityFallback } from '@/content/about-us';
import { getPageSection } from '@/lib/api';

import { AboutVideo } from './about-video';

export async function CareerOpportunitySection() {
    const careerOpportunity = await getPageSection('about-us', 'careerOpportunity', careerOpportunityFallback);
    return (
        <section className='bg-surface py-16 lg:pt-[110px] lg:pb-20'>
            <Container className='grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-[46px]'>
                <Reveal animation='fadeInLeft' className='p-2.5'>
                    <AboutVideo video={careerOpportunity.video} />
                </Reveal>
                <div className='flex flex-col items-start'>
                    <Reveal animation='fadeInRight'>
                        <Eyebrow>{careerOpportunity.eyebrow}</Eyebrow>
                    </Reveal>
                    <Reveal animation='fadeInRight' delay={stagger(1)}>
                        <Heading variant='h2' tone='ink' className='mt-2'>
                            {careerOpportunity.title}
                        </Heading>
                    </Reveal>
                    <Reveal animation='fadeInRight' delay={stagger(2)}>
                        <Text variant='lead' className='mt-8 max-w-[501px] lg:mt-[60px]'>
                            {careerOpportunity.textBefore}
                            <Link href={careerOpportunity.link.href} className='text-link hover:underline'>
                                {careerOpportunity.link.label}
                            </Link>
                            {careerOpportunity.textAfter}
                        </Text>
                    </Reveal>
                    <Reveal animation='fadeInRight' delay={stagger(3)} className='mt-8 lg:mt-[60px]'>
                        <Button asChild size='cta'>
                            <Link href={careerOpportunity.cta.href}>
                                {careerOpportunity.cta.label}
                                <ArrowRight className='size-4' aria-hidden='true' />
                            </Link>
                        </Button>
                    </Reveal>
                </div>
            </Container>
        </section>
    );
}
