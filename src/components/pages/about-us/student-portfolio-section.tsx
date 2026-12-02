import Image from 'next/image';

import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { IconImage } from '@/components/shared/icon-image';
import { Eyebrow, Heading, Text } from '@/components/shared/typography';
import { studentPortfolio as studentPortfolioFallback } from '@/content/about-us';
import { getPageSection } from '@/lib/api';

export async function StudentPortfolioSection() {
    const studentPortfolio = await getPageSection('about-us', 'studentPortfolio', studentPortfolioFallback);
    return (
        <section className='bg-surface py-16 lg:py-20'>
            <Container>
                <div className='grid grid-cols-1 items-start gap-6 lg:grid-cols-2 lg:gap-[46px]'>
                    <div>
                        <Reveal>
                            <Eyebrow>{studentPortfolio.eyebrow}</Eyebrow>
                        </Reveal>
                        <Reveal delay={stagger(1)}>
                            <Heading variant='h2' tone='ink' className='mt-4 max-w-[500px]'>
                                {studentPortfolio.title}
                            </Heading>
                        </Reveal>
                    </div>
                    <Reveal delay={stagger(2)} className='lg:pt-2.5 lg:pl-2.5'>
                        <Text variant='lead'>{studentPortfolio.description}</Text>
                    </Reveal>
                </div>

                <div className='mt-8 grid grid-cols-1 items-start gap-8 lg:mt-[31px] lg:grid-cols-2 lg:gap-[46px]'>
                    <ul className='flex flex-col gap-6 lg:max-w-[545px] lg:pt-3'>
                        {studentPortfolio.points.map((point, index) => (
                            <Reveal
                                key={point}
                                as='li'
                                animation='fadeInLeft'
                                delay={stagger(index)}
                                className='flex items-start gap-[11px]'>
                                <IconImage src={studentPortfolio.bulletIcon} size={42} className='size-[42px]' />
                                <Text as='span' variant='lead-lg'>
                                    {point}
                                </Text>
                            </Reveal>
                        ))}
                    </ul>
                    <div className='p-2.5'>
                        <div className='relative aspect-[535/502] overflow-hidden rounded-lg'>
                            <Reveal animation='imageReveal' className='absolute inset-0'>
                                <Image
                                    src={studentPortfolio.image.src}
                                    alt={studentPortfolio.image.alt}
                                    fill
                                    sizes='(min-width: 1024px) 535px, 100vw'
                                    className='object-cover'
                                />
                            </Reveal>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}
