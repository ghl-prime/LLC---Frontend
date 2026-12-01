import Image from 'next/image';

import { Container } from '@/components/layout/container';
import { Heading, Text } from '@/components/shared/typography';
import { Button } from '@/components/ui/button';
import { ifyHero } from '@/content/international-foundation-year';

import { IntroEyebrow } from './section-intro';

/** Live banner: photo under a 60% navy overlay with a left-aligned eyebrow, title, lead and "Apply now" button. */
export function HeroSection() {
    return (
        <section className='relative overflow-hidden bg-navy-dark'>
            <Image
                src={ifyHero.image.src}
                alt={ifyHero.image.alt}
                fill
                priority
                sizes='100vw'
                className='object-cover'
            />
            <div className='absolute inset-0 bg-navy/60' aria-hidden='true' />
            <Container className='relative pt-14 pb-[100px] lg:pt-[150px] lg:pb-[150px]'>
                <div>
                    <IntroEyebrow className='mb-0'>{ifyHero.eyebrow}</IntroEyebrow>
                    <Heading as='h1' variant='hero' tone='white' balance className='mt-2.5 lg:leading-[80px]'>
                        {ifyHero.title}
                    </Heading>
                    <Text variant='lead' tone='white-muted' className='mt-4 max-w-[696px] lg:leading-[34px]'>
                        {ifyHero.text}
                    </Text>
                    <Button asChild size='cta' className='mt-[30px] px-[30px]'>
                        <a href={ifyHero.cta.href}>{ifyHero.cta.label}</a>
                    </Button>
                </div>
            </Container>
        </section>
    );
}
