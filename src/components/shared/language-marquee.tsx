'use client';

import { useRef } from 'react';

import Image from 'next/image';

import {
    type MotionValue,
    m,
    useAnimationFrame,
    useMotionValue,
    useReducedMotion,
    useScroll,
    useSpring,
    useTransform,
    useVelocity
} from 'framer-motion';

import type { Language } from '@/types';

/** Brand tints cycled across the greeting pills. */
const TINTS = [
    'bg-navy text-white',
    'bg-coral text-white',
    'bg-navy-soft text-navy',
    'bg-sky-600 text-white',
    'bg-coral-soft text-navy'
];

/** Live-site greetings end in a waving emoji; the pill shows the words only. */
const greetingText = (greeting: string) => greeting.replace(/\s*👋\s*$/u, '');

const wrap = (min: number, max: number, value: number) => {
    const range = max - min;
    return ((((value - min) % range) + range) % range) + min;
};

/**
 * Flag disc overlapping a greeting pill. Hovering (or focusing) rolls the greeting up to reveal the language name.
 */
function GreetingChip({ language, tint }: { language: Language; tint: string }) {
    return (
        <li className='group flex shrink-0 items-center'>
            <span className='relative z-10 -mr-3 flex size-[60px] shrink-0 items-center justify-center rounded-full bg-white p-1 shadow-[0_8px_20px_-10px_rgba(32,50,106,0.45)] transition-[rotate] duration-300 group-hover:-rotate-12 lg:size-[68px]'>
                <Image src={language.flagSrc} alt='' width={60} height={60} unoptimized loading='eager' className='size-full' />
            </span>
            <span
                className={`relative flex h-[56px] items-start overflow-hidden rounded-full pr-7 pl-7 lg:h-[64px] lg:pr-9 lg:pl-8 ${tint}`}>
                <span className='flex flex-col font-poppins text-xl leading-[56px] font-semibold whitespace-nowrap transition-transform duration-300 ease-out group-hover:-translate-y-1/2 lg:text-[26px] lg:leading-[64px]'>
                    <span>{greetingText(language.greeting)}</span>
                    <span aria-hidden='true'>{language.name}</span>
                </span>
            </span>
        </li>
    );
}

interface RowProps {
    items: ReadonlyArray<Language>;
    /** Percent of one copy per second. */
    speed: number;
    /** Runs right instead of left (and the scroll boost flips with it). */
    reverse?: boolean;
    tintOffset: number;
    boost: MotionValue<number>;
    /** Scroll-linked offset (px) so the rows slide past each other as the section scrolls through. */
    drift: MotionValue<number>;
}

/** Endless row: base drift plus a boost from scroll velocity; scrolling up reverses it. Hover pauses the row. */
function Row({ items, speed, reverse = false, tintOffset, boost, drift }: RowProps) {
    const base = useMotionValue(0);
    const sign = reverse ? -1 : 1;
    const direction = useRef(sign);
    const paused = useRef(false);
    const x = useTransform(base, (value) => `${wrap(-50, 0, value)}%`);

    useAnimationFrame((_, delta) => {
        if (paused.current) return;
        const factor = boost.get();
        if (factor < 0) direction.current = -sign;
        else if (factor > 0) direction.current = sign;
        const step = direction.current * speed * (delta / 1000) * (1 + Math.abs(factor));
        base.set(base.get() - step);
    });

    const copy = (hidden: boolean) => (
        <ul aria-hidden={hidden || undefined} className='flex shrink-0 gap-6 pr-6 lg:gap-8 lg:pr-8'>
            {items.map((language, index) => (
                <GreetingChip
                    key={language.name}
                    language={language}
                    tint={TINTS[(index + tintOffset) % TINTS.length]}
                />
            ))}
        </ul>
    );

    return (
        <m.div style={{ x: drift }}>
            <m.div
                className='flex w-max py-2'
                style={{ x }}
                onPointerEnter={() => (paused.current = true)}
                onPointerLeave={() => (paused.current = false)}>
                {copy(false)}
                {copy(true)}
            </m.div>
        </m.div>
    );
}

/** Two greeting rows running in opposite directions, sped up (and reversed) by page scroll. */
export function LanguageMarquee({ languages }: { languages: ReadonlyArray<Language> }) {
    const reduceMotion = useReducedMotion();
    const ref = useRef<HTMLDivElement>(null);
    const { scrollY } = useScroll();
    const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
    const boost = useTransform(velocity, [-1000, 0, 1000], [-4, 0, 4], { clamp: false });
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
    const driftLeft = useTransform(scrollYProgress, [0, 1], [120, -120]);
    const driftRight = useTransform(scrollYProgress, [0, 1], [-120, 120]);

    const half = Math.ceil(languages.length / 2);
    const top = languages.slice(0, half);
    const bottom = languages.slice(half);

    if (reduceMotion) {
        return (
            <ul className='flex flex-wrap justify-center gap-5'>
                {languages.map((language, index) => (
                    <GreetingChip key={language.name} language={language} tint={TINTS[index % TINTS.length]} />
                ))}
            </ul>
        );
    }

    return (
        <div
            ref={ref}
            className='flex flex-col gap-5 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] lg:gap-7'>
            <Row items={top} speed={2.2} tintOffset={0} boost={boost} drift={driftLeft} />
            <Row items={bottom} speed={2.2} reverse tintOffset={2} boost={boost} drift={driftRight} />
        </div>
    );
}
