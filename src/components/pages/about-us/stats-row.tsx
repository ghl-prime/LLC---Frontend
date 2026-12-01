import { CountUp, Reveal, stagger } from '@/components/motion';
import { cn } from '@/lib/utils';
import type { Stat } from '@/types';

/** Live About counter row: Poppins label · Poppins 24/600 coral figure · Poppins caption, four 138px columns. */
export function StatsRow({ stats, className }: { stats: ReadonlyArray<Stat>; className?: string }) {
    return (
        <dl className={cn('grid w-full max-w-[552px] grid-cols-2 gap-y-8 text-center sm:grid-cols-4', className)}>
            {stats.map((stat, index) => (
                <Reveal
                    key={stat.label}
                    distance={24}
                    delay={stagger(index, stats.length)}
                    className='flex flex-col items-center'>
                    <dt className='mx-auto max-w-[100px] type-label text-ink-muted'>{stat.label}</dt>
                    <dd className='mt-3 type-h3 font-poppins leading-6 text-coral tabular-nums'>
                        <CountUp value={stat.value} delay={stagger(index, stats.length) * 1000} />
                    </dd>
                    <dd className='mx-auto mt-3 max-w-[100px] type-label text-ink-muted'>{stat.caption}</dd>
                </Reveal>
            ))}
        </dl>
    );
}
