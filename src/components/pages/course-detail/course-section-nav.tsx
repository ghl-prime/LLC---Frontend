'use client';

import { useEffect, useRef, useState } from 'react';

import { Container } from '@/components/layout/container';
import { cn } from '@/lib/utils';

interface CourseSectionNavProps {
    sections: ReadonlyArray<{ id: string; label: string }>;
    /** Short note on the right (e.g. "Free one-to-one guidance"). */
    note?: string;
}

/**
 * In-page navigation under the course banner (scrolls with the page). The section in view is underlined in coral (the bar slides
 * between links) and clicking a link scrolls smoothly to its card.
 */
export function CourseSectionNav({ sections, note }: CourseSectionNavProps) {
    const [active, setActive] = useState(sections[0]?.id ?? '');
    const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
    const [bar, setBar] = useState({ left: 0, width: 0 });

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries.filter((entry) => entry.isIntersecting);
                if (visible.length > 0) {
                    const top = visible.toSorted((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
                    if (top) setActive(top.target.id);
                }
            },
            { rootMargin: '-96px 0px -55% 0px' }
        );
        for (const section of sections) {
            const element = document.getElementById(section.id);
            if (element) observer.observe(element);
        }
        return () => observer.disconnect();
    }, [sections]);

    useEffect(() => {
        const link = linkRefs.current[active];
        if (!link) return;
        setBar({ left: link.offsetLeft, width: link.offsetWidth });
        link.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
    }, [active]);

    if (sections.length === 0) return null;

    return (
        <nav
            aria-label='Course sections'
            className='border-b border-line bg-white'>
            <Container className='flex items-center justify-between gap-6'>
                <div className='relative flex [scrollbar-width:none] gap-1 overflow-x-auto [&::-webkit-scrollbar]:hidden'>
                    {sections.map((section) => (
                        <a
                            key={section.id}
                            ref={(node) => {
                                linkRefs.current[section.id] = node;
                            }}
                            href={`#${section.id}`}
                            aria-current={active === section.id ? 'location' : undefined}
                            onClick={() => setActive(section.id)}
                            className={cn(
                                'shrink-0 px-3 py-4 text-sm font-semibold whitespace-nowrap transition-colors duration-200',
                                active === section.id ? 'text-coral' : 'text-ink-muted hover:text-navy'
                            )}>
                            {section.label}
                        </a>
                    ))}
                    <span
                        aria-hidden='true'
                        style={{ transform: `translateX(${bar.left}px)`, width: bar.width }}
                        className='absolute bottom-0 left-0 h-0.5 bg-coral transition-[transform,width] duration-300 ease-out'
                    />
                </div>
                {note ? <p className='hidden shrink-0 text-sm text-ink-muted md:block'>{note}</p> : null}
            </Container>
        </nav>
    );
}
