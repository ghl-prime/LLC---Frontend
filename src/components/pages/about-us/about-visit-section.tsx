import Link from 'next/link';

import { Building2, Check, Mail, MapPin, Phone } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { Eyebrow, Heading } from '@/components/shared/typography';
import { Button } from '@/components/ui/button';
import { aboutVisit as visitFallback } from '@/content/about-us';
import { getPageSection } from '@/lib/api';
import { siteConfig } from '@/lib/site-config';

/** Visit us: invitation on the left, a white office card (address, phone, email, what to expect) on the right. */
export async function AboutVisitSection() {
    const visit = await getPageSection('about-us', 'aboutVisit', visitFallback);
    const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteConfig.address)}`;

    return (
        <section className='bg-navy-dark py-16 text-white lg:py-24'>
            <Container size='wide' className='grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16'>
                <div className='lg:col-span-7'>
                    <Eyebrow className='mb-4 inline-flex w-fit items-center gap-2 rounded-[5px] bg-white px-3 py-1.5 text-navy'>
                        <Building2 className='size-4' aria-hidden='true' />
                        {visit.eyebrow}
                    </Eyebrow>
                    <Heading as='h2' variant='h2' tone='white' balance className='lg:text-[40px] lg:leading-[1.15]'>
                        {visit.title}
                    </Heading>
                    <p className='mt-4 max-w-[34rem] text-[15px] leading-relaxed text-pretty text-white/75'>
                        {visit.description}
                    </p>
                    <div className='mt-8 flex flex-wrap gap-3'>
                        <Button asChild variant='primaryOnDark'>
                            <Link href={visit.primaryCta.href}>{visit.primaryCta.label}</Link>
                        </Button>
                        <Button
                            asChild
                            variant='outline'
                            className='border-white/30 bg-transparent text-white hover:bg-white hover:text-navy'>
                            <Link href={visit.secondaryCta.href}>{visit.secondaryCta.label}</Link>
                        </Button>
                    </div>
                </div>

                <address className='rounded-[10px] bg-white p-6 text-navy not-italic sm:p-7 lg:col-span-5'>
                    <p className='font-heading text-lg font-semibold'>{visit.cardTitle}</p>
                    <ul className='mt-4 grid gap-3 text-sm'>
                        <li>
                            <a
                                href={directions}
                                target='_blank'
                                rel='noopener noreferrer'
                                className='flex items-start gap-3 hover:text-coral'>
                                <MapPin className='mt-0.5 size-4 shrink-0 text-coral' aria-hidden='true' />
                                {siteConfig.address}
                            </a>
                        </li>
                        <li>
                            <a href={siteConfig.phone.href} className='flex items-center gap-3 hover:text-coral'>
                                <Phone className='size-4 shrink-0 text-coral' aria-hidden='true' />
                                {siteConfig.phone.display}
                            </a>
                        </li>
                        <li>
                            <a href={`mailto:${siteConfig.email}`} className='flex items-center gap-3 hover:text-coral'>
                                <Mail className='size-4 shrink-0 text-coral' aria-hidden='true' />
                                {siteConfig.email}
                            </a>
                        </li>
                    </ul>
                    <ul className='mt-5 grid gap-2.5 border-t border-line pt-5'>
                        {visit.offers.map((offer) => (
                            <li key={offer} className='flex items-center gap-2.5 text-sm text-ink'>
                                <span className='flex size-5 items-center justify-center rounded-full bg-success-soft text-success'>
                                    <Check className='size-3' strokeWidth={3} aria-hidden='true' />
                                </span>
                                {offer}
                            </li>
                        ))}
                    </ul>
                </address>
            </Container>
        </section>
    );
}
