import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { lifeAtLlc as lifeAtLlcFallback } from '@/content/home';
import { getLifeAtLlcPhotos, getPageSection } from '@/lib/api';

import { LifeGallery } from './life-gallery';

export async function LifeAtLlcSection() {
    const copyFallback = { title: lifeAtLlcFallback.title, description: lifeAtLlcFallback.description };
    const [lifeAtLlc, photos] = await Promise.all([
        getPageSection('home', 'lifeAtLlc', copyFallback),
        getLifeAtLlcPhotos()
    ]);
    return (
        <section className='bg-surface-alt py-16 lg:py-24'>
            <Container>
                <Reveal className='flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-8'>
                    <div>
                        <h2 className='font-poppins text-3xl leading-tight font-semibold text-ink lg:text-[40px]'>
                            {lifeAtLlc.title}
                        </h2>
                        <p className='mt-2 text-base text-ink-muted lg:text-lg'>{lifeAtLlc.description}</p>
                    </div>
                    <p className='shrink-0 text-sm text-ink-muted'>
                        {photos.length} photos from our students and campus visits
                    </p>
                </Reveal>
                <Reveal delay={stagger(1)} className='mt-10'>
                    <LifeGallery photos={photos} />
                </Reveal>
            </Container>
        </section>
    );
}
