import Image from 'next/image';

import { Container } from '@/components/layout/container';
import { CountUp, Reveal, stagger } from '@/components/motion';
import { homeStatsBackdrop as homeStatsBackdropFallback, homeStats as homeStatsFallback } from '@/content/home';
import { getPageSection } from '@/lib/api';

/** Navy-tinted photo band: SF Pro 24 label · Poppins 68 coral figure · SF Pro 16 caption. */
export async function StatsBanner() {
    const homeStats = await getPageSection('home', 'homeStats', homeStatsFallback);
    const homeStatsBackdrop = await getPageSection('home', 'homeStatsBackdrop', homeStatsBackdropFallback);
    return (
        <section className='relative overflow-hidden bg-navy py-14 text-white lg:min-h-[331px] lg:py-[70px]'>
            <Image src={homeStatsBackdrop.src} alt='' aria-hidden='true' fill sizes='100vw' className='object-cover' />
            <div className='absolute inset-0 bg-navy/90' aria-hidden='true' />
            <Container className='relative'>
                <dl className='grid grid-cols-2 gap-x-4 gap-y-10 text-center lg:grid-cols-4'>
                    {homeStats.map((stat, index) => (
                        <Reveal
                            key={stat.label}
                            delay={stagger(index, homeStats.length)}
                            className='flex flex-col items-center'>
                            <dt className='max-w-[180px] type-lead-lg text-white'>{stat.label}</dt>
                            <dd className='mt-2 type-h1 text-coral tabular-nums'>
                                <CountUp value={stat.value} delay={stagger(index, homeStats.length) * 1000} />
                            </dd>
                            <dd className='mt-3 type-body text-surface-alt'>{stat.caption}</dd>
                        </Reveal>
                    ))}
                </dl>
            </Container>
        </section>
    );
}
