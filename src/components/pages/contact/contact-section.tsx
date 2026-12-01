import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { ContactInfoCard } from '@/components/shared/contact-info-card';
import { contactCard } from '@/content/contact';

import { ContactForm } from './contact-form';

/** Live contact row: navy contact card (322px in a 342px column) beside the grey 741px form panel. */
export function ContactSection() {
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
                        <ContactForm />
                    </Reveal>
                </div>
            </Container>
        </section>
    );
}
