'use client';

import { useEffect, useState } from 'react';

import { cn } from '@/lib/utils';

interface JourneyRailProps {
    stages: ReadonlyArray<{ id: string; label: string; summary: string }>;
}

/**
 * Sticky stage index beside the services journey. The stage in view is highlighted, the stages before it are marked
 * done, and the coral line fills down to the current stage.
 */
export function JourneyRail({ stages }: JourneyRailProps) {
    const [active, setActive] = useState(0);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (!entry.isIntersecting) continue;
                    const index = stages.findIndex((stage) => stage.id === entry.target.id);
                    if (index >= 0) setActive(index);
                }
            },
            { rootMargin: '-45% 0px -50% 0px' }
        );
        for (const stage of stages) {
            const element = document.getElementById(stage.id);
            if (element) observer.observe(element);
        }
        return () => observer.disconnect();
    }, [stages]);

    const fill = stages.length > 1 ? (active / (stages.length - 1)) * 100 : 0;

    return (
        <nav aria-label='Service stages' className='relative'>
            <span aria-hidden='true' className='absolute top-5 bottom-5 left-5 w-px bg-line' />
            <span
                aria-hidden='true'
                style={{ height: `calc((100% - 2.5rem) * ${fill / 100})` }}
                className='absolute top-5 left-5 w-px bg-coral transition-[height] duration-500 ease-out motion-reduce:transition-none'
            />
            <ol className='relative grid gap-6'>
                {stages.map((stage, index) => {
                    const current = index === active;
                    const done = index < active;
                    return (
                        <li key={stage.id}>
                            <a
                                href={`#${stage.id}`}
                                aria-current={current ? 'step' : undefined}
                                className='group flex gap-4 rounded-[5px] focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-4 focus-visible:outline-none'>
                                <span
                                    className={cn(
                                        'relative flex size-10 shrink-0 items-center justify-center rounded-full border font-poppins text-sm font-semibold tabular-nums transition-colors duration-300',
                                        current
                                            ? 'border-coral bg-coral text-white'
                                            : done
                                              ? 'border-navy bg-navy text-white'
                                              : 'border-line bg-surface text-ink-muted group-hover:border-navy group-hover:text-navy'
                                    )}>
                                    {index + 1}
                                </span>
                                <span className='pt-1'>
                                    <span
                                        className={cn(
                                            'block font-poppins text-[15px] font-semibold transition-colors duration-300',
                                            current || done ? 'text-navy' : 'text-ink-muted group-hover:text-navy'
                                        )}>
                                        {stage.label}
                                    </span>
                                    <span
                                        className={cn(
                                            'mt-1 block text-[13px] leading-snug text-ink-muted transition-opacity duration-300',
                                            current ? 'opacity-100' : 'opacity-60'
                                        )}>
                                        {stage.summary}
                                    </span>
                                </span>
                            </a>
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
}
