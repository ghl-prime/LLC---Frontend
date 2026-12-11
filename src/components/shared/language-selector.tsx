'use client';

import { type KeyboardEvent, useRef, useState } from 'react';

import Image from 'next/image';
import Link from 'next/link';

import { AnimatePresence, m, useReducedMotion } from 'framer-motion';
import { ArrowRight, CalendarCheck } from 'lucide-react';

import { BrandGlyph } from '@/components/layout/social-icon';
import { Button } from '@/components/ui/button';
import { languagePanelCopy } from '@/content/languages';
import { cn } from '@/lib/utils';
import type { Language } from '@/types';

const EASE = [0.22, 1, 0.36, 1] as const;

export interface LanguageFact {
    /** `free` shows the translated "Free" as its value; the others show `value` with a translated label. */
    key: 'free' | 'enrolled' | 'universities' | 'rating';
    value: string;
}

/** Strip emoji from CMS greetings (no emoji in UI). */
const clean = (text: string) => text.replace(/\s*\p{Extended_Pictographic}️?/gu, '').trim();

/**
 * Two-column language picker. Left: a grid of language buttons (flag + name); hovering or focusing one shows its
 * greeting in a tooltip, clicking selects it. Right: a navy adviser card whose content (flag, greeting, facts, steps,
 * CTAs) cross-fades and slides in for the selected language. Arrow keys move through the grid.
 */
export function LanguageSelector({
    languages,
    facts,
    contactHref,
    whatsappHref
}: {
    languages: ReadonlyArray<Language>;
    facts: ReadonlyArray<LanguageFact>;
    contactHref: string;
    whatsappHref: string;
}) {
    const [active, setActive] = useState(0);
    const [direction, setDirection] = useState(1);
    const buttons = useRef<Array<HTMLButtonElement | null>>([]);
    const reducedMotion = useReducedMotion();
    const current = languages[active];

    const select = (index: number) => {
        if (index === active) return;
        setDirection(index > active ? 1 : -1);
        setActive(index);
    };

    const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
        const cols = window.matchMedia('(min-width: 640px) and (max-width: 1023px)').matches ? 4 : 2;
        const moves: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: cols, ArrowUp: -cols };
        let next: number | undefined;
        if (event.key in moves) next = index + moves[event.key];
        if (event.key === 'Home') next = 0;
        if (event.key === 'End') next = languages.length - 1;
        if (next === undefined || next < 0 || next >= languages.length) return;
        event.preventDefault();
        buttons.current[next]?.focus();
        select(next);
    };

    if (!current) return null;
    const copy = languagePanelCopy[current.name] ?? languagePanelCopy.English;
    const steps = copy.steps;
    const factLabel = {
        free: copy.consultation,
        enrolled: copy.enrolled,
        universities: copy.universities,
        rating: copy.rating
    };

    return (
        <div className='grid gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10'>
            <div
                role='radiogroup'
                aria-label='Choose your language'
                className='grid grid-cols-2 content-start gap-2.5 sm:grid-cols-4 lg:col-span-6 lg:grid-cols-2 lg:content-stretch'>
                {languages.map((language, index) => {
                    const selected = index === active;
                    return (
                        <button
                            key={language.name}
                            ref={(node) => {
                                buttons.current[index] = node;
                            }}
                            type='button'
                            role='radio'
                            aria-checked={selected}
                            tabIndex={selected ? 0 : -1}
                            onClick={() => select(index)}
                            onKeyDown={(event) => onKeyDown(event, index)}
                            className={cn(
                                'group relative flex min-h-12 items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy',
                                selected
                                    ? 'border-navy bg-navy text-white'
                                    : 'border-line bg-surface text-navy hover:border-navy'
                            )}>
                            <span className='flex min-w-0 items-center gap-2.5'>
                                <Image
                                    src={language.flagSrc}
                                    alt=''
                                    width={24}
                                    height={24}
                                    unoptimized
                                    className='size-6 shrink-0 rounded-full'
                                />
                                <span className='truncate font-heading text-[15px] font-bold'>{language.name}</span>
                            </span>
                            <ArrowRight
                                className={cn(
                                    'size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5',
                                    selected ? 'text-white' : 'text-ink-muted'
                                )}
                                aria-hidden='true'
                            />
                            <span
                                role='tooltip'
                                className='pointer-events-none absolute right-3 bottom-full z-20 mb-2 translate-y-1 rounded-md bg-navy-dark px-3 py-1.5 text-[13px] font-semibold whitespace-nowrap text-white opacity-0 shadow-float transition-[opacity,transform] duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100'>
                                {clean(language.greeting)}
                            </span>
                        </button>
                    );
                })}
            </div>

            <div
                aria-live='polite'
                className='relative overflow-hidden rounded-xl bg-navy p-6 text-white sm:p-8 lg:col-span-6'>
                <AnimatePresence mode='wait' initial={false} custom={direction}>
                    <m.div
                        key={current.name}
                        custom={direction}
                        initial={reducedMotion ? false : { opacity: 0, x: direction * 24 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={reducedMotion ? undefined : { opacity: 0, x: direction * -24 }}
                        transition={{ duration: 0.35, ease: EASE }}
                        lang={copy.code}
                        dir={copy.dir}
                        className='flex h-full flex-col gap-6'>
                        <div className='flex items-center gap-4 border-b border-white/15 pb-6'>
                            <Image
                                src={current.flagSrc}
                                alt=''
                                width={56}
                                height={56}
                                unoptimized
                                className='size-14 shrink-0 rounded-full ring-2 ring-white/20'
                            />
                            <div className='min-w-0'>
                                <p className='font-heading text-[26px] leading-tight font-bold'>
                                    {clean(current.greeting)}
                                </p>
                                <p className='mt-1 text-[15px] text-on-dark-muted'>{copy.tagline}</p>
                            </div>
                        </div>

                        <dl className='grid grid-cols-2 gap-2.5 sm:grid-cols-4'>
                            {facts.map((fact) => (
                                <div
                                    key={fact.key}
                                    className='rounded-lg border border-white/15 bg-white/5 px-3 py-3 text-center'>
                                    <dd className='font-heading text-[20px] leading-tight font-bold tabular-nums'>
                                        {fact.key === 'free' ? copy.free : <bdi dir='ltr'>{fact.value}</bdi>}
                                    </dd>
                                    <dt className='mt-1 text-[13px] text-on-dark-muted'>{factLabel[fact.key]}</dt>
                                </div>
                            ))}
                        </dl>

                        <div>
                            <h3 className='font-heading text-[17px] font-bold'>{copy.howTitle}</h3>
                            <ol className='mt-3 flex flex-col gap-3'>
                                {steps.map((step, index) => (
                                    <li key={step} className='flex items-start gap-3'>
                                        <span className='flex size-7 shrink-0 items-center justify-center rounded-full bg-coral font-heading text-[13px] font-bold text-white tabular-nums'>
                                            {index + 1}
                                        </span>
                                        <span className='pt-0.5 text-[16px] leading-6 text-on-dark-muted'>{step}</span>
                                    </li>
                                ))}
                            </ol>
                        </div>

                        <div className='mt-auto flex flex-wrap gap-3 pt-2'>
                            <Button asChild variant='primary' size='cta'>
                                <Link href={contactHref}>
                                    <CalendarCheck className='size-4' aria-hidden='true' />
                                    {copy.book}
                                </Link>
                            </Button>
                            <Button asChild variant='outlineOnDark' size='cta'>
                                <a href={whatsappHref} target='_blank' rel='noopener noreferrer'>
                                    <BrandGlyph glyph='whatsapp' className='size-4' />
                                    {copy.whatsapp}
                                </a>
                            </Button>
                        </div>
                    </m.div>
                </AnimatePresence>
            </div>
        </div>
    );
}
