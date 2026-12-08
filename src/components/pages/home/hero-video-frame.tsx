import type { ReactNode } from 'react';

/**
 * Right-hand hero column: takes the width left by the copy column and sets the hero height on large screens
 * (680px, 720px from 2xl). The video always covers it, so it is full height at every size. Below `lg` it is 16:9.
 */
export function HeroVideoFrame({ children }: { children: ReactNode }) {
    return (
        <div className='relative overflow-hidden bg-navy lg:min-h-[680px] 2xl:min-h-[720px]'>
            <div aria-hidden='true' className='aspect-video w-full lg:hidden' />
            {children}
        </div>
    );
}
