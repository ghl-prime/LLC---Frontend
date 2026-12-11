import Link from 'next/link';

import { ArrowUpRight, Compass, Eye, FileCheck2, type LucideIcon, Scale, ShieldCheck, University } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { EyebrowPill, Heading, LlcCrest } from '@/components/shared/typography';
import {
    aboutHelp as helpFallback,
    missionVision as missionVisionFallback,
    aboutOverview as overviewFallback,
    qualityAssurance as qualityFallback
} from '@/content/about-us';
import { getPageSection } from '@/lib/api';
import { cn } from '@/lib/utils';

/** One solid colour per help block (in overview order), with matching text and icon-tile colours. */
const BLOCKS: ReadonlyArray<{ icon: LucideIcon; box: string; tile: string; muted: string }> = [
    { icon: University, box: 'bg-navy text-white', tile: 'bg-white/15 text-white', muted: 'text-white/75' },
    { icon: Compass, box: 'bg-crimson text-white', tile: 'bg-white/15 text-white', muted: 'text-white/80' },
    { icon: FileCheck2, box: 'bg-coral text-white', tile: 'bg-white/20 text-white', muted: 'text-white/85' },
    {
        icon: Scale,
        box: 'border border-line bg-white text-navy',
        tile: 'bg-navy-soft text-navy',
        muted: 'text-ink-muted'
    }
];

/** Vision and quality panels, then the four ways LLC helps as solid colour blocks linking to Services. */
export async function AboutCommitmentsSection() {
    const [missionVision, quality, overview, help] = await Promise.all([
        getPageSection('about-us', 'missionVision', missionVisionFallback),
        getPageSection('about-us', 'qualityAssurance', qualityFallback),
        getPageSection('about-us', 'aboutOverview', overviewFallback),
        getPageSection('about-us', 'aboutHelp', helpFallback)
    ]);

    const panels = [
        {
            icon: Eye,
            title: missionVision.vision.title,
            text: missionVision.vision.text,
            box: 'bg-surface text-navy',
            tile: 'bg-navy text-white',
            muted: 'text-ink-muted'
        },
        {
            icon: ShieldCheck,
            title: quality.title,
            text: quality.text,
            box: 'bg-navy text-white',
            tile: 'bg-coral text-white',
            muted: 'text-white/80'
        }
    ];

    return (
        <section className='border-t border-line bg-surface-soft py-16 lg:py-24'>
            <Container size='wide'>
                <div className='grid gap-4 lg:grid-cols-2'>
                    {panels.map((panel) => (
                        <article key={panel.title} className={cn('rounded-[10px] p-7 sm:p-9', panel.box)}>
                            <span className={cn('flex size-12 items-center justify-center rounded-[8px]', panel.tile)}>
                                <panel.icon className='size-6' aria-hidden='true' />
                            </span>
                            <h2 className='mt-6 font-heading text-2xl font-semibold text-balance'>{panel.title}</h2>
                            <p
                                className={cn(
                                    'mt-3 max-w-[36rem] text-[15px] leading-relaxed text-pretty',
                                    panel.muted
                                )}>
                                {panel.text}
                            </p>
                        </article>
                    ))}
                </div>

                <div className='mt-16 mb-8 flex flex-wrap items-end justify-between gap-4 lg:mt-20'>
                    <div>
                        <EyebrowPill className='mb-4' icon={<LlcCrest />}>
                            {help.eyebrow}
                        </EyebrowPill>
                        <Heading as='h2' variant='h2'>
                            {help.title}
                        </Heading>
                    </div>
                    <Link
                        href={help.cta.href}
                        className='group inline-flex items-center gap-1.5 text-[15px] font-semibold text-navy underline decoration-navy/25 underline-offset-4 transition-colors duration-150 hover:decoration-coral'>
                        {help.cta.label}
                        <ArrowUpRight className='size-4' aria-hidden='true' />
                    </Link>
                </div>

                <ul className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
                    {overview.matrix.map((tile, index) => {
                        const block = BLOCKS[index % BLOCKS.length];
                        return (
                            <li key={tile.title}>
                                <Link
                                    href={help.cta.href}
                                    className={cn(
                                        'group flex h-full min-h-[260px] flex-col rounded-[10px] p-6 transition-transform duration-200 ease-[cubic-bezier(0.2,0,0,1)] hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2 focus-visible:outline-none motion-reduce:transition-none',
                                        block.box
                                    )}>
                                    <span
                                        className={cn(
                                            'flex size-11 items-center justify-center rounded-[8px]',
                                            block.tile
                                        )}>
                                        <block.icon className='size-5' aria-hidden='true' />
                                    </span>
                                    <h3 className='mt-6 font-heading text-lg leading-snug font-semibold'>
                                        {tile.title}
                                    </h3>
                                    <p className={cn('mt-2 text-sm leading-relaxed', block.muted)}>
                                        {tile.description}
                                    </p>
                                    <span className='mt-auto flex items-center gap-1.5 pt-6 text-sm font-semibold'>
                                        Learn more
                                        <ArrowUpRight
                                            className='size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                                            aria-hidden='true'
                                        />
                                    </span>
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </Container>
        </section>
    );
}
