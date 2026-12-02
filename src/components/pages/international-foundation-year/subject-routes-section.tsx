import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { Heading, Text } from '@/components/shared/typography';
import { ifySubjectRoutes as ifySubjectRoutesFallback } from '@/content/international-foundation-year';
import { getPageSection } from '@/lib/api';
import { cn } from '@/lib/utils';

import { SectionIntro } from './section-intro';

/**
 * Live staggered module grid: each row of three is 3fr/2fr/2fr wide, with the wide card alternating between the
 * first and second slot (rows 1 & 3 start wide, rows 2 & 4 have it in the middle).
 */
function isWide(index: number) {
    const row = Math.floor(index / 3);
    return index % 3 === (row % 2 === 0 ? 0 : 1);
}

/** "Choose your subject route" – two navy core-module cards and the 12 white subject-module cards. */
export async function SubjectRoutesSection() {
    const ifySubjectRoutes = await getPageSection(
        'international-foundation-year',
        'ifySubjectRoutes',
        ifySubjectRoutesFallback
    );
    return (
        <section className='bg-surface-alt py-16 lg:pt-[120px] lg:pb-[121px]'>
            <Container>
                <SectionIntro
                    eyebrow={ifySubjectRoutes.eyebrow}
                    title={ifySubjectRoutes.title}
                    description={ifySubjectRoutes.description}
                    descriptionClassName='max-w-[900px]'
                />
                <div className='mt-12 lg:mt-[68px] lg:px-2.5'>
                    <ul className='grid grid-cols-1 gap-5 md:grid-cols-2'>
                        {ifySubjectRoutes.coreModules.map((module, index) => (
                            <Reveal
                                key={module.title}
                                as='li'
                                delay={stagger(index, 2)}
                                className='rounded-[14px] bg-navy-dark p-[26px]'>
                                <Text tone='coral' className='tracking-[0.5px] uppercase'>
                                    {module.label}
                                </Text>
                                <Heading as='h3' variant='h4' tone='white' className='mt-[11px] leading-[25px]'>
                                    {module.title}
                                </Heading>
                                <Text tone='inherit' className='mt-[18px] leading-[24.8px] text-surface-strong'>
                                    {module.description}
                                </Text>
                            </Reveal>
                        ))}
                    </ul>
                    <ul className='mt-5 grid grid-cols-2 gap-5 lg:mr-[15px] lg:grid-cols-7'>
                        {ifySubjectRoutes.subjectModules.map((module, index) => (
                            <Reveal
                                key={module.title}
                                as='li'
                                delay={stagger(index, 3, 0.07)}
                                className={cn(
                                    'rounded-[14px] bg-surface p-[26px] lg:min-h-[121px]',
                                    isWide(index) ? 'lg:col-span-3' : 'lg:col-span-2'
                                )}>
                                <Text tone='inherit' className='tracking-[0.5px] text-navy-dark uppercase'>
                                    {module.label}
                                </Text>
                                <Heading as='h3' variant='h4' className='mt-[11px] leading-[25px] text-navy-dark'>
                                    {module.title}
                                </Heading>
                            </Reveal>
                        ))}
                    </ul>
                </div>
            </Container>
        </section>
    );
}
