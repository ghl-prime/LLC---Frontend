import { Container } from '@/components/layout/container';
import { Reveal } from '@/components/motion';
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
                    <p className='mt-2 type-body-alt text-ink-muted'>{lifeAtLlc.description}</p>
                </div>
                <div className='mt-11'>
                    <LifeCarousel photos={lifeAtLlc.photos} />
                </div>
            </Container>
        </section>
    );
}
