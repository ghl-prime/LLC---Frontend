import Image from 'next/image';
import Link from 'next/link';

import { ArrowRight, CalendarCheck, Check, X } from 'lucide-react';

import { BrandLogo } from '@/components/layout/brand-logo';
import { Container } from '@/components/layout/container';
import { GoogleG } from '@/components/shared/google-g';
import { RefImage } from '@/components/shared/ref-image';
import { RevealList, revealItem } from '@/components/shared/reveal-list';
import { EyebrowPill, Heading } from '@/components/shared/typography';
import { Button } from '@/components/ui/button';
import { comparison as comparisonFallback, comparisonStage } from '@/content/home';
import { referenceImages } from '@/content/reference-images';
import { getPageSection, getSiteConfig } from '@/lib/api';
import { cn } from '@/lib/utils';

import { Stars } from './reviews-slider';

/** 90% white over the 80% veil: ink-muted stays above 5.4:1 while the library photo still shows through faintly. */
const card = 'flex h-full flex-col rounded-xl border border-line bg-surface/90 p-6 md:p-7';
/**
 * One colour per task pill so each reads as its own chore. White text on the solid token: navy 12.17, crimson 6.76,
 * success 5.3, link 5.2, warning 5.3, navy-dark 14.2, crimson-dark 8.5 (at 90% over the photo each stays above 4.5:1).
 */
const PILL_TINTS = [
    'bg-navy/90 hover:bg-navy',
    'bg-crimson/90 hover:bg-crimson',
    'bg-success/90 hover:bg-success',
    'bg-link/90 hover:bg-link',
    'bg-warning/90 hover:bg-warning',
    'bg-navy-dark/90 hover:bg-navy-dark',
    'bg-crimson-dark/90 hover:bg-crimson-dark'
];

const stage = 'relative h-[184px] overflow-hidden rounded-lg';

/** Hairline with a centred "Before" / "After" label between the stage and the list, as in the reference. */
function StageDivider({ label, strong = false }: { label: string; strong?: boolean }) {
    return (
        <div className='relative my-5 flex justify-center'>
            <span aria-hidden='true' className='absolute inset-x-0 top-1/2 h-px bg-line' />
            <span
                className={
                    strong
                        ? 'relative rounded-sm bg-navy px-3 py-1 text-[13px] font-semibold text-white'
                        : 'relative rounded-sm border border-line bg-surface px-3 py-1 text-[13px] font-semibold text-ink-muted'
                }>
                {label}
            </span>
        </div>
    );
}

/**
 * Mark before each list point: a white cross on crimson for doing it alone (6.76:1) and a white tick on success green
 * for LLC (5.4:1). Requested by the user for this comparison, where the mark carries the yes/no meaning.
 */
function PointMark({ kind }: { kind: 'alone' | 'llc' }) {
    const Glyph = kind === 'llc' ? Check : X;
    return (
        <span
            aria-hidden='true'
            className={cn(
                'mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full',
                kind === 'llc' ? 'bg-success text-white' : 'bg-crimson text-white'
            )}>
            <Glyph className='size-3' strokeWidth={3} />
        </span>
    );
}

/**
 * Before / after: two equal white cards on a veiled library photo. Each card opens with a visual "stage" (the tasks a
 * student juggles alone; our advisers with the LLC badge), then its title and a plain divided list.
 */
export async function ComparisonSection() {
    const [copy, site] = await Promise.all([getPageSection('home', 'comparison', comparisonFallback), getSiteConfig()]);
    const google = site.googleReviews;

    return (
        <section aria-labelledby='comparison-title' className='relative isolate overflow-hidden py-16 lg:py-24'>
            <RefImage
                src={referenceImages.library.src}
                fallback={referenceImages.library.fallback}
                alt=''
                fill
                className='-z-20'
            />
            {/* Dark navy overlay: the library photo stays faintly visible; heading and intro are white (at least 14:1 on navy-dark). */}
            <div aria-hidden='true' className='absolute inset-0 -z-10 bg-navy-dark/90' />

            <Container size='wide'>
                <div className='mx-auto max-w-[680px] text-center'>
                    <EyebrowPill
                        icon={
                            <Image
                                src='/images/brand/llc-union-jack-crest.png'
                                alt=''
                                width={16}
                                height={24}
                                sizes='16px'
                                className='h-6 w-4 rounded-xs object-cover'
                            />
                        }>
                        {copy.eyebrow}
                    </EyebrowPill>
                    <Heading id='comparison-title' variant='h2' tone='white' className='mt-3' balance>
                        {copy.title}
                    </Heading>
                    <p className='mt-3 type-body text-on-dark-muted'>{copy.intro}</p>
                </div>

                <div className='mx-auto mt-10 grid max-w-[1100px] grid-cols-1 items-stretch gap-6 lg:grid-cols-2'>
                    <div className={card}>
                        <div className={`${stage} isolate flex flex-col items-center justify-center gap-3 p-4`}>
                            <Image
                                src='/images/courses/hero-campus.webp'
                                alt=''
                                fill
                                sizes='(min-width: 1024px) 500px, 100vw'
                                className='-z-20 object-cover'
                            />
                            {/* Light white veil: the campus avenue stays visible behind the glass chips. */}
                            <span aria-hidden='true' className='absolute inset-0 -z-10 bg-white/15' />
                            <p className='w-fit rounded-sm bg-navy px-2.5 py-1 text-[13px] font-semibold text-white'>
                                {comparisonStage.alone.label}
                            </p>
                            <ul className='flex flex-wrap justify-center gap-2' aria-label='Tasks you handle alone'>
                                {comparisonStage.alone.tasks.map((task, index) => (
                                    // Coloured glass chip (90% token colour + blur): white text stays above 4.5:1 on each.
                                    <li
                                        key={task}
                                        className={cn(
                                            'rounded-sm border border-white/25 px-3 py-1.5 text-[13px] font-medium text-white backdrop-blur-md transition-colors duration-150',
                                            PILL_TINTS[index % PILL_TINTS.length]
                                        )}>
                                        {task}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <StageDivider label='Before' />
                        <h3 className='type-h4 text-ink'>{copy.alone.title}</h3>
                        <RevealList className='mt-3 divide-y divide-line'>
                            {copy.alone.points.map((point, index) => (
                                <li
                                    key={point}
                                    style={{ animationDelay: `${index * 90}ms` }}
                                    className={cn(revealItem, 'flex items-start gap-3 py-3 type-body text-ink-muted')}>
                                    <PointMark kind='alone' />
                                    {point}
                                </li>
                            ))}
                        </RevealList>
                    </div>

                    <div className={card}>
                        <div className={`${stage} flex items-center justify-center p-4`}>
                            <Image
                                src='/images/home/services-bg.webp'
                                alt='A UK university building across a lawn'
                                fill
                                sizes='(min-width: 1024px) 500px, 100vw'
                                className='object-cover'
                            />
                            <div className='relative flex items-center gap-4 rounded-lg bg-surface px-5 py-4 shadow-card'>
                                <BrandLogo className='h-12 w-auto' sizes='80px' />
                                <span className='border-l border-line pl-4'>
                                    <span className='block text-[17px] font-semibold text-navy'>
                                        {comparisonStage.llc.label}
                                    </span>
                                    <span className='mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[13px] text-ink-muted'>
                                        <GoogleG className='size-4' />
                                        <span className='font-semibold text-ink tabular-nums'>{google.rating}</span>
                                        <Stars size='sm' rating={Number(google.rating)} />
                                        <span>{google.count}</span>
                                    </span>
                                </span>
                            </div>
                        </div>
                        <StageDivider label='After' strong />
                        <h3 className='type-h4 text-navy'>{copy.llc.title}</h3>
                        <RevealList className='mt-3 divide-y divide-line'>
                            {copy.llc.points.map((point, index) => (
                                <li
                                    key={point}
                                    style={{ animationDelay: `${index * 90}ms` }}
                                    className={cn(revealItem, 'flex items-start gap-3 py-3 type-body text-ink')}>
                                    <PointMark kind='llc' />
                                    {point}
                                </li>
                            ))}
                        </RevealList>
                    </div>
                </div>

                <div className='mt-10 flex flex-wrap justify-center gap-3'>
                    <Button asChild size='cta' variant='primary'>
                        <Link href={copy.cta.href}>
                            <CalendarCheck className='size-4' aria-hidden='true' />
                            {copy.cta.label}
                        </Link>
                    </Button>
                    <Button asChild size='cta' variant='outlineNavy'>
                        <Link href={copy.secondaryCta.href}>
                            {copy.secondaryCta.label}
                            <ArrowRight className='size-4' aria-hidden='true' />
                        </Link>
                    </Button>
                </div>
            </Container>
        </section>
    );
}
