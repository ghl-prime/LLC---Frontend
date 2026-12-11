import Link from 'next/link';

import { CalendarCheck, LayoutGrid } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { EyebrowPill, Heading, LlcCrest } from '@/components/shared/typography';
import { Button } from '@/components/ui/button';
import { keyServicesDetails as detailsFallback, keyServices as keyServicesFallback } from '@/content/home';
import {
    applicationSubmission as applicationFallback,
    documentVerification as documentsFallback,
    mockInterviews as interviewsFallback,
    servicesIntro as introFallback
} from '@/content/services';
import { getPageSection } from '@/lib/api';

import { KeyServicesStage, type ServicePoint, type StageService } from './key-services-stage';
import { RiseIn } from './stats-bento-motion';

interface ServiceDetail {
    lead: string;
    points: ServicePoint[];
    image?: { src: string; alt: string };
    moreHref: string;
}

/**
 * Key services on a solid navy band: eyebrow and title left, intro and two CTAs right-aligned, then the service list
 * driving a detail panel filled with the real content of the Services page for that service.
 */
export async function KeyServicesSection() {
    const [keyServices, details, intro, application, documents, interviews] = await Promise.all([
        getPageSection('home', 'keyServices', keyServicesFallback),
        getPageSection('home', 'keyServicesDetails', detailsFallback),
        getPageSection('services', 'servicesIntro', introFallback),
        getPageSection('services', 'applicationSubmission', applicationFallback),
        getPageSection('services', 'documentVerification', documentsFallback),
        getPageSection('services', 'mockInterviews', interviewsFallback)
    ]);
    const cta = details.cta ?? detailsFallback.cta;
    const interviewPoints = interviews.items.map((item) => ({ title: item.title, text: item.description }));
    const testGuidance = interviewPoints.filter((point) => /test/i.test(point.title));

    /** Services page content per key service (matched by title). */
    const byTitle: Record<string, ServiceDetail> = {
        'Finding the Right University': {
            lead: intro.text,
            points: application.items.map((title) => ({ title })),
            image: intro.image,
            moreHref: '/services#guidance'
        },
        'Course Selection': {
            lead: details.descriptions['Course Selection'] ?? '',
            points: intro.features.slice(0, 1).map((item) => ({ title: item.title, text: item.description })),
            image: {
                src: '/images/services/hero-advice.webp',
                alt: 'An LLC adviser talking a student through options'
            },
            moreHref: '/courses'
        },
        'Document Preparation': {
            lead: documents.description,
            points: documents.items.map((item) => ({ title: item.title, text: item.description })),
            image: { src: '/images/services/application-video.webp', alt: 'Application submission preview' },
            moreHref: '/services#documents'
        },
        'Interview Preparation': {
            lead: interviews.description,
            points: interviewPoints,
            image: interviews.items.find((item) => /mock/i.test(item.title))?.image,
            moreHref: '/services#interviews'
        },
        'Preparation Classes': {
            lead: details.descriptions['Preparation Classes'] ?? '',
            points: testGuidance.length > 0 ? testGuidance : interviewPoints,
            image: interviews.items.find((item) => /test/i.test(item.title))?.image,
            moreHref: '/services#interviews'
        },
        'One-to-One Counselling': {
            lead: details.descriptions['One-to-One Counselling'] ?? '',
            points: intro.features.map((item) => ({ title: item.title, text: item.description })),
            image: { src: '/images/home/advisors.webp', alt: 'London Language Club education advisors' },
            moreHref: '/contact'
        }
    };

    const services: StageService[] = keyServices.items.map((item) => {
        const detail = byTitle[item.title];
        return {
            title: item.title,
            summary: item.description,
            iconSrc: item.iconSrc,
            lead: detail?.lead || details.descriptions[item.title] || item.description,
            points: detail?.points ?? [],
            image: detail?.image,
            moreHref: detail?.moreHref ?? item.href ?? '/services'
        };
    });

    return (
        <section id='services' aria-labelledby='services-title' className='bg-navy py-16 lg:py-24'>
            <Container size='wide'>
                <div className='grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10'>
                    <RiseIn className='lg:col-span-7'>
                        <EyebrowPill icon={<LlcCrest />}>{keyServices.eyebrow}</EyebrowPill>
                        <Heading
                            id='services-title'
                            variant='h2'
                            tone='white'
                            balance
                            className='mt-4 lg:text-[40px] lg:leading-[1.15]'>
                            {keyServices.title}
                        </Heading>
                    </RiseIn>
                    <RiseIn delay={0.1} className='flex flex-col gap-5 lg:col-span-5 lg:items-end lg:text-right'>
                        <p className='max-w-[460px] text-[17px] leading-[1.7] text-on-dark-muted'>
                            {keyServices.description}
                        </p>
                        <div className='flex flex-wrap gap-3 lg:justify-end'>
                            <Button asChild variant='outlineOnDark' size='cta'>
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
                    <KeyServicesStage services={services} bookHref={cta.href} />
                </RiseIn>
            </Container>
        </section>
    );
}
