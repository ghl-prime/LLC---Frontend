import Image from 'next/image';

import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { Heading, Text } from '@/components/shared/typography';
import { mockInterviews as mockInterviewsFallback } from '@/content/services';
import { getPageSection } from '@/lib/api';

/** Centred header over three 400px photo cards, each with a 90% navy caption panel inset 20px from the bottom. */
export async function MockInterviewsSection() {
    const mockInterviews = await getPageSection('services', 'mockInterviews', mockInterviewsFallback);
    return (
        <section className='bg-surface py-16 lg:py-20'>
            <Container>
                <div className='text-center'>
                    <Reveal as='p' className='type-body font-semibold text-coral'>
                        {mockInterviews.eyebrow}
                    </Reveal>
                    <Reveal delay={stagger(1)}>
                        <Heading variant='h2' tone='ink' className='mt-1.5'>
                            {mockInterviews.title}
                        </Heading>
                    </Reveal>
                    <Reveal delay={stagger(2)}>
                        <Text className='mx-auto mt-4 max-w-[631px]'>{mockInterviews.description}</Text>
                    </Reveal>
                </div>

                <div className='mt-8 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-5 lg:gap-10'>
                    {mockInterviews.items.map((item, index) => (
                        <Reveal
                            key={item.title}
                            delay={stagger(index, mockInterviews.items.length)}
                            className='relative flex h-[400px] items-end overflow-hidden rounded-lg p-5'>
                            <Image
                                src={item.image.src}
                                alt={item.image.alt}
                                fill
                                sizes='(min-width: 768px) 360px, 100vw'
                                className='object-cover'
                            />
                            <div className='relative min-h-[170px] w-full rounded-lg bg-navy/90 p-4'>
                                <Heading as='h3' variant='h3' tone='white' className='leading-[31.2px]'>
                                    {item.title}
                                </Heading>
                                <Text tone='white' className='mt-3'>
                                    {item.description}
                                </Text>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </Container>
        </section>
    );
}
