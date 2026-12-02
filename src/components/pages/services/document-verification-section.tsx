import Image from 'next/image';

import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { Heading, Text } from '@/components/shared/typography';
import { documentVerification as documentVerificationFallback } from '@/content/services';
import { getPageSection } from '@/lib/api';

/** Centred header (Poppins coral eyebrow) over four grey cards: icon, navy title, hairline, grey copy. */
export async function DocumentVerificationSection() {
    const documentVerification = await getPageSection('services', 'documentVerification', documentVerificationFallback);
    return (
        <section className='bg-surface py-16 lg:py-20'>
            <Container>
                <div className='text-center'>
                    <Reveal as='p' className='type-body-alt font-semibold text-coral'>
                        {documentVerification.eyebrow}
                    </Reveal>
                    <Reveal delay={stagger(1)}>
                        <Heading variant='h2' tone='ink' className='mt-4'>
                            {documentVerification.title}
                        </Heading>
                    </Reveal>
                    <Reveal delay={stagger(2)}>
                        <Text className='mx-auto mt-4 max-w-[585px]'>{documentVerification.description}</Text>
                    </Reveal>
                </div>

                <div className='mt-[23px] grid grid-cols-1 gap-[30px] sm:grid-cols-2 lg:grid-cols-4 lg:gap-[31px]'>
                    {documentVerification.items.map((item, index) => (
                        <Reveal
                            key={item.title}
                            delay={stagger(index, documentVerification.items.length)}
                            className='rounded-lg bg-surface-soft p-6'>
                            <Image
                                src={item.iconSrc}
                                alt=''
                                aria-hidden='true'
                                width={item.iconWidth}
                                height={item.iconHeight}
                                unoptimized
                                className='shrink-0 object-contain'
                            />
                            <Heading as='h3' variant='h3' tone='navy' className='mt-4 leading-[31.2px]'>
                                {item.title}
                            </Heading>
                            <Text className='mt-6 border-t border-footer-text pt-3'>{item.description}</Text>
                        </Reveal>
                    ))}
                </div>
            </Container>
        </section>
    );
}
