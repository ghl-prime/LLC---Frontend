import Link from 'next/link';

import { Container } from '@/components/layout/container';
import { EyebrowPill, Heading, LlcCrest } from '@/components/shared/typography';
import { careerOpportunity as careerFallback, qualityAssurance as qualityFallback } from '@/content/about-us';
import { getPageSection } from '@/lib/api';

import { AboutVideo } from './about-video';

/** Two partner intake videos side by side, each with its own copy and link. */
export async function AboutIntakesSection() {
    const [career, quality] = await Promise.all([
        getPageSection('about-us', 'careerOpportunity', careerFallback),
        getPageSection('about-us', 'qualityAssurance', qualityFallback)
    ]);

    const cards = [
        {
            key: 'career',
            eyebrow: career.eyebrow,
            title: career.title,
            body: (
                <>
                    {career.textBefore}
                    <Link href={career.link.href} className='font-medium text-navy underline underline-offset-4'>
                        {career.link.label}
                    </Link>
                    {career.textAfter}
                </>
            ),
            video: career.video,
            cta: career.cta
        },
        {
            key: 'quality',
            eyebrow: 'Upcoming Intake',
            title: quality.video.label,
            body: quality.text,
            video: quality.video,
            cta: { label: 'Ask about this intake', href: '/contact' }
        }
    ];

    return (
        <section className='bg-surface py-16 lg:py-24'>
            <Container size='wide'>
                <ul className='grid gap-6 lg:grid-cols-2'>
                    {cards.map((card) => (
                        <li
                            key={card.key}
                            className='grid overflow-hidden rounded-[10px] border border-line bg-white sm:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]'>
                            <AboutVideo video={card.video} className='h-full' />
                            <div className='flex flex-col p-6 sm:p-7'>
                                <EyebrowPill className='mb-4' icon={<LlcCrest />}>
                                    {card.eyebrow}
                                </EyebrowPill>
                                <Heading as='h2' variant='h4' balance>
                                    {card.title}
                                </Heading>
                                <p className='mt-3 line-clamp-6 text-sm leading-relaxed text-ink-muted'>{card.body}</p>
                                <Link
                                    href={card.cta.href}
                                    className='mt-auto inline-flex w-fit items-center pt-5 text-[15px] font-semibold text-coral underline decoration-coral/30 underline-offset-4 transition-colors duration-150 hover:decoration-coral'>
                                    {card.cta.label}
                                </Link>
                            </div>
                        </li>
                    ))}
                </ul>
            </Container>
        </section>
    );
}
