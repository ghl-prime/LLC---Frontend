import type { ReactNode } from 'react';

import { Clock, Mail, MapPin, Navigation, Phone, Star } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { BrandGlyph } from '@/components/layout/social-icon';
import { Reveal, stagger } from '@/components/motion';
import type { contactIntro } from '@/content/contact';
import { contactCard as contactCardFallback, contactForm as contactFormFallback } from '@/content/contact';
import { getPageSection, getSiteConfig } from '@/lib/api';

import { ContactForm } from './contact-form';
import { OpenStatus } from './open-status';

interface Channel {
    label: string;
    value: string;
    href: string;
    external?: boolean;
    icon: ReactNode;
    tone: string;
}

/** Contact channels + hours on the left, the form panel on the right, the office map underneath. */
export async function ContactSection({ intro }: { intro: typeof contactIntro }) {
    const [site, card, form] = await Promise.all([
        getSiteConfig(),
        getPageSection('contact', 'contactCard', contactCardFallback),
        getPageSection('contact', 'contactForm', contactFormFallback)
    ]);
    const mapsQuery = encodeURIComponent(site.address);
    const channels: Channel[] = [
        {
            label: 'Call us',
            value: site.phone.display,
            href: site.phone.href,
            icon: <Phone className='size-[18px]' strokeWidth={2.2} />,
            tone: 'bg-navy-soft text-navy group-hover:bg-navy group-hover:text-white'
        },
        {
            label: 'WhatsApp',
            value: site.whatsapp.display,
            href: site.whatsapp.href,
            external: true,
            icon: <BrandGlyph glyph='whatsapp' className='size-[18px]' />,
            tone: 'bg-success-soft text-success group-hover:bg-whatsapp group-hover:text-white'
        },
        {
            label: 'Email',
            value: site.email,
            href: `mailto:${site.email}`,
            icon: <Mail className='size-[18px]' strokeWidth={2.2} />,
            tone: 'bg-coral-soft text-coral group-hover:bg-coral group-hover:text-white'
        }
    ];

    return (
        <section className='bg-surface-soft py-16 lg:py-24'>
            <Container>
                <div className='grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,400px)_minmax(0,1fr)] lg:gap-8'>
                    <Reveal animation='fadeInUp' className='flex flex-col gap-6'>
                        <h2 className='font-poppins text-xl font-semibold text-ink'>{intro.channelsTitle}</h2>
                        <ul className='flex flex-col gap-3'>
                            {channels.map((channel) => (
                                <li key={channel.label}>
                                    <a
                                        href={channel.href}
                                        {...(channel.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                        className='group flex items-center gap-4 rounded-[5px] border border-line bg-surface p-4 transition-all duration-300 ease-card hover:border-navy/30'>
                                        <span
                                            className={`flex size-11 shrink-0 items-center justify-center rounded-[5px] transition-colors duration-300 ${channel.tone}`}>
                                            {channel.icon}
                                        </span>
                                        <span className='min-w-0 flex-1'>
                                            <span className='block text-[13px] text-ink-muted'>{channel.label}</span>
                                            <span className='mt-0.5 block truncate font-poppins text-[15px] font-medium text-ink'>
                                                {channel.value}
                                            </span>
                                        </span>
                                    </a>
                                </li>
                            ))}
                        </ul>

                        <div className='rounded-[5px] border border-line bg-surface p-5'>
                            <div className='flex items-center justify-between gap-3'>
                                <p className='flex items-center gap-2 font-poppins text-[15px] font-medium text-ink'>
                                    <Clock className='size-[18px] text-navy' strokeWidth={2.2} aria-hidden='true' />
                                    {card.hoursTitle}
                                </p>
                                {site.businessHours[0] ? <OpenStatus hours={site.businessHours[0]} /> : null}
                            </div>
                            <ul className='mt-3 space-y-1 pl-[26px] text-sm text-ink-muted'>
                                {site.businessHours.map((line) => (
                                    <li key={line}>{line}</li>
                                ))}
                            </ul>
                        </div>

                        <a
                            href={site.googleReviews.url}
                            target='_blank'
                            rel='noopener noreferrer'
                            className='group flex items-center gap-4 rounded-[5px] bg-navy p-5 text-white transition-colors duration-300 hover:bg-navy-dark'>
                            <span className='font-poppins text-3xl font-semibold'>{site.googleReviews.rating}</span>
                            <span className='flex-1'>
                                <span className='flex gap-0.5 text-star' aria-hidden='true'>
                                    {Array.from({ length: 5 }, (_, i) => (
                                        <Star key={i} className='size-4 fill-current' />
                                    ))}
                                </span>
                                <span className='mt-1 block text-sm text-white/70'>{site.googleReviews.count}</span>
                            </span>
                        </a>
                    </Reveal>

                    <Reveal
                        animation='fadeInUp'
                        delay={stagger(2)}
                        className='rounded-[5px] border border-line bg-surface p-6 shadow-[0_24px_60px_-28px_rgba(32,50,106,0.25)] sm:p-8 lg:p-10'>
                        <h2 className='font-poppins text-2xl font-semibold text-ink'>{intro.formTitle}</h2>
                        <p className='mt-2 text-sm text-ink-muted'>{intro.formLead}</p>
                        <div className='mt-8'>
                            <ContactForm copy={form} />
                        </div>
                    </Reveal>
                </div>

                <Reveal animation='fadeInUp' className='mt-6 lg:mt-8'>
                    <div className='relative overflow-hidden rounded-[5px] border border-line bg-surface'>
                        <iframe
                            title={`Map of ${site.name}`}
                            src={`https://www.google.com/maps?q=${mapsQuery}&output=embed`}
                            loading='lazy'
                            referrerPolicy='no-referrer-when-downgrade'
                            className='block h-[320px] w-full border-0 grayscale-[35%] lg:h-[420px]'
                        />
                        <div className='flex flex-col gap-4 border-t border-line p-5 sm:flex-row sm:items-center sm:justify-between lg:absolute lg:top-6 lg:left-6 lg:max-w-[360px] lg:flex-col lg:items-start lg:rounded-[5px] lg:border lg:bg-surface lg:shadow-[0_16px_40px_-16px_rgba(0,0,0,0.3)]'>
                            <div className='flex gap-3'>
                                <span className='flex size-10 shrink-0 items-center justify-center rounded-[5px] bg-navy text-white'>
                                    <MapPin className='size-[18px]' strokeWidth={2.2} aria-hidden='true' />
                                </span>
                                <div>
                                    <p className='font-poppins text-[15px] font-medium text-ink'>{intro.visitTitle}</p>
                                    <address className='mt-1 text-sm leading-relaxed text-ink-muted not-italic'>
                                        {site.address}
                                    </address>
                                </div>
                            </div>
                            <a
                                href={`https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`}
                                target='_blank'
                                rel='noopener noreferrer'
                                className='inline-flex h-11 items-center gap-2.5 rounded-[5px] bg-navy px-5 text-sm font-medium text-white transition-[background-color,transform] duration-300 ease-card hover:bg-coral active:scale-[0.98]'>
                                <Navigation className='size-4' strokeWidth={2.2} aria-hidden='true' />
                                {intro.directionsLabel}
                            </a>
                        </div>
                    </div>
                </Reveal>
            </Container>
        </section>
    );
}
