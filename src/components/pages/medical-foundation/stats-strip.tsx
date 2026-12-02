import { Container } from '@/components/layout/container';
import { CountUp, Reveal, stagger } from '@/components/motion';
import { IconImage } from '@/components/shared/icon-image';
import { medicalStats as medicalStatsFallback } from '@/content/medical-foundation';
import { getPageSection } from '@/lib/api';

/** Four-stat white card overlapping the bottom 70px of the hero (live: 1044px wide, 18px radius). */
export async function StatsStrip() {
    const medicalStats = await getPageSection('medical-foundation', 'medicalStats', medicalStatsFallback);
    return (
        <section className='relative z-10'>
            <Container className='-mt-[70px] max-w-[1084px]'>
                <Reveal
                    as='dl'
                    distance={24}
                    className='grid grid-cols-2 gap-y-6 rounded-xl bg-surface px-[25px] py-[35px] shadow-[0_20px_45px_0_color-mix(in_srgb,var(--color-ink)_14%,transparent)] md:grid-cols-4'>
                    {medicalStats.map((stat, index) => (
                        <Reveal
                            key={stat.label}
                            animation='fadeIn'
                            delay={0.15 + stagger(index)}
                            className='flex flex-col items-center text-center'>
                            <IconImage src={stat.iconSrc} size={45} className='order-1' />
                            <dd className='order-2 mt-2 type-h2-sm font-extrabold text-navy tabular-nums'>
                                <CountUp value={stat.value} delay={150 + stagger(index) * 1000} />
                            </dd>
                            <dt className='order-3 mt-[5px] type-small tracking-[0.3px] text-ink-muted uppercase'>
                                {stat.label}
                            </dt>
                        </Reveal>
                    ))}
                </Reveal>
            </Container>
        </section>
    );
}
