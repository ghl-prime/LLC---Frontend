'use client';

import { useEffect, useState } from 'react';

import { cn } from '@/lib/utils';

/** Parses "10am to 6pm" style hours into [open, close) hours; null when the text is in another format. */
function parseHours(text: string): [number, number] | null {
    const match = /(\d{1,2})\s*(am|pm)\s*(?:to|-|–)\s*(\d{1,2})\s*(am|pm)/i.exec(text);
    if (!match) return null;
    const to24 = (hour: string, meridiem: string) => (Number(hour) % 12) + (meridiem.toLowerCase() === 'pm' ? 12 : 0);
    return [to24(match[1], match[2]), to24(match[3], match[4])];
}

function londonHour() {
    const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Europe/London',
        hour: 'numeric',
        minute: 'numeric',
        hourCycle: 'h23'
    }).formatToParts(new Date());
    const value = (type: string) => Number(parts.find((part) => part.type === type)?.value ?? 0);
    return value('hour') + value('minute') / 60;
}

/** Live "Open now / Closed" pill computed in London time; renders nothing until mounted or if hours can't be parsed. */
export function OpenStatus({ hours }: { hours: string }) {
    const [open, setOpen] = useState<boolean | null>(null);

    useEffect(() => {
        const range = parseHours(hours);
        if (!range) return;
        const update = () => {
            const now = londonHour();
            setOpen(now >= range[0] && now < range[1]);
        };
        update();
        const timer = window.setInterval(update, 60_000);
        return () => window.clearInterval(timer);
    }, [hours]);

    if (open === null) return null;
    return (
        <span
            className={cn(
                'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium',
                open ? 'bg-success-soft text-success' : 'bg-surface-alt text-ink-muted'
            )}>
            <span className='relative flex size-2'>
                {open ? <span className='absolute inset-0 animate-ping rounded-full bg-success opacity-60' /> : null}
                <span className={cn('relative size-2 rounded-full', open ? 'bg-success' : 'bg-ink-muted')} />
            </span>
            {open ? 'Open now' : 'Closed now'}
        </span>
    );
}
