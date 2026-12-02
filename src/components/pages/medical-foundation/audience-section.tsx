import Image from 'next/image';

import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { IconImage } from '@/components/shared/icon-image';
import { Text } from '@/components/shared/typography';
import { programmeAudience as programmeAudienceFallback } from '@/content/medical-foundation';
import { getPageSection } from '@/lib/api';

import { SplitIntro } from './split-intro';

/** "Programme Overview": split intro, five audience cards (560px) beside the doctors photo (540 × 500). */
export async function AudienceSection() {
    const programmeAudience = await getPageSection(
        'medical-foundation',
        'programmeAudience',
        programmeAudienceFallback
    );
    return (
        <section className='bg-surface pt-20 pb-20 lg:pt-[160px] lg:pb-[150px]'>
            <Container>
                <SplitIntro
                    eyebrow={programmeAudience.eyebrow}
                    title={programmeAudience.title}
                    description={programmeAudience.description}
                />
                <div className='mt-[50px] grid grid-cols-1 gap-10 lg:grid-cols-[560px_540px] lg:gap-[50px]'>
                    <ul className='flex flex-col gap-3.5'>
                        {programmeAudience.items.map((item, index) => (
                            <Reveal
                                key={item.title}
                                as='li'
                                animation='fadeInLeft'
                                delay={stagger(index, undefined, 0.07)}
                                className='flex items-center gap-[15px] rounded-xl bg-surface p-5 shadow-[0_0_10px_0_color-mix(in_srgb,var(--color-navy)_8%,transparent)]'>
                                <IconImage src={item.iconSrc} size={18} />
                                <div>
                                    <h3 className='type-h4 font-medium text-navy'>{item.title}</h3>
                                    <Text>{item.description}</Text>
                                </div>
                            </Reveal>
                        ))}
                    </ul>
                    <div className='relative aspect-[540/500] overflow-hidden rounded-lg lg:mt-2.5 lg:aspect-auto lg:h-[500px]'>
                        <Reveal animation='imageReveal' className='absolute inset-0'>
                            <Image
                                src={programmeAudience.image.src}
                                alt={programmeAudience.image.alt}
                                fill
                                sizes='(min-width: 1024px) 540px, 100vw'
                                className='object-cover'
                            />
                        </Reveal>
                    </div>
                </div>
            </Container>
        </section>
    );
}
