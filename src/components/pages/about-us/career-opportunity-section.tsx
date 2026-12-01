import Link from 'next/link';

import { ArrowRight } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { Reveal } from '@/components/motion';
import { Eyebrow, Heading, Text } from '@/components/shared/typography';
import { Button } from '@/components/ui/button';
import { careerOpportunity } from '@/content/about-us';

import { AboutVideo } from './about-video';

export function CareerOpportunitySection() {
    return (
        <section className='bg-surface py-16 lg:pt-[110px] lg:pb-20'>
            <Container className='grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-[46px]'>
                <Reveal animation='fadeInLeft' className='p-2.5'>
                    <AboutVideo video={careerOpportunity.video} />
                </Reveal>
                <Reveal animation='fadeInRight' className='flex flex-col items-start'>
                    <Eyebrow>{careerOpportunity.eyebrow}</Eyebrow>
                    <Heading variant='h2' tone='ink' className='mt-2'>
                        {careerOpportunity.title}
                    </Heading>
                    <Text variant='lead' className='mt-8 max-w-[501px] lg:mt-[60px]'>
                        {careerOpportunity.textBefore}
                        <Link href={careerOpportunity.link.href} className='text-link hover:underline'>
                            {careerOpportunity.link.label}
                        </Link>
                        {careerOpportunity.textAfter}
                    </Text>
                    <Button asChild size='cta' className='mt-8 lg:mt-[60px]'>
                        <Link href={careerOpportunity.cta.href}>
                            {careerOpportunity.cta.label}
                            <ArrowRight className='size-4' aria-hidden='true' />
                        </Link>
                    </Button>
                </Reveal>
            </Container>
        </section>
    );
}
