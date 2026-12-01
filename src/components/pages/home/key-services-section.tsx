import Link from 'next/link';

import { Container } from '@/components/layout/container';
import { Reveal, rowEntrance } from '@/components/motion';
import { IconImage } from '@/components/shared/icon-image';
import { Eyebrow, Heading, Text } from '@/components/shared/typography';
import { keyServices } from '@/content/home';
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
        <Link href={item.href} className={`${classes} transition-shadow duration-200 hover:shadow-raised`}>
            {body}
        </Link>
    ) : (
        <div className={classes}>{body}</div>
    );
}

export function KeyServicesSection() {
    return (
        <section id='services' className='bg-surface pt-16 pb-16 lg:pt-[100px] lg:pb-20'>
            <Container>
                <Reveal animation='zoomIn' className='mx-auto max-w-[560px] text-center'>
                    <Eyebrow>{keyServices.eyebrow}</Eyebrow>
                    <Heading variant='h2' tone='ink' className='mx-auto mt-3 max-w-[520px]'>
                        {keyServices.title}
                    </Heading>
                    <Text className='mt-6'>{keyServices.description}</Text>
                </Reveal>
                <ul className='mt-14 grid grid-cols-1 gap-[31px] sm:grid-cols-2 lg:grid-cols-3 lg:px-[9px]'>
                    {keyServices.items.map((item, index) => (
                        <Reveal key={item.title} as='li' animation={rowEntrance(index, 3)}>
                            <ServiceCard item={item} />
                        </Reveal>
                    ))}
                </ul>
            </Container>
        </section>
    );
}
