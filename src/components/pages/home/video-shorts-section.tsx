import Image from 'next/image';

import { PlaySquare } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { BrandGlyph } from '@/components/layout/social-icon';
import { Reveal, stagger } from '@/components/motion';
import { Eyebrow, Heading, Text } from '@/components/shared/typography';
import { Button } from '@/components/ui/button';
import {
    moreVideoShorts,
    videoShorts as videoShortsFallback,
    videoShortsWall as videoShortsWallFallback
} from '@/content/home';
import { getPageSection, getSiteConfig, getVideoShorts } from '@/lib/api';

import { ShortsWall } from './shorts-wall';

/** Navy band: copy and channel buttons on the left, a drifting wall of Shorts on the right. */
export async function VideoShortsSection() {
    const copyFallback = {
        title: videoShortsFallback.title,
        description: videoShortsFallback.description,
        cta: videoShortsFallback.cta
    };
    const [videoShorts, wall, items, site] = await Promise.all([
        getPageSection('home', 'videoShorts', copyFallback),
        getPageSection('home', 'videoShortsWall', videoShortsWallFallback),
        getVideoShorts(),
        getSiteConfig()
    ]);
    const seen = new Set(items.map((item) => item.youtubeId));
    const shorts = [...items, ...moreVideoShorts.filter((item) => !seen.has(item.youtubeId))];

    return (
        <section className='relative isolate overflow-hidden bg-navy-dark py-16 text-white lg:py-20'>
            <div
                aria-hidden='true'
                className='absolute -top-40 -left-40 -z-10 size-[520px] rounded-full bg-coral/20 blur-[120px]'
            />
            <Container className='grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16'>
                <div className='section-head'>
                    <Reveal>
                        <Eyebrow className='inline-flex w-fit items-center gap-2 rounded-[5px] bg-white px-3 py-1.5 text-navy'>
                            <Image
                                src='/images/brand/llc-union-jack-crest.png'
                                alt=''
                                width={16}
                                height={24}
                                sizes='16px'
                                className='h-6 w-4 rounded-xs object-cover'
                            />
                            {wall.eyebrow}
                        </Eyebrow>
                    </Reveal>
                    <Reveal delay={stagger(1)}>
                        <Heading variant='h2' tone='white' className='mt-4'>
                            {videoShorts.title}
                        </Heading>
                    </Reveal>
                    <Reveal delay={stagger(2)}>
                        <Text variant='lead' className='mt-5 max-w-[440px] text-white/75'>
                            {videoShorts.description} {wall.note}
                        </Text>
                    </Reveal>
                    <Reveal delay={stagger(3)} className='mt-8 flex flex-wrap gap-3'>
                        <Button asChild size='cta' variant='primary'>
                            <a href={site.socials.youtube} target='_blank' rel='noopener noreferrer'>
                                <BrandGlyph glyph='youtube' className='size-4' />
                                {wall.channelCta.label}
                            </a>
                        </Button>
                        <Button asChild size='cta' variant='outlineOnDark'>
                            <a href={site.youtubeShorts} target='_blank' rel='noopener noreferrer'>
                                <PlaySquare className='size-4' aria-hidden='true' />
                                {wall.shortsCta.label}
                            </a>
                        </Button>
                    </Reveal>
                    <Reveal delay={stagger(4)}>
                        <p className='mt-8 flex items-center gap-3 text-sm text-white/60'>
                            <span className='font-poppins text-3xl font-semibold text-white tabular-nums'>
                                {shorts.length}
                            </span>
                            Shorts on this wall. Hover to pause, click to watch.
                        </p>
                    </Reveal>
                </div>

                <Reveal delay={stagger(2)}>
                    <ShortsWall
                        shorts={shorts.map(({ youtubeId, caption, poster }) => ({ youtubeId, caption, poster }))}
                    />
                </Reveal>
            </Container>
        </section>
    );
}
