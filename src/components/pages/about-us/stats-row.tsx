import { CountUp, type EntranceAnimation, Reveal } from '@/components/motion';
import { cn } from '@/lib/utils';
import type { Stat } from '@/types';

interface StatsRowProps {
    stats: ReadonlyArray<Stat>;
    /** Live entrance of the row (fadeInRight beside Mission & Vision, fadeInLeft under Quality Assurance). */
    animation: EntranceAnimation;
    className?: string;
}

/** Live About counter row: Poppins label · Poppins 24/600 coral figure · Poppins caption, four 138px columns. */
export function StatsRow({ stats, animation, className }: StatsRowProps) {
    return (
        <Reveal
            as='dl'
            animation={animation}
            className={cn('grid w-full max-w-[552px] grid-cols-2 gap-y-8 text-center sm:grid-cols-4', className)}>
            {stats.map((stat) => (
                <div key={stat.label} className='flex flex-col items-center'>
                    <dt className='mx-auto max-w-[100px] type-label text-ink-muted'>{stat.label}</dt>
                    <dd className='mt-3 type-h3 font-poppins leading-6 text-coral tabular-nums'>
                        <CountUp value={stat.value} />
                    </dd>
                    <dd className='mx-auto mt-3 max-w-[100px] type-label text-ink-muted'>{stat.caption}</dd>
                </div>
            ))}
        </Reveal>
    );
}
