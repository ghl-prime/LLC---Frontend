import Image from 'next/image';

import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { Eyebrow, Heading, Text } from '@/components/shared/typography';
import { uniqueApproach as uniqueApproachFallback } from '@/content/about-us';
import { getPageSection } from '@/lib/api';

export async function UniqueApproachSection() {
    const uniqueApproach = await getPageSection('about-us', 'uniqueApproach', uniqueApproachFallback);
    return (
        <section className='bg-surface py-16 lg:pt-[100px] lg:pb-[92px]'>
            <Container>
                <div className='grid grid-cols-1 items-start gap-6 lg:grid-cols-2 lg:gap-[46px]'>
                    <div className='lg:pl-5'>
                        <Reveal>
                            <Eyebrow>{uniqueApproach.eyebrow}</Eyebrow>
                        </Reveal>
                        <Reveal delay={stagger(1)}>
                            <Heading variant='h2' tone='ink' className='mt-4 max-w-[493px]'>
                                {uniqueApproach.title}
                            </Heading>
                        </Reveal>
                    </div>
                    <Reveal delay={stagger(2)} className='lg:max-w-[545px] lg:pl-[21px]'>
                        <Text variant='lead' className='font-poppins'>
                            {uniqueApproach.description}
                        </Text>
                    </Reveal>
                </div>

                <div className='mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:px-3'>
                    {uniqueApproach.items.map((item, index) => (
                        <Reveal
                            key={item.title}
                            delay={stagger(index, uniqueApproach.items.length)}
                            className='rounded-lg bg-surface-soft p-6'>
                            <div className='flex h-[46px] items-start'>
                                <Image
                                    src={item.icon.src}
                                    alt=''
                                    aria-hidden='true'
                                    width={item.icon.width}
                                    height={item.icon.height}
                                    unoptimized
                                />
                            </div>
                            <Heading as='h3' variant='h3' className='mt-[15px]'>
                                {item.title}
                            </Heading>
                            <div className='mt-[25px] border-t border-footer-text pt-3'>
                                <Text>{item.description}</Text>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </Container>
        </section>
    );
}
