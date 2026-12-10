'use client';

import { type CSSProperties, type ReactNode, useCallback, useEffect, useRef, useState } from 'react';

import Image from 'next/image';
import Link from 'next/link';

import { useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { Check, Clock3 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import type { studentJourney } from '@/content/home';
import { cn } from '@/lib/utils';

type Journey = typeof studentJourney;
type Stop = Journey['stops'][number];

interface Point {
    x: number;
    y: number;
}

/** Path sample: length along the path → position. Used to park the traveller on the viewport line. */
interface Sample extends Point {
    len: number;
}

/** S-curves through every stop, starting from the top edge so the route enters from above. */
function routeThrough(points: ReadonlyArray<Point>) {
    if (points.length === 0) return '';
    const [first] = points;
    let d = `M ${first.x} 0 L ${first.x} ${first.y}`;
    for (let i = 1; i < points.length; i++) {
        const a = points[i - 1];
        const b = points[i];
        const half = (b.y - a.y) / 2;
        d += ` C ${a.x} ${a.y + half}, ${b.x} ${b.y - half}, ${b.x} ${b.y}`;
    }
    return d;
}

/** Wait before the typed / ticked visuals play (ms), so they start after the stop lights up. */
const delay = (ms: number): CSSProperties => ({ transitionDelay: `${ms}ms` });

// ------------------------------------------------------------------------------------------------- visuals

function FormVisual({ form, active }: { form: Journey['form']; active: boolean }) {
    const fields = [
        { label: 'Full name', value: form.name, wait: 250 },
        { label: 'Course I am interested in', value: form.course, wait: 1100 }
    ];
    return (
        <div
            aria-hidden='true'
            className='rounded-[8px] bg-white p-4 text-navy shadow-[0_18px_40px_-18px_rgba(0,0,0,0.6)]'>
            <div className='mb-3 flex items-center gap-1.5'>
                <span className='size-2 rounded-full bg-coral' />
                <span className='text-[13px] font-semibold'>Enquiry form</span>
            </div>
            {fields.map((field) => (
                <div key={field.label} className='mb-2.5'>
                    <span className='mb-1 block text-[11px] font-medium text-ink-muted'>{field.label}</span>
                    <span className='flex h-9 items-center rounded-[6px] border border-line bg-surface-soft px-3 text-[13px]'>
                        <span
                            className={cn(
                                'inline-block overflow-hidden whitespace-nowrap transition-[max-width] duration-[900ms] ease-[steps(18)] motion-reduce:transition-none',
                                active ? 'max-w-[18rem]' : 'max-w-0'
                            )}
                            style={delay(field.wait)}>
                            {field.value}
                        </span>
                        <span className='ml-px h-4 w-px animate-pulse bg-navy/60' />
                    </span>
                </div>
            ))}
            <span className='relative mt-1 grid h-9 overflow-hidden rounded-[6px] text-[13px] font-medium text-white'>
                <span
                    className={cn(
                        'col-start-1 row-start-1 flex items-center justify-center bg-coral transition-opacity duration-300',
                        active && 'opacity-0'
                    )}
                    style={delay(active ? 2200 : 0)}>
                    {form.button}
                </span>
                <span
                    className={cn(
                        'col-start-1 row-start-1 flex items-center justify-center gap-1.5 bg-success transition-opacity duration-300',
                        active ? 'opacity-100' : 'opacity-0'
                    )}
                    style={delay(active ? 2200 : 0)}>
                    <Check className='size-3.5' strokeWidth={3} />
                    {form.sent}
                </span>
            </span>
        </div>
    );
}

function PhotoVisual({ image, active }: { image: NonNullable<Stop['image']>; active: boolean }) {
    return (
        <div className='relative aspect-[4/3] overflow-hidden rounded-[8px]'>
            <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes='(min-width: 1024px) 440px, 90vw'
                className={cn(
                    'object-cover object-top transition-[filter,scale] duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
                    active ? 'scale-100 grayscale-0' : 'scale-[1.04] grayscale'
                )}
            />
            <span className='absolute inset-0 bg-gradient-to-t from-navy-dark/50 to-transparent' />
        </div>
    );
}

function MatchVisual({ matches, active }: { matches: ReadonlyArray<string>; active: boolean }) {
    return (
        <ul aria-hidden='true' className='flex flex-wrap gap-2'>
            {matches.map((match, index) => {
                const best = index === 0;
                return (
                    <li
                        key={match}
                        className={cn(
                            'flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-[opacity,translate,background-color,border-color,color] duration-500 motion-reduce:transition-none',
                            active ? 'translate-y-0 opacity-100' : 'translate-y-1 opacity-40',
                            best && active
                                ? 'border-coral bg-coral text-white'
                                : 'border-white/15 bg-white/[0.06] text-white/80'
                        )}
                        style={delay(best ? 1300 : index * 140)}>
                        {best ? <Check className='size-3.5' strokeWidth={3} /> : null}
                        {match}
                        {best ? <span className='font-normal text-white/80'>best fit</span> : null}
                    </li>
                );
            })}
        </ul>
    );
}

function ChecklistVisual({ items, active }: { items: ReadonlyArray<string>; active: boolean }) {
    return (
        <div aria-hidden='true' className='rounded-[8px] border border-white/10 bg-white/[0.04] p-4'>
            <span className='mb-3 block h-1 overflow-hidden rounded-full bg-white/10'>
                <span
                    className={cn(
                        'block h-full origin-left rounded-full bg-coral transition-transform duration-[1600ms] ease-out motion-reduce:transition-none',
                        active ? 'scale-x-100' : 'scale-x-0'
                    )}
                    style={delay(200)}
                />
            </span>
            <ul className='grid gap-2.5'>
                {items.map((item, index) => (
                    <li key={item} className='flex items-center gap-2.5 text-[13px] text-white/80'>
                        <span
                            className={cn(
                                'flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 motion-reduce:transition-none',
                                active ? 'border-success bg-success text-white' : 'border-white/25 text-transparent'
                            )}
                            style={delay(300 + index * 380)}>
                            <Check className='size-3' strokeWidth={3} />
                        </span>
                        {item}
                    </li>
                ))}
            </ul>
        </div>
    );
}

function OfferVisual({ offer, course, active }: { offer: Journey['offer']; course: string; active: boolean }) {
    return (
        <div
            aria-hidden='true'
            className='relative overflow-hidden rounded-[8px] bg-white p-5 text-navy shadow-[0_18px_40px_-18px_rgba(0,0,0,0.6)]'>
            <span className='block text-[13px] font-semibold'>{offer.university}</span>
            <span className='mt-3 block text-[12px] text-ink-muted'>{offer.line}</span>
            <span className='mt-0.5 block text-[14px] font-semibold'>{course}</span>
            <span className='mt-4 block h-1.5 w-11/12 rounded-full bg-surface-strong' />
            <span className='mt-2 block h-1.5 w-3/4 rounded-full bg-surface-strong' />
            <span className='mt-2 block h-1.5 w-1/2 rounded-full bg-surface-strong' />
            <span
                className={cn(
                    'absolute right-4 bottom-4 rounded-[6px] border-2 border-coral px-3 py-1.5 text-[13px] font-bold text-coral transition-[opacity,scale] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none',
                    active ? 'scale-100 -rotate-12 opacity-100' : 'scale-[1.8] -rotate-12 opacity-0'
                )}
                style={delay(active ? 700 : 0)}>
                {offer.status}
            </span>
        </div>
    );
}

// ------------------------------------------------------------------------------------------------- stop

interface StopRowProps {
    stop: Stop;
    index: number;
    total: number;
    active: boolean;
    journey: Journey;
    nodeRef: (node: HTMLSpanElement | null) => void;
}

function StopRow({ stop, index, total, active, journey, nodeRef }: StopRowProps) {
    const cardLeft = index % 2 === 0;
    const last = index === total - 1;

    let visual: ReactNode = null;
    if (stop.visual === 'form') visual = <FormVisual form={journey.form} active={active} />;
    else if (stop.visual === 'match') visual = <MatchVisual matches={journey.matches} active={active} />;
    else if (stop.visual === 'checklist') visual = <ChecklistVisual items={journey.checklist} active={active} />;
    else if (stop.visual === 'offer')
        visual = <OfferVisual offer={journey.offer} course={journey.form.course} active={active} />;
    else if (stop.image) visual = <PhotoVisual image={stop.image} active={active} />;

    return (
        <li
            className={cn(
                'relative grid grid-cols-[2.5rem_1fr] gap-x-4 lg:grid-cols-[1fr_9rem_1fr] lg:items-center lg:gap-x-0',
                last ? 'pb-0' : 'pb-16 lg:pb-24'
            )}>
            {/* Node on the route. Desktop nodes sway left / right so the route winds. */}
            <div className='row-span-2 flex justify-center pt-3 lg:col-start-2 lg:row-span-1 lg:row-start-1 lg:pt-0'>
                <span
                    ref={nodeRef}
                    className={cn(
                        'relative flex size-5 items-center justify-center rounded-full border-2 transition-[border-color,background-color,box-shadow] duration-500',
                        cardLeft ? 'lg:-translate-x-14' : 'lg:translate-x-14',
                        active
                            ? 'border-coral bg-white shadow-[0_0_0_6px_rgba(255,101,117,0.18),0_0_24px_4px_rgba(255,101,117,0.55)]'
                            : 'border-white/25 bg-navy-dark'
                    )}>
                    <span
                        className={cn(
                            'size-1.5 rounded-full bg-coral transition-opacity duration-500',
                            active ? 'opacity-100' : 'opacity-0'
                        )}
                    />
                </span>
            </div>

            {/* Step word: an outline that fills with ink as the traveller reaches it. */}
            <div
                className={cn(
                    'col-start-2 lg:row-start-1',
                    cardLeft ? 'lg:col-start-3 lg:pl-14' : 'lg:col-start-1 lg:pr-14 lg:text-right'
                )}>
                <span aria-hidden='true' className='relative inline-block leading-[0.9]'>
                    <span
                        className={cn(
                            'block font-heading text-[clamp(3rem,8vw,7rem)] font-bold tracking-[-0.04em] text-transparent transition-opacity duration-300 [-webkit-text-stroke:1px_rgba(255,255,255,0.2)]',
                            active && 'opacity-0 delay-1000'
                        )}>
                        {stop.word}
                    </span>
                    <span
                        className={cn(
                            'absolute inset-0 block bg-gradient-to-br from-white via-[#ffc9cf] to-coral bg-clip-text font-heading text-[clamp(3rem,8vw,7rem)] font-bold tracking-[-0.04em] text-transparent transition-[clip-path] duration-[1100ms] ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none',
                            active ? '[clip-path:inset(0_0_0_0)]' : '[clip-path:inset(0_100%_0_0)]'
                        )}>
                        {stop.word}
                    </span>
                </span>
                <p
                    className={cn(
                        'mt-3 flex items-center gap-3 text-[13px] font-medium text-white/55 tabular-nums',
                        !cardLeft && 'lg:justify-end'
                    )}>
                    <span>
                        Step {index + 1} of {total}
                    </span>
                    <span className='inline-flex items-center gap-1.5 rounded-full border border-white/15 px-2.5 py-0.5 text-white/75'>
                        <Clock3 className='size-3.5' aria-hidden='true' />
                        {stop.time}
                    </span>
                </p>
            </div>

            {/* Card */}
            <div
                className={cn(
                    'col-start-2 mt-6 lg:row-start-1 lg:mt-0',
                    cardLeft ? 'lg:col-start-1 lg:pr-2' : 'lg:col-start-3 lg:pl-2'
                )}>
                <article
                    className={cn(
                        'max-w-[30rem] rounded-[12px] border p-5 backdrop-blur-sm transition-[border-color,background-color,box-shadow] duration-700 sm:p-6',
                        cardLeft && 'lg:ml-auto',
                        active
                            ? 'border-white/20 bg-white/[0.07] shadow-[0_30px_60px_-30px_rgba(255,101,117,0.45)]'
                            : 'border-white/10 bg-white/[0.03]'
                    )}>
                    {visual ? <div className='mb-5'>{visual}</div> : null}
                    <h3 className='font-heading text-xl font-semibold text-white'>{stop.title}</h3>
                    <p className='mt-2 text-[15px] leading-relaxed text-pretty text-white/70'>{stop.body}</p>

                    {last ? (
                        <div className='mt-6 flex flex-wrap items-center gap-3'>
                            <Button asChild variant='primaryOnDark'>
                                <Link href={journey.cta.href}>{journey.cta.label}</Link>
                            </Button>
                            <Link
                                href={journey.secondaryCta.href}
                                className='rounded-[8px] px-3 py-2 text-[15px] font-medium text-white underline decoration-white/30 underline-offset-4 transition-colors duration-150 hover:decoration-coral focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none'>
                                {journey.secondaryCta.label}
                            </Link>
                        </div>
                    ) : null}
                </article>
            </div>
        </li>
    );
}

// ------------------------------------------------------------------------------------------------- route

/**
 * The scroll-drawn route. Stop nodes are measured and joined by S-curves; a coral line is drawn up to a
 * traveller that rides the 55% viewport line, and each stop lights up (word fills, visual plays) as it passes.
 * Reduced motion: the whole route is drawn and every stop shown in its final state.
 */
export function StudentJourneyRoute({ journey }: { journey: Journey }) {
    const wrapRef = useRef<HTMLDivElement | null>(null);
    const nodeRefs = useRef<Array<HTMLSpanElement | null>>([]);
    const progressRef = useRef<SVGPathElement | null>(null);
    const glowRef = useRef<SVGPathElement | null>(null);
    const travellerRef = useRef<SVGGElement | null>(null);
    const geometry = useRef<{ samples: Sample[]; total: number; nodes: Point[] }>({ samples: [], total: 0, nodes: [] });

    const reduceMotion = useReducedMotion();
    const [size, setSize] = useState({ w: 0, h: 0 });
    const [d, setD] = useState('');
    const [reached, setReached] = useState(-1);
    const stops = journey.stops;

    const { scrollYProgress } = useScroll({ target: wrapRef, offset: ['start 55%', 'end 55%'] });

    /** Parks the line end and traveller at `progress` (0–1 of the wrapper height). */
    const place = useCallback((progress: number) => {
        const { samples, total, nodes } = geometry.current;
        const wrap = wrapRef.current;
        if (!wrap || samples.length === 0) return;
        const targetY = Math.min(Math.max(progress, 0), 1) * wrap.offsetHeight;

        // Binary search the first sample at or below the target (path y only ever increases).
        let lo = 0;
        let hi = samples.length - 1;
        while (lo < hi) {
            const mid = (lo + hi) >> 1;
            if (samples[mid].y < targetY) lo = mid + 1;
            else hi = mid;
        }
        const at = samples[lo];
        const offset = String(total - at.len);
        progressRef.current?.style.setProperty('stroke-dashoffset', offset);
        glowRef.current?.style.setProperty('stroke-dashoffset', offset);
        travellerRef.current?.setAttribute('transform', `translate(${at.x} ${at.y})`);

        let next = -1;
        nodes.forEach((node, index) => {
            if (at.y >= node.y - 2) next = index;
        });
        setReached((current) => (current === next ? current : next));
    }, []);

    // Measure stop nodes → route path → length samples. Re-run on resize.
    useEffect(() => {
        const wrap = wrapRef.current;
        if (!wrap) return;
        const measure = () => {
            const box = wrap.getBoundingClientRect();
            const nodes = nodeRefs.current
                .filter((node): node is HTMLSpanElement => node !== null)
                .map((node) => {
                    const r = node.getBoundingClientRect();
                    return { x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2 };
                });
            setSize({ w: box.width, h: box.height });
            setD(routeThrough(nodes));
            geometry.current.nodes = nodes;
        };
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(wrap);
        return () => observer.disconnect();
    }, []);

    // Once the path is in the DOM, sample it and park the traveller where the page currently is.
    useEffect(() => {
        const path = progressRef.current;
        if (!path || !d) return;
        const total = path.getTotalLength();
        const samples: Sample[] = [];
        for (let len = 0; len <= total; len += 4) {
            const p = path.getPointAtLength(len);
            samples.push({ x: p.x, y: p.y, len });
        }
        const end = path.getPointAtLength(total);
        samples.push({ x: end.x, y: end.y, len: total });
        geometry.current.samples = samples;
        geometry.current.total = total;
        for (const el of [progressRef.current, glowRef.current]) {
            el?.style.setProperty('stroke-dasharray', String(total));
        }
        place(reduceMotion ? 1 : scrollYProgress.get());
    }, [d, place, reduceMotion, scrollYProgress]);

    useMotionValueEvent(scrollYProgress, 'change', (value) => {
        if (!reduceMotion) place(value);
    });

    return (
        <div ref={wrapRef} data-motion='off' className='relative'>
            <svg
                aria-hidden='true'
                className='pointer-events-none absolute inset-0 overflow-visible'
                width={size.w}
                height={size.h}
                viewBox={`0 0 ${size.w || 1} ${size.h || 1}`}>
                <defs>
                    <linearGradient
                        id='journey-line'
                        x1='0'
                        y1='0'
                        x2='0'
                        y2={size.h || 1}
                        gradientUnits='userSpaceOnUse'>
                        <stop offset='0' stopColor='#ffffff' />
                        <stop offset='0.35' stopColor='#ff9aa5' />
                        <stop offset='1' stopColor='var(--color-coral)' />
                    </linearGradient>
                    <filter id='journey-glow' x='-50%' y='-10%' width='200%' height='120%'>
                        <feGaussianBlur stdDeviation='6' />
                    </filter>
                </defs>
                {d ? (
                    <>
                        <path
                            d={d}
                            fill='none'
                            stroke='rgba(255,255,255,0.18)'
                            strokeWidth='1.5'
                            strokeDasharray='2 7'
                            strokeLinecap='round'
                        />
                        <path
                            ref={glowRef}
                            d={d}
                            fill='none'
                            stroke='var(--color-coral)'
                            strokeWidth='6'
                            opacity='0.55'
                            filter='url(#journey-glow)'
                        />
                        <path
                            ref={progressRef}
                            d={d}
                            fill='none'
                            stroke='url(#journey-line)'
                            strokeWidth='2.5'
                            strokeLinecap='round'
                        />
                        <g ref={travellerRef}>
                            <circle
                                r='16'
                                fill='var(--color-coral)'
                                opacity='0.25'
                                className='origin-center animate-ping [transform-box:fill-box] motion-reduce:animate-none'
                            />
                            <circle r='9' fill='var(--color-coral)' />
                            <circle r='4' fill='#ffffff' />
                        </g>
                    </>
                ) : null}
            </svg>

            <ol className='relative'>
                {stops.map((stop, index) => (
                    <StopRow
                        key={stop.word}
                        stop={stop}
                        index={index}
                        total={stops.length}
                        active={index <= reached}
                        journey={journey}
                        nodeRef={(node) => {
                            nodeRefs.current[index] = node;
                        }}
                    />
                ))}
            </ol>
        </div>
    );
}
