import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { IconImage } from '@/components/shared/icon-image';
import { Text } from '@/components/shared/typography';
import { whyChooseMedical as whyChooseMedicalFallback } from '@/content/medical-foundation';
import { getPageSection } from '@/lib/api';
import { cn } from '@/lib/utils';
import type { IconCard } from '@/types';

import { SplitIntro } from './split-intro';

function WhyCard({ card, navy = false }: { card: IconCard; navy?: boolean }) {
    return (
        <div className={cn('rounded-xl border border-line p-7', navy ? 'bg-navy' : 'bg-surface')}>
            <IconImage src={card.iconSrc} size={42} />
            <h3 className={cn('mt-[21px] type-h4', navy ? 'text-white' : 'text-navy')}>{card.title}</h3>
            <Text tone={navy ? 'inherit' : 'muted'} className={cn('mt-3.5', navy && 'text-surface-alt')}>
                {card.description}
            </Text>
        </div>
    );
}

/** "Why Choose LLC": split intro, 2 × 2 white cards and a full-width navy highlight card. */
export async function WhyChooseSection() {
    const whyChooseMedical = await getPageSection('medical-foundation', 'whyChooseMedical', whyChooseMedicalFallback);
    return (
        <section className='bg-surface-review py-20 lg:pt-[120px] lg:pb-[110px]'>
            <Container>
                <SplitIntro
                    eyebrow={whyChooseMedical.eyebrow}
                    title={whyChooseMedical.title}
                    description={whyChooseMedical.description}
                />
                <div className='mt-[50px] grid grid-cols-1 gap-5 md:grid-cols-2'>
                    {whyChooseMedical.items.map((item, index) => (
                        <Reveal key={item.title} delay={stagger(index, 2)} className='grid'>
                            <WhyCard card={item} />
                        </Reveal>
                    ))}
                </div>
                <Reveal className='mt-8'>
                    <WhyCard card={whyChooseMedical.highlight} navy />
                </Reveal>
            </Container>
        </section>
    );
}
