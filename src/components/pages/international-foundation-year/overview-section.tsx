import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { IconImage } from '@/components/shared/icon-image';
import { Heading, Text } from '@/components/shared/typography';
import { ifyOverview as ifyOverviewFallback } from '@/content/international-foundation-year';
import { getPageSection } from '@/lib/api';
import { cn } from '@/lib/utils';

import { SectionIntro } from './section-intro';

/** "What is the International Foundation Year?" – intro copy, NCUK YouTube embed and five icon cards. */
export async function OverviewSection() {
    const ifyOverview = await getPageSection('international-foundation-year', 'ifyOverview', ifyOverviewFallback);
    const { features } = ifyOverview;

    return (
        <section className='bg-surface py-16 lg:pt-40 lg:pb-[150px]'>
            <Container>
                <div className='lg:px-2.5'>
                    <SectionIntro
                        eyebrow={ifyOverview.eyebrow}
                        title={ifyOverview.title}
                        titleVariant='display'
                        className='text-left'
                    />
                    {ifyOverview.paragraphs.map((paragraph, index) => (
                        <Reveal key={paragraph} delay={stagger(index + 2)}>
                            <Text
                                variant='lead'
                                pretty
                                className={cn('lg:leading-[34px]', index === 0 ? 'mt-5' : 'mt-4')}>
                                {paragraph}
                            </Text>
                        </Reveal>
                    ))}
                </div>
                <Reveal animation='zoomIn' className='mt-[50px] aspect-video w-full overflow-hidden bg-ink'>
                    <iframe
                        className='size-full'
                        src={`https://www.youtube-nocookie.com/embed/${ifyOverview.video.youtubeId}?rel=0`}
                        title={ifyOverview.video.title}
                        loading='lazy'
                        allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
                        allowFullScreen
                    />
                </Reveal>
                <ul className='mt-10 grid grid-cols-1 gap-5 md:grid-cols-2'>
                    {features.map((feature, index) => (
                        <Reveal
                            key={feature.title}
                            as='li'
                            delay={stagger(index, 2)}
                            className={cn(
                                'flex gap-[15px] rounded-[14px] bg-surface p-5 shadow-[0_0_10px_0_color-mix(in_srgb,var(--color-navy)_8%,transparent)]',
                                index === features.length - 1 && 'md:col-span-2'
                            )}>
                            <IconImage src={feature.iconSrc} size={18} className='mt-1 size-[18px] self-start' />
                            <div>
                                <Heading as='h3' variant='h4' className='font-medium text-navy-dark'>
                                    {feature.title}
                                </Heading>
                                <Text className='leading-[25.6px]'>{feature.text}</Text>
                            </div>
                        </Reveal>
                    ))}
                </ul>
            </Container>
        </section>
    );
}
