import { Clapperboard } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { BrandGlyph } from '@/components/layout/social-icon';
import { Reveal, stagger } from '@/components/motion';
import { Eyebrow, Heading, Text } from '@/components/shared/typography';
import { Button } from '@/components/ui/button';
import { videoShorts as videoShortsFallback } from '@/content/home';
import { getPageSection, getSiteConfig, getVideoShorts } from '@/lib/api';
import { cn } from '@/lib/utils';

import { ShortCard } from './short-card';

/** Alternate Shorts drop by 48px, like a strip of phones (sm and up). */
const OFFSETS = ['', 'sm:mt-12', '', 'sm:mt-12'];

/** Copy and channel link on the left, four phone-shaped Shorts on a staggered row on the right. */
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
        <section className='overflow-hidden bg-surface py-16 lg:py-24'>
            <Container className='grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.6fr)] lg:gap-14'>
                <div>
                    <Reveal>
                        <Eyebrow className='inline-flex w-fit items-center gap-2 rounded-[5px] bg-coral-soft px-3 py-1.5'>
                            <Clapperboard className='size-4' aria-hidden='true' />
                            LLC on YouTube
                        </Eyebrow>
                    </Reveal>
                    <Reveal delay={stagger(1)}>
                        <Heading variant='h2' tone='ink' className='mt-4'>
                            {videoShorts.title}
                        </Heading>
                    </Reveal>
                    <Reveal delay={stagger(2)}>
                        <Text variant='lead' className='mt-5 max-w-[380px]'>
                            {videoShorts.description}
                        </Text>
                    </Reveal>
                    <Reveal delay={stagger(3)} className='mt-8'>
                        <Button asChild size='cta'>
                            <a href={site.youtubeShorts} target='_blank' rel='noopener noreferrer'>
                                <BrandGlyph glyph='youtube' className='size-4' />
                                {videoShorts.cta.label}
                            </a>
                        </Button>
                    </Reveal>
                </div>

                <ul className='-mx-5 flex snap-x snap-mandatory [scrollbar-width:none] gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-4 sm:overflow-visible sm:px-0 lg:items-start [&::-webkit-scrollbar]:hidden'>
                    {items.map((short, index) => (
                        <Reveal
                            key={short.youtubeId}
                            as='li'
                            delay={stagger(index, 3)}
                            className={cn('w-[62%] shrink-0 snap-start sm:w-auto', OFFSETS[index % OFFSETS.length])}>
                            <ShortCard
                                youtubeId={short.youtubeId}
                                title={short.title}
                                caption={short.caption}
                                poster={short.poster}
                            />
                        </Reveal>
                    ))}
                </ul>
            </Container>
        </section>
    );
}
