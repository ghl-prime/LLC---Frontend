import { ArrowRight } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { Heading } from '@/components/shared/typography';
import { Button } from '@/components/ui/button';
import { videoShorts as videoShortsFallback } from '@/content/home';
import { getPageSection, getSiteConfig, getVideoShorts } from '@/lib/api';

/** Four embedded YouTube Shorts (279×496 at desktop), as on the live site. */
export async function VideoShortsSection() {
    const copyFallback = {
        title: videoShortsFallback.title,
        description: videoShortsFallback.description,
        cta: videoShortsFallback.cta
    };
    const [videoShorts, items, site] = await Promise.all([
        getPageSection('home', 'videoShorts', copyFallback),
        getVideoShorts(),
        getSiteConfig()
    ]);
    return (
        <section className='bg-surface py-16 lg:pt-[90px] lg:pb-20'>
            <Container>
                <div className='text-center'>
                    <Reveal>
                        <Heading variant='h2-alt' tone='ink'>
                            {videoShorts.title}
                        </Heading>
                    </Reveal>
                    <Reveal as='p' delay={stagger(1)} className='mt-4 type-body-alt text-ink-muted'>
                        {videoShorts.description}
                    </Reveal>
                </div>
                <ul className='mt-11 grid grid-cols-1 gap-[15px] sm:grid-cols-2 lg:grid-cols-4'>
                    {items.map((short, index) => (
                        <Reveal
                            key={short.youtubeId}
                            as='li'
                            delay={stagger(index, 4)}
                            className='mx-auto aspect-[9/16] w-full max-w-[279px] bg-black'>
                            <iframe
                                className='size-full'
                                src={`https://www.youtube-nocookie.com/embed/${short.youtubeId}?controls=0&rel=0&playsinline=0&modestbranding=1`}
                                title={`${short.title} — ${short.caption}`}
                                loading='lazy'
                                allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
                                allowFullScreen
                            />
                        </Reveal>
                    ))}
                </ul>
                <Reveal className='mt-8 text-center'>
                    <Button asChild size='cta'>
                        <a href={site.youtubeShorts} target='_blank' rel='noopener noreferrer'>
                            {videoShorts.cta.label}
                            <ArrowRight className='size-4' aria-hidden='true' />
                        </a>
                    </Button>
                </Reveal>
            </Container>
        </section>
    );
}
