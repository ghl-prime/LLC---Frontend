import Image from 'next/image';

import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { IconImage } from '@/components/shared/icon-image';
import { Heading, Text } from '@/components/shared/typography';
import { ifyStudyLocation as ifyStudyLocationFallback } from '@/content/international-foundation-year';
import { getPageSection } from '@/lib/api';
import { cn } from '@/lib/utils';

import { SectionIntro } from './section-intro';

/** "Where can you study?" – navy-tinted campus photo with four programme facts split by hairlines. */
export async function StudyLocationSection() {
    const ifyStudyLocation = await getPageSection(
        'international-foundation-year',
        'ifyStudyLocation',
        ifyStudyLocationFallback
    );
    const { facts } = ifyStudyLocation;

    return (
        <section className='relative overflow-hidden bg-navy-dark py-16 text-white lg:pt-[110px] lg:pb-[120px]'>
            <Image
                src={ifyStudyLocation.image.src}
                alt={ifyStudyLocation.image.alt}
                fill
                sizes='100vw'
                className='object-cover object-top'
            />
            <div className='absolute inset-0 bg-navy-dark/50' aria-hidden='true' />
            <Container className='relative'>
                <SectionIntro
                    tone='white'
                    eyebrow={ifyStudyLocation.eyebrow}
                    title={ifyStudyLocation.title}
                    description={ifyStudyLocation.description}
                    descriptionClassName='max-w-[830px]'
                />
                <dl className='mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:mt-[34px] lg:grid-cols-4 lg:gap-0 lg:px-2.5'>
                    {facts.map((fact, index) => (
                        <Reveal
                            key={fact.label}
                            delay={stagger(index)}
                            className={cn(
                                'flex flex-col items-center justify-center text-center lg:min-h-[130px]',
                                index < facts.length - 1 && 'lg:border-r lg:border-white/50'
                            )}>
                            <IconImage src={fact.iconSrc} size={25} className='size-[25px] opacity-85' />
                            <dt className='mt-[17px] type-body text-white/80'>{fact.label}</dt>
                            <dd className='mt-[11px]'>
                                <Heading as='p' variant='h4' tone='coral' className='lg:leading-[27.5px]'>
                                    {fact.value}
                                </Heading>
                                {fact.note ? (
                                    <Text variant='label' tone='inherit' className='mt-1 text-white/75'>
                                        {fact.note}
                                    </Text>
                                ) : null}
                            </dd>
                        </Reveal>
                    ))}
                </dl>
            </Container>
        </section>
    );
}
