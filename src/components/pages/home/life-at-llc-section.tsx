import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { Heading } from '@/components/shared/typography';
import { lifeAtLlc as lifeAtLlcFallback } from '@/content/home';
import { getLifeAtLlcPhotos, getPageSection } from '@/lib/api';

import { LifeCarousel } from './life-carousel';

export async function LifeAtLlcSection() {
    const copyFallback = { title: lifeAtLlcFallback.title, description: lifeAtLlcFallback.description };
    const [lifeAtLlc, photos] = await Promise.all([
        getPageSection('home', 'lifeAtLlc', copyFallback),
        getLifeAtLlcPhotos()
    ]);
    return (
        <section className='bg-surface-alt py-16 lg:pt-[90px] lg:pb-[90px]'>
            <Container>
                <div className='text-center'>
                    <Reveal>
                        <Heading variant='h2-alt' tone='ink'>
                            {lifeAtLlc.title}
                        </Heading>
                    </Reveal>
                    <Reveal as='p' delay={stagger(1)} className='mt-2 type-body-alt text-ink-muted'>
                        {lifeAtLlc.description}
                    </Reveal>
                </div>
                <Reveal delay={stagger(2)} className='mt-11'>
                    <LifeCarousel photos={photos} />
                </Reveal>
            </Container>
        </section>
    );
}
