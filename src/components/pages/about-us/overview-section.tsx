import Image from 'next/image';
import Link from 'next/link';

import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { IconImage } from '@/components/shared/icon-image';
import { Eyebrow, Heading, Text } from '@/components/shared/typography';
import { type MatrixTile, aboutOverview as aboutOverviewFallback } from '@/content/about-us';
import { getPageSection } from '@/lib/api';
import { siteConfig } from '@/lib/site-config';
import { cn } from '@/lib/utils';

/** Overlays measured on live: navy 70%, black 83% × 0.7, #F2F2F2 89%. */
const TILE_OVERLAY: Record<MatrixTile['tone'], string | null> = {
    light: null,
    navy: 'bg-navy/70',
    dark: 'bg-ink/60',
    frosted: 'bg-surface-soft/90'
};

function MatrixCard({ tile }: { tile: MatrixTile }) {
    const onDark = tile.tone === 'navy' || tile.tone === 'dark';
    const overlay = TILE_OVERLAY[tile.tone];
    return (
        <div className={cn('relative overflow-hidden p-6', tile.tone === 'light' && 'bg-surface-soft')}>
            {tile.backdrop ? (
                <Image
                    src={tile.backdrop}
                    alt=''
                    aria-hidden='true'
                    fill
                    sizes='(min-width: 640px) 256px, 100vw'
                    className='object-cover'
                />
            ) : null}
            {overlay ? <div className={cn('absolute inset-0', overlay)} aria-hidden='true' /> : null}
            <div className='relative'>
                <Image
                    src={tile.icon.src}
                    alt=''
                    aria-hidden='true'
                    width={tile.icon.width}
                    height={tile.icon.height}
                    unoptimized
                    className='block'
                />
                <Heading
                    as='h3'
                    variant='h3'
                    tone={onDark ? 'white' : 'navy'}
                    className={cn('mt-[22px]', tile.poppinsTitle && 'font-poppins')}>
                    {tile.title}
                </Heading>
                <Text tone={onDark ? 'white' : 'navy'} className='mt-[15px]'>
                    {tile.description}
                </Text>
            </div>
        </div>
    );
}

export async function OverviewSection() {
    const aboutOverview = await getPageSection('about-us', 'aboutOverview', aboutOverviewFallback);
    const { paragraphs } = aboutOverview;
    return (
        <section className='bg-surface py-16 lg:py-20'>
            <Container className='grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,512px)_minmax(0,525px)] lg:justify-between lg:gap-8 lg:pr-[30px]'>
                {/* 2×2 feature matrix */}
                <div className='grid grid-cols-1 overflow-hidden rounded-lg sm:grid-cols-2'>
                    {aboutOverview.matrix.map((tile, index) => (
                        <Reveal key={tile.title} animation='fadeIn' delay={stagger(index)} className='grid'>
                            <MatrixCard tile={tile} />
                        </Reveal>
                    ))}
                </div>

                {/* Overview copy */}
                <div className='lg:pt-2.5'>
                    <Reveal>
                        <Eyebrow>{aboutOverview.eyebrow}</Eyebrow>
                    </Reveal>
                    <Reveal delay={stagger(1)}>
                        <Heading variant='h2' className='mt-1'>
                            {aboutOverview.title}
                        </Heading>
                    </Reveal>
                    <Reveal delay={stagger(2)} className='mt-[33px] border-t border-footer-text pt-8'>
                        <Text>
                            {paragraphs.firstBefore}
                            <Link href={paragraphs.firstHighlight.href} className='text-link hover:underline'>
                                {paragraphs.firstHighlight.label}
                            </Link>
                            {paragraphs.firstAfter}
                            <br />
                            {paragraphs.second}
                        </Text>
                    </Reveal>
                    <Reveal
                        delay={stagger(3)}
                        className='mt-10 flex flex-col items-start gap-4 sm:mt-[52px] sm:flex-row sm:gap-6'>
                        <IconImage src={aboutOverview.supportIcon} size={94} className='size-16 sm:size-[94px]' />
                        <div className='flex min-w-0 flex-col pt-px'>
                            <span className='type-lead-md leading-[23.4px] font-medium text-ink-muted'>
                                {aboutOverview.supportLabel}
                            </span>
                            <a
                                href={`mailto:${siteConfig.email}`}
                                className='type-lead-lg font-semibold break-words text-navy transition-colors duration-150 hover:text-coral'>
                                {siteConfig.email}
                            </a>
                        </div>
                    </Reveal>
                </div>
            </Container>
        </section>
    );
}
