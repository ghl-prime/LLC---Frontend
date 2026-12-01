'use client';

import { type KeyboardEvent, type ReactNode, useId, useRef, useState } from 'react';

import { cn } from '@/lib/utils';

interface CourseTabsProps {
    labels: ReadonlyArray<string>;
    /** Server-rendered panels, one per label (all stay in the HTML; inactive ones are `hidden`). */
    panels: ReadonlyArray<ReactNode>;
}

/** Live Elementor nested tabs: 46px buttons, 10px gap, active = #F1F1F1 fill + coral label. */
export function CourseTabs({ labels, panels }: CourseTabsProps) {
    const [active, setActive] = useState(0);
    const baseId = useId();
    const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

    const focusTab = (index: number) => {
        const next = (index + labels.length) % labels.length;
        setActive(next);
        tabRefs.current[next]?.focus();
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
        if (event.key === 'ArrowRight') focusTab(index + 1);
        else if (event.key === 'ArrowLeft') focusTab(index - 1);
        else if (event.key === 'Home') focusTab(0);
        else if (event.key === 'End') focusTab(labels.length - 1);
        else return;
        event.preventDefault();
    };

    return (
        <div className='flex flex-col gap-2.5'>
            <div role='tablist' className='flex flex-wrap gap-2.5'>
                {labels.map((label, index) => {
                    const selected = index === active;
                    return (
                        <button
                            key={label}
                            ref={(node) => {
                                tabRefs.current[index] = node;
                            }}
                            type='button'
                            role='tab'
                            id={`${baseId}-tab-${index}`}
                            aria-selected={selected}
                            aria-controls={`${baseId}-panel-${index}`}
                            tabIndex={selected ? 0 : -1}
                            onClick={() => setActive(index)}
                            onKeyDown={(event) => handleKeyDown(event, index)}
                            className={cn(
                                'h-[46px] rounded-sm px-4 type-button shadow-xs transition-colors duration-150 sm:px-[35px]',
                                selected
                                    ? 'bg-surface-alt text-coral'
                                    : 'bg-transparent text-ink-muted hover:bg-surface-alt hover:text-coral'
                            )}>
                            {label}
                        </button>
                    );
                })}
            </div>
            {panels.map((panel, index) => (
                <div
                    key={labels[index] ?? index}
                    role='tabpanel'
                    id={`${baseId}-panel-${index}`}
                    aria-labelledby={`${baseId}-tab-${index}`}
                    hidden={index !== active}>
                    {panel}
                </div>
            ))}
        </div>
    );
}
