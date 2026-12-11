import Image from 'next/image';

import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { EyebrowPill, Heading, LlcCrest } from '@/components/shared/typography';
import { ifyApplicationHero as ifyApplicationHeroFallback } from '@/content/international-foundation-year-application';
import { getPageSection } from '@/lib/api';

/** Live banner (460px): photo under a navy overlay, centred eyebrow, 54px title and 26px subtitle. */
export async function ApplicationHero() {
    const ifyApplicationHero = await getPageSection(
        'international-foundation-year-application',
        'ifyApplicationHero',
        ifyApplicationHeroFallback
    );
    return (
        <section className='relative flex min-h-[320px] items-center overflow-hidden bg-navy-dark lg:h-[460px]'>
            <Image
                src='/images/stock/adviser-session.webp'
                alt={ifyApplicationHero.image.alt}
                fill
                priority
                sizes='100vw'
                className='object-cover'
            />
            <div className='absolute inset-0 bg-navy/60' aria-hidden='true' />
            <Container className='relative py-14 text-center'>
                <Reveal distance={24}>
                    <EyebrowPill className='mx-auto' icon={<LlcCrest />}>
                        {ifyApplicationHero.eyebrow}
                    </EyebrowPill>
                </Reveal>
                <Reveal distance={24} delay={stagger(1)}>
                    <Heading as='h1' variant='hero-sm' tone='white' balance className='mt-5'>
                        {ifyApplicationHero.title}
                    </Heading>
                </Reveal>
                <Reveal distance={24} delay={stagger(2)}>
                    <p className='mt-4 type-subtitle text-white'>{ifyApplicationHero.subtitle}</p>
                </Reveal>
            </Container>
        </section>
    );
}
