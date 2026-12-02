import Image from 'next/image';

import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { partnerSchools as partnerSchoolsFallback } from '@/content/medical-foundation';
import { getPageSection } from '@/lib/api';

import { CenteredIntro } from './centered-intro';

/** "Progression Universities": centred intro and a 6-per-row logo grid (152px logos spread across 1160px). */
export async function PartnersSection() {
    const partnerSchools = await getPageSection('medical-foundation', 'partnerSchools', partnerSchoolsFallback);
    return (
        <section className='bg-surface py-20 lg:pt-[110px] lg:pb-[100px]'>
            <Container>
                <CenteredIntro
                    eyebrow={partnerSchools.eyebrow}
                    title={partnerSchools.title}
                    description={partnerSchools.description}
                    titleClassName='max-w-[360px]'
                    descriptionClassName='max-w-[710px]'
                />
                <ul className='mt-10 grid grid-cols-2 items-center justify-items-center gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-[repeat(6,152px)] lg:justify-between lg:gap-y-[52px]'>
                    {partnerSchools.logos.map((logo, index) => (
                        <Reveal
                            key={logo.src}
                            as='li'
                            distance={24}
                            delay={stagger(index, 6, 0.06)}
                            className='w-[152px]'>
                            <Image
                                src={logo.src}
                                alt={logo.alt}
                                width={logo.width}
                                height={logo.height}
                                sizes='152px'
                                className='h-auto w-full'
                            />
                        </Reveal>
                    ))}
                </ul>
            </Container>
        </section>
    );
}
