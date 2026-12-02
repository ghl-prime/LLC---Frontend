import Image from 'next/image';
import Link from 'next/link';

import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { Heading, Text } from '@/components/shared/typography';
import { Button } from '@/components/ui/button';
import { medicalHero as medicalHeroFallback } from '@/content/medical-foundation';
import { getPageSection } from '@/lib/api';

/** Live custom hero: full-bleed photo under a deep navy overlay, left-aligned copy (696px column) and a CTA. */
export async function HeroSection() {
    const medicalHero = await getPageSection('medical-foundation', 'medicalHero', medicalHeroFallback);
    return (
        <section className='relative overflow-hidden bg-navy-dark'>
            <Image
                src={medicalHero.image.src}
                alt={medicalHero.image.alt}
                fill
                priority
                sizes='100vw'
                className='object-cover'
            />
            <div className='absolute inset-0 bg-ink/40' aria-hidden='true' />
            <div className='absolute inset-0 bg-navy-dark/35' aria-hidden='true' />
            <Container className='relative pt-14 pb-[120px] md:py-[120px] lg:py-[150px]'>
                <div className='max-w-[696px]'>
                    <Reveal distance={24}>
                        <Text as='span' variant='body' tone='coral' className='block leading-none tracking-[0.5px]'>
                            {medicalHero.eyebrow}
                        </Text>
                    </Reveal>
                    <Reveal distance={24} delay={stagger(1)}>
                        <Heading as='h1' variant='hero' tone='white' className='mt-2.5'>
                            {medicalHero.title}
                        </Heading>
                    </Reveal>
                    <Reveal distance={24} delay={stagger(2)}>
                        <Text variant='lead' tone='white-muted' className='mt-[22px] lg:leading-[34px]'>
                            {medicalHero.text}
                        </Text>
                    </Reveal>
                    <Reveal distance={24} delay={stagger(3)} className='mt-[30px]'>
                        <Button asChild variant='primaryOnDark' size='cta'>
                            <Link href={medicalHero.cta.href}>{medicalHero.cta.label}</Link>
                        </Button>
                    </Reveal>
                </div>
            </Container>
        </section>
    );
}
