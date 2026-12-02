import Link from 'next/link';

import { Phone } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { Heading, Text } from '@/components/shared/typography';
import { Button } from '@/components/ui/button';
import { medicalReadyCta as medicalReadyCtaFallback } from '@/content/medical-foundation';
import { getPageSection } from '@/lib/api';

/** "Ready To Start Your Medical Journey?": centred heading, lead and two CTAs (coral + navy outline). */
export async function ReadyCtaSection() {
    const medicalReadyCta = await getPageSection('medical-foundation', 'medicalReadyCta', medicalReadyCtaFallback);
    return (
        <section className='bg-surface-review py-20 text-center lg:py-[120px]'>
            <Container>
                <Reveal>
                    <Heading variant='h2'>{medicalReadyCta.title}</Heading>
                </Reveal>
                <Reveal delay={stagger(1)}>
                    <Text variant='lead' className='mx-auto mt-5 max-w-[555px]'>
                        {medicalReadyCta.text}
                    </Text>
                </Reveal>
                <Reveal delay={stagger(2)} className='mt-[50px] flex flex-wrap items-center justify-center gap-4'>
                    <Button asChild size='cta'>
                        <Link href={medicalReadyCta.primary.href}>{medicalReadyCta.primary.label}</Link>
                    </Button>
                    <Button
                        asChild
                        variant='outline'
                        size='cta'
                        className='border-navy bg-transparent hover:bg-navy hover:text-white'>
                        <a href={medicalReadyCta.phone.href}>
                            <Phone className='size-4 fill-current' aria-hidden='true' />
                            {medicalReadyCta.phone.label}
                        </a>
                    </Button>
                </Reveal>
            </Container>
        </section>
    );
}
