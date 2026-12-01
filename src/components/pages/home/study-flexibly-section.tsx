import Link from 'next/link';

import { Container } from '@/components/layout/container';
import { Reveal } from '@/components/motion';
import { IconImage } from '@/components/shared/icon-image';
import { Eyebrow, Heading, Text } from '@/components/shared/typography';
import { studyFlexibly } from '@/content/home';

/** Subject list with flag bullets (left) and the LLC intro video with native controls (right). */
export function StudyFlexiblySection() {
    return (
        <section className='bg-surface py-16 lg:py-20'>
            <Container className='grid grid-cols-1 gap-12 lg:grid-cols-[1fr_557px] lg:gap-[46px]'>
                <div>
                    <Reveal animation='zoomIn'>
                        <Eyebrow>{studyFlexibly.eyebrow}</Eyebrow>
                        <Heading variant='h2' tone='ink' className='mt-4 max-w-[440px]'>
                            {studyFlexibly.title}
                        </Heading>
                    </Reveal>
                    <Reveal as='ul' animation='fadeInLeft' className='mt-11 flex flex-col gap-12'>
                        {studyFlexibly.subjects.map((subject) => (
                            <li key={subject}>
                                <Link
                                    href={studyFlexibly.subjectsHref}
                                    className='group flex items-center gap-4 text-ink-muted transition-colors duration-150 hover:text-navy'>
                                    <IconImage src='/images/icons/study-flag.svg' size={40} className='size-10' />
                                    <span className='type-lead-lg'>{subject}</span>
                                </Link>
                            </li>
                        ))}
                    </Reveal>
                </div>

                <div>
                    <Reveal animation='zoomIn'>
                        <Text variant='lead' className='mt-2'>
                            {studyFlexibly.intro}
                        </Text>
                    </Reveal>
                    <Reveal animation='fadeInRight' className='mt-[70px] rounded-xl p-2.5'>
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
