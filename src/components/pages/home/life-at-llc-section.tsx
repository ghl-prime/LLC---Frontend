import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { Heading } from '@/components/shared/typography';
import { lifeAtLlc } from '@/content/home';

import { LifeCarousel } from './life-carousel';

export function LifeAtLlcSection() {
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
                    <LifeCarousel photos={lifeAtLlc.photos} />
                </Reveal>
            </Container>
        </section>
    );
}
