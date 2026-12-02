import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { ContactInfoCard } from '@/components/shared/contact-info-card';
import { contactCard as contactCardFallback, contactForm as contactFormFallback } from '@/content/contact';
import { contactLines, getPageSection, getSiteConfig, hoursLines } from '@/lib/api';

import { ContactForm } from './contact-form';

/** Live contact row: navy contact card (322px in a 342px column) beside the grey 741px form panel. */
export async function ContactSection() {
    const [site, cardCopy, form] = await Promise.all([
        getSiteConfig(),
        getPageSection('contact', 'contactCard', contactCardFallback),
        getPageSection('contact', 'contactForm', contactFormFallback)
    ]);
    const contactCard = { ...cardCopy, details: contactLines(site), hours: hoursLines(site) };
    return (
        <section className='bg-surface py-14 lg:py-20'>
            <Container>
                <div className='flex flex-col gap-5 lg:flex-row lg:justify-center lg:p-2.5'>
                    <Reveal animation='fadeInLeft' className='lg:w-[342px] lg:shrink-0 lg:p-2.5'>
                        <ContactInfoCard {...contactCard} />
                    </Reveal>
                    <Reveal
                        animation='fadeInRight'
                        delay={stagger(1)}
                        className='rounded-lg bg-surface-alt p-4 sm:p-6 lg:w-[741px]'>
                        <ContactForm copy={form} />
                    </Reveal>
                </div>
            </Container>
        </section>
    );
}
