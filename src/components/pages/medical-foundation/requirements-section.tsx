import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { IconImage } from '@/components/shared/icon-image';
import { Heading } from '@/components/shared/typography';
import { entryRequirements as entryRequirementsFallback } from '@/content/medical-foundation';
import { getPageSection } from '@/lib/api';

import { SplitIntro } from './split-intro';

/** "Entry Requirements": split intro and three white cards with arrow-bulleted lists. */
export async function RequirementsSection() {
    const entryRequirements = await getPageSection(
        'medical-foundation',
        'entryRequirements',
        entryRequirementsFallback
    );
    return (
        <section className='bg-surface-review py-20 lg:pt-[110px] lg:pb-[100px]'>
            <Container>
                <SplitIntro
                    eyebrow={entryRequirements.eyebrow}
                    title={entryRequirements.title}
                    description={entryRequirements.description}
                />
                <div className='mt-[50px] grid grid-cols-1 gap-5 md:grid-cols-3'>
                    {entryRequirements.groups.map((group, index) => (
                        <Reveal key={group.title} delay={stagger(index, 3)} className='rounded-xl bg-surface p-6.5'>
                            <Heading as='h3' variant='h5' className='font-extrabold'>
                                {group.title}
                            </Heading>
                            <ul className='mt-3.5 flex flex-col gap-3.5'>
                                {group.items.map((item) => (
                                    <li key={item} className='flex items-center gap-2 type-body text-ink-muted'>
                                        <IconImage src={entryRequirements.bulletIcon} size={12} />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </Reveal>
                    ))}
                </div>
            </Container>
        </section>
    );
}
