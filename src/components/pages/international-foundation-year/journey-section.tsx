import Image from 'next/image';
import Link from 'next/link';

import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { Text } from '@/components/shared/typography';
import { Button } from '@/components/ui/button';
import { ifyJourney as ifyJourneyFallback } from '@/content/international-foundation-year';
import { getPageSection } from '@/lib/api';

import { SectionIntro } from './section-intro';

/** "Get to where you want to be" – four numbered steps joined by a navy line, then "Apply Now". */
export async function JourneySection() {
    const ifyJourney = await getPageSection('international-foundation-year', 'ifyJourney', ifyJourneyFallback);
    return (
        <section className='bg-surface py-16 lg:pt-[110px] lg:pb-[100px]'>
            <Container className='text-center'>
                <SectionIntro
                    eyebrow={ifyJourney.eyebrow}
                    title={ifyJourney.title}
                    description={ifyJourney.description}
                    titleClassName='mx-auto max-w-[330px]'
                    descriptionClassName='max-w-[500px]'
                />
                <ol className='relative mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:mt-[70px] lg:grid-cols-4 lg:gap-0'>
                    <Reveal
                        as='span'
                        animation='fadeIn'
                        duration='slow'
                        className='absolute top-7 right-[12.5%] left-[12.5%] hidden h-0.5 bg-navy lg:block'
                    />
                    {ifyJourney.steps.map((step, index) => (
                        <Reveal
                            key={step.text}
                            as='li'
                            delay={stagger(index, ifyJourney.steps.length)}
                            className='relative flex flex-col items-center'>
                            <Image src={step.imageSrc} alt={`Step ${index + 1}`} width={58} height={58} />
                            <Text variant='small' className='mt-2.5 max-w-[270px] leading-[21px]'>
                                {step.text}
                            </Text>
                        </Reveal>
                    ))}
                </ol>
                <Reveal className='mt-12'>
                    <Button asChild size='cta' className='px-[30px]'>
                        <Link href={ifyJourney.cta.href}>{ifyJourney.cta.label}</Link>
                    </Button>
                </Reveal>
            </Container>
        </section>
    );
}
