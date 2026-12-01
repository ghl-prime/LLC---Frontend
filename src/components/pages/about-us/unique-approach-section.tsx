import Image from 'next/image';

import { Container } from '@/components/layout/container';
import { Reveal, rowEntrance } from '@/components/motion';
import { Eyebrow, Heading, Text } from '@/components/shared/typography';
import { uniqueApproach } from '@/content/about-us';

export function UniqueApproachSection() {
    return (
        <section className='bg-surface py-16 lg:pt-[100px] lg:pb-[92px]'>
            <Container>
                <div className='grid grid-cols-1 items-start gap-6 lg:grid-cols-2 lg:gap-[46px]'>
                    <Reveal animation='fadeInLeft' className='lg:pl-5'>
                        <Eyebrow>{uniqueApproach.eyebrow}</Eyebrow>
                        <Heading variant='h2' tone='ink' className='mt-4 max-w-[493px]'>
                            {uniqueApproach.title}
                        </Heading>
                    </Reveal>
                    <Reveal animation='fadeInRight' className='lg:max-w-[545px] lg:pl-[21px]'>
                        <Text variant='lead' className='font-poppins'>
                            {uniqueApproach.description}
                        </Text>
                    </Reveal>
                </div>

                <div className='mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:px-3'>
                    {uniqueApproach.items.map((item, index) => (
                        <Reveal
                            key={item.title}
                            animation={rowEntrance(index, uniqueApproach.items.length)}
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
