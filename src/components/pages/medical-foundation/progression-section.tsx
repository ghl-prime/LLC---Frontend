import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { IconImage } from '@/components/shared/icon-image';
import { Heading, Text } from '@/components/shared/typography';
import { progressionPathways as progressionPathwaysFallback } from '@/content/medical-foundation';
import { getPageSection } from '@/lib/api';

import { SplitIntro } from './split-intro';

/** "Progression Pathways": split intro and a 3 × 2 grid of icon cards (370 × 126). */
export async function ProgressionSection() {
    const progressionPathways = await getPageSection(
        'medical-foundation',
        'progressionPathways',
        progressionPathwaysFallback
    );
    return (
        <section className='bg-surface-review py-20 lg:py-[110px]'>
            <Container>
                <SplitIntro
                    eyebrow={progressionPathways.eyebrow}
                    title={progressionPathways.title}
                    description={progressionPathways.description}
                />
                <ul className='mt-[60px] grid grid-cols-1 gap-[15px] md:grid-cols-2 lg:grid-cols-3 lg:px-2.5'>
                    {progressionPathways.items.map((item, index) => (
                        <Reveal
                            key={item.title}
                            as='li'
                            delay={stagger(index, 3)}
                            className='flex min-h-[126px] items-center gap-[25px] rounded-lg bg-surface p-6 shadow-[0_0_10px_0_color-mix(in_srgb,var(--color-navy)_8%,transparent)]'>
                            <IconImage src={item.iconSrc} size={42} />
                            <div className='self-start'>
                                <Heading as='h3' variant='h4'>
                                    {item.title}
                                </Heading>
                                <Text className='mt-[11px] leading-5'>{item.description}</Text>
                            </div>
                        </Reveal>
                    ))}
                </ul>
            </Container>
        </section>
    );
}
