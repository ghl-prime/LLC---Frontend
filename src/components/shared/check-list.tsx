import { CircleCheck } from 'lucide-react';

import { cn } from '@/lib/utils';

/** Checklist with navy check icons (Services "Application Submission", course detail). */
export function CheckList({ items, className }: { items: ReadonlyArray<string>; className?: string }) {
    return (
        <ul className={cn('flex flex-col gap-2', className)}>
            {items.map((item) => (
                <li key={item} className='flex items-start gap-2'>
                    <CircleCheck className='mt-0.5 size-[18px] shrink-0 text-navy' aria-hidden='true' />
                    <span className='type-body text-ink'>{item}</span>
                </li>
            ))}
        </ul>
    );
}
