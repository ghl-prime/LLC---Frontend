import Link from 'next/link';

import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { IconImage } from '@/components/shared/icon-image';
import { Eyebrow, Heading, Text } from '@/components/shared/typography';
import { keyServices as keyServicesFallback } from '@/content/home';
import { getPageSection } from '@/lib/api';
import type { IconCard } from '@/types';

function ServiceCard({ item }: { item: IconCard }) {
    const body = (
        <>
            <div className='flex items-center gap-4'>
                <IconImage src={item.iconSrc} size={24} className='size-6' />
                <Heading as='h3' variant='h4-alt' tone='navy'>
                    {item.title}
                </Heading>
            </div>
            <Text className='mt-3'>{item.description}</Text>
        </>
    );
    const classes = 'block h-full min-h-[126px] rounded-xl bg-surface-soft p-4';
    return item.href ? (
        <Link
            href={item.href}
            className={`${classes} transition duration-300 hover:-translate-y-1 hover:shadow-raised`}>
            {body}
        </Link>
    ) : (
        <div className={classes}>{body}</div>
    );
}

export async function KeyServicesSection() {
    const keyServices = await getPageSection('home', 'keyServices', keyServicesFallback);
    return (
        <section id='services' className='bg-surface pt-16 pb-16 lg:pt-[100px] lg:pb-20'>
            <Container>
                <div className='mx-auto max-w-[560px] text-center'>
                    <Reveal>
                        <Eyebrow>{keyServices.eyebrow}</Eyebrow>
                    </Reveal>
                    <Reveal delay={stagger(1)}>
                        <Heading variant='h2' tone='ink' className='mx-auto mt-3 max-w-[520px]'>
                            {keyServices.title}
                        </Heading>
                    </Reveal>
                    <Reveal delay={stagger(2)}>
                        <Text className='mt-6'>{keyServices.description}</Text>
                    </Reveal>
                </div>
                <ul className='mt-14 grid grid-cols-1 gap-[31px] sm:grid-cols-2 lg:grid-cols-3 lg:px-[9px]'>
                    {keyServices.items.map((item, index) => (
                        <Reveal key={item.title} as='li' delay={stagger(index, 3)}>
                            <ServiceCard item={item} />
                        </Reveal>
                    ))}
                </ul>
            </Container>
        </section>
    );
}
