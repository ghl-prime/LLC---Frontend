import Image from 'next/image';

import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { IconImage } from '@/components/shared/icon-image';
import { programmeFacts as programmeFactsFallback } from '@/content/medical-foundation';
import { getPageSection } from '@/lib/api';
import { cn } from '@/lib/utils';

/** Location / Duration / Study Mode band over the campus photo with a navy wash and white dividers. */
export async function ProgrammeFactsStrip() {
    const programmeFacts = await getPageSection('medical-foundation', 'programmeFacts', programmeFactsFallback);
    return (
        <section className='relative overflow-hidden bg-navy-dark'>
            <Image
                src={programmeFacts.image.src}
                alt={programmeFacts.image.alt}
                fill
                sizes='100vw'
                className='object-cover object-top'
            />
            <div className='absolute inset-0 bg-navy-dark/55' aria-hidden='true' />
            <Container className='relative py-16 lg:py-[134px]'>
                <dl className='grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-0'>
                    {programmeFacts.items.map((fact, index) => (
                        <Reveal
                            key={fact.label}
                            delay={stagger(index)}
                            className={cn(
                                'flex flex-col items-center py-[11px] text-center',
                                index < programmeFacts.items.length - 1 && 'md:border-r md:border-white/70'
                            )}>
                            <IconImage src={fact.iconSrc} size={25} className='opacity-85' />
                            <dt className='mt-[17px] type-body text-white/80'>{fact.label}</dt>
                            <dd className='mt-[11px] type-h3 text-coral'>{fact.value}</dd>
                        </Reveal>
                    ))}
                </dl>
            </Container>
        </section>
    );
}
