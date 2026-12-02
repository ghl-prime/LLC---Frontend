import Image from 'next/image';
import Link from 'next/link';

import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { Heading, Text } from '@/components/shared/typography';
import { Button } from '@/components/ui/button';
import { ifyHero as ifyHeroFallback } from '@/content/international-foundation-year';
import { getPageSection } from '@/lib/api';

import { IntroEyebrow } from './section-intro';

/** Live banner: photo under a 60% navy overlay with a left-aligned eyebrow, title, lead and "Apply now" button. */
export async function HeroSection() {
    const ifyHero = await getPageSection('international-foundation-year', 'ifyHero', ifyHeroFallback);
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
                    <Reveal distance={24}>
                        <IntroEyebrow className='mb-0'>{ifyHero.eyebrow}</IntroEyebrow>
                    </Reveal>
                    <Reveal distance={24} delay={stagger(1)}>
                        <Heading as='h1' variant='hero' tone='white' balance className='mt-2.5 lg:leading-[80px]'>
                            {ifyHero.title}
                        </Heading>
                    </Reveal>
                    <Reveal distance={24} delay={stagger(2)}>
                        <Text variant='lead' tone='white-muted' className='mt-4 max-w-[696px] lg:leading-[34px]'>
                            {ifyHero.text}
                        </Text>
                    </Reveal>
                    <Reveal distance={24} delay={stagger(3)} className='mt-[30px]'>
                        <Button asChild size='cta' className='px-[30px]'>
                            <Link href={ifyHero.cta.href}>{ifyHero.cta.label}</Link>
                        </Button>
                    </Reveal>
                </div>
            </Container>
        </section>
    );
}
