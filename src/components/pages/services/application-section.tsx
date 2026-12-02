import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { IconImage } from '@/components/shared/icon-image';
import { Heading, Text } from '@/components/shared/typography';
import { applicationSubmission as applicationSubmissionFallback } from '@/content/services';
import { getPageSection } from '@/lib/api';

/** Grey band: 568px square native video (left) beside the "Your Next Step" copy and a navy check list. */
export async function ApplicationSection() {
    const applicationSubmission = await getPageSection(
        'services',
        'applicationSubmission',
        applicationSubmissionFallback
    );
    const { video } = applicationSubmission;
    return (
        <section className='bg-surface-alt py-16 lg:py-20'>
            <Container className='grid grid-cols-1 items-start gap-10 lg:grid-cols-[568px_1fr] lg:gap-12'>
                <Reveal animation='fadeInLeft'>
                    <video
                        className='aspect-square w-full bg-black object-cover'
                        src={video.src}
                        poster={video.poster.src}
                        controls
                        preload='metadata'
                        playsInline
                        aria-label={applicationSubmission.title}>
                        <track kind='captions' />
                    </video>
                </Reveal>

                <div>
                    <Reveal as='p' animation='fadeInRight' className='type-small font-semibold text-coral'>
                        {applicationSubmission.eyebrow}
                    </Reveal>
                    <Reveal animation='fadeInRight' delay={stagger(1)}>
                        <Heading variant='h2' tone='ink' className='lg:max-w-[70%]'>
                            {applicationSubmission.title}
                        </Heading>
                    </Reveal>
                    <Reveal animation='fadeInRight' delay={stagger(2)}>
                        <Text variant='lead-lg' className='mt-5 lg:max-w-[80%]'>
                            {applicationSubmission.description}
                        </Text>
                    </Reveal>

                    <ul className='mt-[31px] flex flex-col gap-4'>
                        {applicationSubmission.items.map((item, index) => (
                            <Reveal
                                key={item}
                                as='li'
                                distance={24}
                                delay={stagger(index, undefined, 0.07)}
                                className='flex items-start gap-[5px]'>
                                <IconImage
                                    src={applicationSubmission.checkIconSrc}
                                    size={20}
                                    className='mt-[7px] size-5 lg:mt-2.5'
                                />
                                <span className='pl-[5px] type-lead-lg text-ink'>{item}</span>
                            </Reveal>
                        ))}
                    </ul>
                </div>
            </Container>
        </section>
    );
}
