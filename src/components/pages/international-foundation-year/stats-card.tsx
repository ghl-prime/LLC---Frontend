import { Container } from '@/components/layout/container';
import { IconImage } from '@/components/shared/icon-image';
import { ifyStats } from '@/content/international-foundation-year';

/** White 4-stat card pulled up over the bottom of the hero (navy hairline along its bottom edge). */
export function StatsCard() {
    return (
        <section className='relative z-10'>
            <Container className='-mt-10 lg:-mt-[70px]'>
                <dl className='mx-auto grid max-w-[1044px] grid-cols-2 gap-y-6 rounded-[18px] border-b border-navy bg-surface p-[25px] shadow-[0_20px_45px_0_color-mix(in_srgb,var(--color-ink)_14%,transparent)] lg:grid-cols-4 lg:pt-[35px] lg:pb-[36px]'>
                    {ifyStats.map((stat) => (
                        <div key={stat.label} className='flex flex-col items-center px-2 text-center'>
                            <dd className='order-1'>
                                <IconImage src={stat.iconSrc} size={45} className='size-[45px]' />
                            </dd>
                            <dd className='order-2 mt-[7px] type-h2-sm font-extrabold text-navy-dark tabular-nums lg:leading-[37.5px]'>
                                {stat.value}
                            </dd>
                            <dt className='order-3 mt-1.5 max-w-[229px] type-small tracking-[0.3px] text-ink-muted uppercase'>
                                {stat.label}
                            </dt>
                        </div>
                    ))}
                </dl>
            </Container>
        </section>
    );
}
