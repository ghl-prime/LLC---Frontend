import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { IconImage } from '@/components/shared/icon-image';
import { Heading } from '@/components/shared/typography';
import { ifyRequirements as ifyRequirementsFallback } from '@/content/international-foundation-year';
import { getPageSection } from '@/lib/api';

import { SectionIntro } from './section-intro';

/** "Entry requirements" – split header and three white cards with arrow lists. */
export async function RequirementsSection() {
    const ifyRequirements = await getPageSection(
        'international-foundation-year',
        'ifyRequirements',
        ifyRequirementsFallback
    );
    return (
        <section className='bg-surface-strong/35 py-16 lg:pt-[110px] lg:pb-[100px]'>
            <Container>
                <SectionIntro
                    layout='split'
                    eyebrow={ifyRequirements.eyebrow}
                    title={ifyRequirements.title}
                    description={ifyRequirements.description}
                    className='lg:px-2.5'
                />
                <ul className='mt-10 grid grid-cols-1 gap-5 md:grid-cols-3 lg:mt-[50px]'>
                    {ifyRequirements.groups.map((group, index) => (
                        <Reveal
                            key={group.title}
                            as='li'
                            delay={stagger(index, 3)}
                            className='rounded-[14px] bg-surface p-[26px] lg:min-h-[300px]'>
                            <Heading
                                as='h3'
                                variant='h5'
                                className='font-extrabold text-navy-dark lg:leading-[21.25px]'>
                                {group.title}
                            </Heading>
                            <ul className='mt-3.5 flex flex-col gap-3.5'>
                                {group.items.map((item) => (
                                    <li key={item} className='flex gap-2 type-body text-ink-muted'>
                                        <IconImage
                                            src={ifyRequirements.arrowIconSrc}
                                            size={12}
                                            className='mt-1.5 size-3 self-start'
                                        />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </Reveal>
                    ))}
                </ul>
            </Container>
        </section>
    );
}
