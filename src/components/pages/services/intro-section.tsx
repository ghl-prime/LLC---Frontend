import Image from 'next/image';

import { Container } from '@/components/layout/container';
import { Reveal } from '@/components/motion';
import { IconImage } from '@/components/shared/icon-image';
import { Heading, Text } from '@/components/shared/typography';
import { servicesIntro } from '@/content/services';

/**
 * Centred navy page intro (SF Pro 36) above a 568px rounded photo beside the "UK Partnerships" copy column with two
 * icon features.
 */
export function IntroSection() {
    return (
        <section className='bg-surface pt-6 pb-16 lg:pt-[25px] lg:pb-20'>
            <Container>
                <Heading variant='display' tone='navy' className='text-center'>
                    {servicesIntro.title}
                </Heading>

                <div className='mt-12 grid grid-cols-1 gap-10 lg:mt-[90px] lg:grid-cols-[568px_1fr] lg:gap-12'>
                    <Reveal
                        animation='fadeInLeft'
                        className='relative min-h-[340px] overflow-hidden rounded-lg sm:min-h-[480px] lg:min-h-0'>
                        <Image
                            src={servicesIntro.image.src}
                            alt={servicesIntro.image.alt}
                            fill
                            sizes='(min-width: 1024px) 568px, 100vw'
                            className='object-cover'
                        />
                    </Reveal>

                    <Reveal animation='fadeInRight'>
                        <p className='type-body font-semibold text-coral'>{servicesIntro.eyebrow}</p>
                        <Heading variant='h2' tone='ink' className='mt-4 lg:mt-[25px] lg:max-w-[70%]'>
                            {servicesIntro.subtitle}
                        </Heading>
                        <Text variant='lead-lg' tone='text' className='mt-6'>
                            {servicesIntro.text}
                        </Text>

                        <ul className='mt-6 flex flex-col gap-6'>
                            {servicesIntro.features.map((feature) => (
                                <li key={feature.title} className='flex items-start gap-[15px]'>
                                    <IconImage
                                        src={feature.iconSrc}
                                        size={feature.iconSize}
                                        className={feature.iconSize > 36 ? 'size-[41px]' : 'size-9'}
                                    />
                                    <div>
                                        <Heading as='h3' variant='h3' tone='navy' className='leading-[31.2px]'>
                                            {feature.title}
                                        </Heading>
                                        <Text variant='lead-lg' className='mt-[9px]'>
                                            {feature.description}
                                        </Text>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </Reveal>
                </div>
            </Container>
        </section>
    );
}
