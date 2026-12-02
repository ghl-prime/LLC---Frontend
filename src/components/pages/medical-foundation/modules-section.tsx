import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { Heading, Text } from '@/components/shared/typography';
import { coreModules as coreModulesFallback } from '@/content/medical-foundation';
import { getPageSection } from '@/lib/api';
import { cn } from '@/lib/utils';

import { CenteredIntro } from './centered-intro';

/** Live grid alternates wide (467px) and narrow (308px) cards: W N N / N W N / W. */
const WIDE_MODULES = new Set([0, 4, 6]);

export async function ModulesSection() {
    const coreModules = await getPageSection('medical-foundation', 'coreModules', coreModulesFallback);
    return (
        <section className='bg-surface-alt py-20 lg:py-[120px]'>
            <Container>
                <CenteredIntro
                    eyebrow={coreModules.eyebrow}
                    title={coreModules.title}
                    description={coreModules.description}
                    descriptionClassName='max-w-[708px]'
                />
                <ol className='mt-[68px] grid grid-cols-1 gap-5 md:grid-cols-2 lg:flex lg:flex-wrap lg:px-2.5'>
                    {coreModules.items.map((module, index) => (
                        <Reveal
                            key={module.code}
                            as='li'
                            delay={stagger(index, 3)}
                            className={cn(
                                'rounded-xl bg-surface p-6.5',
                                WIDE_MODULES.has(index) ? 'lg:basis-[41%]' : 'lg:basis-[27%]'
                            )}>
                            <Text as='span' tone='navy' className='block tracking-[0.5px] uppercase'>
                                {module.code}
                            </Text>
                            <Heading as='h3' variant='h4' className='mt-2.5'>
                                {module.title}
                            </Heading>
                            <Text className='mt-[18px]'>{module.description}</Text>
                        </Reveal>
                    ))}
                </ol>
            </Container>
        </section>
    );
}
