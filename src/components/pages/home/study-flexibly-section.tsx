import Link from 'next/link';

import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { IconImage } from '@/components/shared/icon-image';
import { Eyebrow, Heading, Text } from '@/components/shared/typography';
import { studyFlexibly as studyFlexiblyFallback } from '@/content/home';
import { getPageSection } from '@/lib/api';

/** Subject list with flag bullets (left) and the LLC intro video with native controls (right). */
export async function StudyFlexiblySection() {
    const studyFlexibly = await getPageSection('home', 'studyFlexibly', studyFlexiblyFallback);
    return (
        <section className='bg-surface py-16 lg:py-20'>
            <Container className='grid grid-cols-1 gap-12 lg:grid-cols-[1fr_557px] lg:gap-[46px]'>
                <div>
                    <Reveal>
                        <Eyebrow>{studyFlexibly.eyebrow}</Eyebrow>
                    </Reveal>
                    <Reveal delay={stagger(1)}>
                        <Heading variant='h2' tone='ink' className='mt-4 max-w-[440px]'>
                            {studyFlexibly.title}
                        </Heading>
                    </Reveal>
                    <ul className='mt-11 flex flex-col gap-12'>
                        {studyFlexibly.subjects.map((subject, index) => (
                            <Reveal key={subject} as='li' animation='fadeInLeft' delay={stagger(index)}>
                                <Link
                                    href={studyFlexibly.subjectsHref}
                                    className='group flex items-center gap-4 text-ink-muted transition-colors duration-150 hover:text-navy'>
                                    <IconImage src='/images/icons/study-flag.svg' size={40} className='size-10' />
                                    <span className='type-lead-lg'>{subject}</span>
                                </Link>
                            </Reveal>
                        ))}
                    </ul>
                </div>

                <div>
                    <Reveal delay={stagger(2)}>
                        <Text variant='lead' className='mt-2'>
                            {studyFlexibly.intro}
                        </Text>
                    </Reveal>
                    <Reveal animation='fadeInRight' delay={stagger(2)} className='mt-[70px] rounded-xl p-2.5'>
                        <video
                            className='aspect-square w-full bg-black'
                            src={studyFlexibly.video.src}
                            controls
                            preload='metadata'
                            playsInline
                            aria-label={studyFlexibly.video.title}>
                            <track kind='captions' />
                        </video>
                    </Reveal>
                </div>
            </Container>
        </section>
    );
}
