import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { IconImage } from '@/components/shared/icon-image';
import { Heading, Text } from '@/components/shared/typography';
import { ifyBenefits as ifyBenefitsFallback } from '@/content/international-foundation-year';
import { getPageSection } from '@/lib/api';

import { SectionIntro } from './section-intro';

/** "Key benefits" – 2-column grid of bordered icon cards plus a full-width navy "98%" highlight card. */
export async function BenefitsSection() {
    const ifyBenefits = await getPageSection('international-foundation-year', 'ifyBenefits', ifyBenefitsFallback);
    const { highlight } = ifyBenefits;

    return (
        <section className='bg-surface-strong/35 py-16 lg:pt-[120px] lg:pb-[110px]'>
            <Container>
                <SectionIntro
                    layout='split'
                    eyebrow={ifyBenefits.eyebrow}
                    title={ifyBenefits.title}
                    description={ifyBenefits.description}
                    className='lg:px-2.5'
                />
                <ul className='mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-[49px]'>
                    {ifyBenefits.items.map((item, index) => (
                        <Reveal
                            key={item.text}
                            as='li'
                            delay={stagger(index, 2)}
                            className='rounded-[14px] border border-line bg-surface p-7 lg:nth-[-n+4]:min-h-[197px]'>
                            <IconImage src={item.iconSrc} size={42} className='size-[42px]' />
                            <Text tone='navy' className='mt-5 text-navy-dark'>
                                {item.text}
                            </Text>
                        </Reveal>
                    ))}
                </ul>
                <Reveal className='mt-8 rounded-[14px] border border-line bg-navy p-7'>
                    <IconImage src={highlight.iconSrc} size={42} className='size-[42px]' />
                    <Heading as='h3' variant='h4' tone='white' className='mt-5'>
                        {highlight.title}
                    </Heading>
                    <Text tone='inherit' className='mt-[15px] text-surface-alt'>
                        {highlight.text}
                    </Text>
                </Reveal>
            </Container>
        </section>
    );
}
