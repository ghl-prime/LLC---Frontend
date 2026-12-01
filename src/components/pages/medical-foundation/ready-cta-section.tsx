import Link from 'next/link';

import { Phone } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { Heading, Text } from '@/components/shared/typography';
import { Button } from '@/components/ui/button';
import { medicalReadyCta } from '@/content/medical-foundation';

/** "Ready To Start Your Medical Journey?": centred heading, lead and two CTAs (coral + navy outline). */
export function ReadyCtaSection() {
    return (
        <section className='bg-surface-review py-20 text-center lg:py-[120px]'>
            <Container>
                <Heading variant='h2'>{medicalReadyCta.title}</Heading>
                <Text variant='lead' className='mx-auto mt-5 max-w-[555px]'>
                    {medicalReadyCta.text}
                </Text>
                <div className='mt-[50px] flex flex-wrap items-center justify-center gap-4'>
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
                </div>
            </Container>
        </section>
    );
}
