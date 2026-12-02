import Image from 'next/image';
import Link from 'next/link';

import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { Heading, Text } from '@/components/shared/typography';
import { Button } from '@/components/ui/button';
import { applicationJourney as applicationJourneyFallback } from '@/content/medical-foundation';
import { getPageSection } from '@/lib/api';

import { CenteredIntro } from './centered-intro';

/** "How to Apply": centred intro, five numbered steps joined by a navy line, and a CTA. */
export async function JourneySection() {
    const applicationJourney = await getPageSection(
        'medical-foundation',
        'applicationJourney',
        applicationJourneyFallback
    );
    return (
        <section className='bg-surface py-20 lg:pt-[110px] lg:pb-[100px]'>
            <Container>
                <CenteredIntro
                    eyebrow={applicationJourney.eyebrow}
                    title={applicationJourney.title}
                    description={applicationJourney.description}
                    titleClassName='max-w-[330px]'
                    descriptionClassName='max-w-[498px]'
                />
                <div className='relative mt-[70px] lg:px-2.5'>
                    {/* Connector: badge centre of step 1 → badge centre of step 5 (5 × 212px columns, 20px gaps) */}
                    <Reveal
                        as='span'
                        animation='fadeIn'
                        duration='slow'
                        className='absolute top-[28px] right-[110px] left-[110px] hidden h-0.5 bg-navy lg:block'
                    />
                    <ol className='relative grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5'>
                        {applicationJourney.steps.map((step, index) => (
                            <Reveal
                                key={step.title}
                                as='li'
                                delay={stagger(index, applicationJourney.steps.length)}
                                className='flex flex-col items-center text-center'>
                                <Image
                                    src={step.badge}
                                    alt={`Step ${index + 1}`}
                                    width={58}
                                    height={58}
                                    sizes='58px'
                                    className='size-[58px] rounded-full'
                                />
                                <Heading as='h3' variant='h5' className='mt-2.5 font-extrabold'>
                                    {step.title}
                                </Heading>
                                <Text variant='small' className='mt-4'>
                                    {step.description}
                                </Text>
                            </Reveal>
                        ))}
                    </ol>
                </div>
                <Reveal className='mt-[50px] flex justify-center'>
                    <Button asChild size='cta'>
                        <Link href={applicationJourney.cta.href}>{applicationJourney.cta.label}</Link>
                    </Button>
                </Reveal>
            </Container>
        </section>
    );
}
