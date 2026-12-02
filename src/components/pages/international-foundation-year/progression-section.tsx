import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { ifyProgression as ifyProgressionFallback } from '@/content/international-foundation-year';
import { getPageSection } from '@/lib/api';

import { SectionIntro } from './section-intro';

/** "University progression" – 3-column list of NCUK University Partners and the conditional disclaimer. */
export async function ProgressionSection() {
    const ifyProgression = await getPageSection(
        'international-foundation-year',
        'ifyProgression',
        ifyProgressionFallback
    );
    return (
        <section className='bg-surface py-16 lg:py-[110px]'>
            <Container>
                <SectionIntro
                    eyebrow={ifyProgression.eyebrow}
                    title={ifyProgression.title}
                    description={ifyProgression.description}
                    descriptionClassName='max-w-[720px]'
                />
                <ul className='mt-10 grid grid-cols-1 gap-x-5 gap-y-3 md:grid-cols-2 lg:mt-[50px] lg:grid-cols-3'>
                    {ifyProgression.universities.map((university, index) => (
                        <Reveal
                            key={university}
                            as='li'
                            distance={20}
                            delay={stagger(index, 3, 0.06)}
                            className='relative rounded-[10px] border border-line bg-surface-strong/35 py-3 pr-4 pl-[34px] type-body leading-[21px] font-medium text-navy-dark before:absolute before:top-[19px] before:left-[15px] before:size-2 before:rounded-full before:bg-coral'>
                            {university}
                        </Reveal>
                    ))}
                </ul>
                <Reveal
                    as='p'
                    className='mt-7 rounded-lg border border-line bg-surface-strong/35 px-[22px] py-[18px] type-small text-ink-muted'>
                    <strong className='font-semibold text-navy-dark'>{ifyProgression.disclaimer.label}</strong>{' '}
                    {ifyProgression.disclaimer.text}
                </Reveal>
            </Container>
        </section>
    );
}
