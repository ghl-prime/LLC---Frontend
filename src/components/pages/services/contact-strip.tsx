import Image from 'next/image';
import Link from 'next/link';

import { ArrowRight } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { type ContactStripItem, contactStrip as contactStripFallback } from '@/content/services';
import { getPageSection } from '@/lib/api';
import { cn } from '@/lib/utils';

function StripLink({ item }: { item: ContactStripItem }) {
    const className = 'type-lead-lg font-semibold break-all text-coral hover:underline';
    if (item.withArrow) {
        return (
            <Link href={item.href} className={cn(className, 'inline-flex items-center gap-1 leading-6 lg:leading-6')}>
                <span>{item.value}</span>
                <ArrowRight className='size-6' strokeWidth={3} aria-hidden='true' />
            </Link>
        );
    }
    return (
        <a href={item.href} className={className}>
            {item.value}
        </a>
    );
}

/** 439px navy-tinted photo band: three centred contact columns split by light hairlines. */
export async function ContactStrip() {
    const contactStrip = await getPageSection('services', 'contactStrip', contactStripFallback);
    return (
        <section className='relative flex items-center overflow-hidden bg-navy py-12 text-white lg:min-h-[439px] lg:py-0'>
            <Image
                src={contactStrip.backdrop.src}
                alt=''
                aria-hidden='true'
                fill
                sizes='100vw'
                className='object-cover object-top'
            />
            <div className='absolute inset-0 bg-navy/93' aria-hidden='true' />
            <Container className='relative grid grid-cols-1 lg:grid-cols-[1fr_417px_1fr]'>
                {contactStrip.items.map((item, index) => (
                    <Reveal
                        key={item.label}
                        delay={stagger(index)}
                        className={cn(
                            'flex flex-col items-center justify-center p-6 text-center',
                            index === 1 && 'border-y border-footer-text lg:border-x lg:border-y-0'
                        )}>
                        <p className='type-lead font-semibold text-white'>{item.label}</p>
                        <div className='mt-6'>
                            <StripLink item={item} />
                        </div>
                        <p className='mt-6 type-body font-semibold text-surface-alt'>{item.caption}</p>
                    </Reveal>
                ))}
            </Container>
        </section>
    );
}
