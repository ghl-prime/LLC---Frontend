import Link from 'next/link';

import { ArrowRight, CalendarCheck, LayoutGrid } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { IconImage } from '@/components/shared/icon-image';
import { EyebrowPill, Heading, LlcCrest } from '@/components/shared/typography';
import { Button } from '@/components/ui/button';
import { keyServicesDetails as detailsFallback, keyServices as keyServicesFallback } from '@/content/home';
import { getPageSection } from '@/lib/api';

import { RiseIn } from './stats-bento-motion';

/** Where each key service's card links to (matched by title). */
const MORE_HREF: Record<string, string> = {
    'Finding the Right University': '/services#guidance',
    'Course Selection': '/courses',
    'Document Preparation': '/services#documents',
    'Interview Preparation': '/services#interviews',
    'Preparation Classes': '/services#interviews',
    'One-to-One Counselling': '/contact'
};

/** Key services on a solid navy band: eyebrow and title left, intro and two CTAs right, then a grid of service cards. */
export async function KeyServicesSection() {
    const [keyServices, details] = await Promise.all([
        getPageSection('home', 'keyServices', keyServicesFallback),
        getPageSection('home', 'keyServicesDetails', detailsFallback)
    ]);
    const cta = details.cta ?? detailsFallback.cta;

    return (
        <section id='services' aria-labelledby='services-title' className='bg-surface py-16 lg:py-24'>
            <Container size='wide'>
                <div className='section-head grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10'>
                    <RiseIn className='lg:col-span-7'>
                        <EyebrowPill icon={<LlcCrest />}>{keyServices.eyebrow}</EyebrowPill>
                        <Heading
                            id='services-title'
                            variant='h2'
                            tone='navy'
                            balance
                            className='mt-4 lg:text-[40px] lg:leading-[1.15]'>
                            {keyServices.title}
                        </Heading>
                    </RiseIn>
                    <RiseIn delay={0.1} className='flex flex-col gap-5 lg:col-span-5 lg:items-end lg:text-right'>
                        <p className='max-w-[460px] text-[17px] leading-[1.7] text-ink-muted'>
                            {keyServices.description}
                        </p>
                        <div className='flex flex-wrap gap-3 lg:justify-end'>
                            <Button asChild variant='outlineNavy' size='cta'>
                                <Link href='/services'>
                                    <LayoutGrid className='size-4' aria-hidden='true' />
                                    View all services
                                </Link>
                            </Button>
                            <Button asChild variant='primary' size='cta'>
                                <Link href={cta.href}>
                                    <CalendarCheck className='size-4' aria-hidden='true' />
                                    {cta.label}
                                </Link>
                            </Button>
                        </div>
                    </RiseIn>
                </div>
                <RiseIn delay={0.15} className='mt-10 lg:mt-14'>
                    <ul className='grid gap-5 sm:grid-cols-2 lg:grid-cols-3'>
                        {keyServices.items.map((item) => (
                            <li key={item.title} className='group relative flex h-full flex-col rounded-lg bg-navy p-6 transition-colors duration-150 hover:bg-navy-dark sm:p-7'>
                                <IconImage src={item.iconSrc} size={40} className='size-10 brightness-0 invert' />
                                <h3 className='mt-5 font-heading text-[20px] leading-7 font-bold text-white'>
                                    {item.title}
                                </h3>
                                <p className='mt-2 text-[16px] leading-[1.65] text-on-dark-muted'>
                                    {details.descriptions[item.title] ?? item.description}
                                </p>
                                <Link
                                    href={MORE_HREF[item.title] ?? item.href ?? '/services'}
                                    className='mt-auto inline-flex w-fit items-center gap-2 pt-5 text-[15px] font-semibold text-white underline-offset-4 group-hover:underline after:absolute after:inset-0 after:rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'>
                                    Learn more
                                    <span className='sr-only'> about {item.title}</span>
                                    <ArrowRight className='size-4' aria-hidden='true' />
                                </Link>
                            </li>
                        ))}
                    </ul>
                </RiseIn>
            </Container>
        </section>
    );
}
