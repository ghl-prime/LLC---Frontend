'use client';

import { type KeyboardEvent, useRef, useState } from 'react';

import Image from 'next/image';
import Link from 'next/link';

import { AnimatePresence, m, useReducedMotion } from 'framer-motion';
import { ArrowRight, CalendarCheck, Check } from 'lucide-react';

import { IconImage } from '@/components/shared/icon-image';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export interface ServicePoint {
    title: string;
    text?: string;
}

export interface StageService {
    title: string;
    summary: string;
    iconSrc: string;
    lead: string;
    points: ReadonlyArray<ServicePoint>;
    image?: { src: string; alt: string };
    moreHref: string;
}

const EASE = [0.22, 1, 0.36, 1] as const;
const pad = (value: number) => String(value).padStart(2, '0');

/** The service's Services-page content: icon, title and lead beside a small photo, what's included, two CTAs. */
function DetailPanel({ service, bookHref }: { service: StageService; bookHref: string }) {
    return (
        <div className='flex h-full flex-col rounded-xl bg-surface p-6 text-ink sm:p-8'>
            <div className='grid gap-6 sm:grid-cols-[minmax(0,1fr)_200px] sm:items-start'>
                <div>
                    <div className='flex items-center gap-3'>
                        <span className='flex size-11 shrink-0 items-center justify-center rounded-md bg-navy-soft'>
                            <IconImage src={service.iconSrc} size={24} className='size-6' />
                        </span>
                        <h3 className='font-heading text-[22px] leading-7 font-bold text-navy'>{service.title}</h3>
                    </div>
                    <p className='mt-4 text-[16px] leading-[1.65] text-ink-muted'>{service.lead}</p>
                </div>
                {service.image ? (
                    <div className='hidden overflow-hidden rounded-lg bg-surface-strong sm:block'>
                        {/* Natural aspect ratio: the photos range from square to portrait, so a fixed box cut heads off. */}
                        <Image
                            src={service.image.src}
                            alt={service.image.alt}
                            width={0}
                            height={0}
                            sizes='200px'
                            className='block h-auto w-full'
                        />
                    </div>
                ) : null}
            </div>

            {service.points.length > 0 ? (
                <div className='mt-6'>
                    <p className='text-[15px] font-semibold text-navy'>What we cover</p>
                    <ul className='mt-3 grid gap-3 sm:grid-cols-2'>
                        {service.points.map((point, index) => (
                            <li
                                key={point.title}
                                className={cn(
                                    'flex items-start gap-3 rounded-lg bg-surface-soft p-4',
                                    service.points.length % 2 === 1 &&
                                        index === service.points.length - 1 &&
                                        'sm:col-span-2'
                                )}>
                                <Check className='mt-0.5 size-5 shrink-0 text-success' aria-hidden='true' />
                                <span>
                                    <span className='block text-[16px] leading-6 font-semibold text-navy'>
                                        {point.title}
                                    </span>
                                    {point.text ? (
                                        <span className='mt-1 block text-[15px] leading-6 text-ink-muted'>
                                            {point.text}
                                        </span>
                                    ) : null}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
            ) : null}

            <div className='mt-auto flex flex-wrap gap-3 pt-6'>
                <Button asChild variant='outlineNavy' size='cta'>
                    <Link href={service.moreHref}>
                        View more
                        <ArrowRight className='size-4' aria-hidden='true' />
                    </Link>
                </Button>
                <Button asChild variant='primary' size='cta'>
                    <Link href={bookHref}>
                        <CalendarCheck className='size-4' aria-hidden='true' />
                        Book an appointment
                    </Link>
                </Button>
            </div>
        </div>
    );
}

/**
 * Key services as a numbered list (left) driving a detail panel (right) with the real Services-page content for the
 * selected service. Click, arrow keys, Home and End select. Below lg the list is an accordion and the open row shows
 * the same panel.
 */
export function KeyServicesStage({ services, bookHref }: { services: ReadonlyArray<StageService>; bookHref: string }) {
    const [active, setActive] = useState(0);
    const tabs = useRef<Array<HTMLButtonElement | null>>([]);
    const reducedMotion = useReducedMotion();
    const current = services[active];

    const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
        const moves: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
        let next: number | undefined;
        if (event.key in moves) next = (index + moves[event.key] + services.length) % services.length;
        if (event.key === 'Home') next = 0;
        if (event.key === 'End') next = services.length - 1;
        if (next === undefined) return;
        event.preventDefault();
        tabs.current[next]?.focus();
        setActive(next);
    };

    if (!current) return null;

    return (
        <div className='grid gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-8'>
            <div
                role='tablist'
                aria-orientation='vertical'
                aria-label='Our services'
                className='flex flex-col gap-1 lg:col-span-5'>
                {services.map((service, index) => {
                    const selected = index === active;
                    return (
                        <div key={service.title} className='flex flex-col lg:flex-1'>
                            <button
                                ref={(node) => {
                                    tabs.current[index] = node;
                                }}
                                type='button'
                                role='tab'
                                id={`service-tab-${index}`}
                                aria-selected={selected}
                                aria-controls='service-panel'
                                tabIndex={selected ? 0 : -1}
                                onClick={() => setActive(index)}
                                onKeyDown={(event) => onKeyDown(event, index)}
                                className={cn(
                                    'flex w-full items-start gap-5 rounded-lg px-4 py-5 text-left transition-colors duration-300 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white lg:flex-1 lg:items-center',
                                    selected ? 'bg-coral' : 'bg-white/5 hover:bg-white/10'
                                )}>
                                <span
                                    className={cn(
                                        'w-8 shrink-0 font-heading text-[24px] leading-7 font-bold tabular-nums transition-colors duration-300',
                                        selected ? 'text-white' : 'text-coral'
                                    )}>
                                    {pad(index + 1)}
                                </span>
                                <span className='min-w-0 flex-1'>
                                    <span className='block font-heading text-[20px] leading-7 font-bold text-white'>
                                        {service.title}
                                    </span>
                                    <span
                                        className={cn(
                                            'mt-1 block text-[15px] leading-6 transition-colors duration-300',
                                            selected ? 'text-white' : 'text-on-dark-muted'
                                        )}>
                                        {service.summary}
                                    </span>
                                </span>
                                <ArrowRight
                                    className={cn(
                                        'mt-1.5 size-4 shrink-0 text-white transition-opacity duration-300 lg:mt-0',
                                        selected ? 'opacity-100' : 'opacity-0'
                                    )}
                                    aria-hidden='true'
                                />
                            </button>
                            {selected ? (
                                <div className='pb-6 lg:hidden'>
                                    <DetailPanel service={service} bookHref={bookHref} />
                                </div>
                            ) : null}
                        </div>
                    );
                })}
            </div>

            <div
                id='service-panel'
                role='tabpanel'
                aria-labelledby={`service-tab-${active}`}
                className='hidden lg:col-span-7 lg:block'>
                <AnimatePresence mode='wait' initial={false}>
                    <m.div
                        key={current.title}
                        className='h-full'
                        initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                        transition={{ duration: 0.4, ease: EASE }}>
                        <DetailPanel service={current} bookHref={bookHref} />
                    </m.div>
                </AnimatePresence>
            </div>
        </div>
    );
}
