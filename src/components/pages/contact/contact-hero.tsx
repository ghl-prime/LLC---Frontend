import Image from 'next/image';
import Link from 'next/link';

import { ChevronRight, Phone } from 'lucide-react';

import { BrandGlyph } from '@/components/layout/social-icon';
import { Reveal, stagger } from '@/components/motion';
import { Button } from '@/components/ui/button';
import type { ImageAsset } from '@/types';

interface ContactHeroProps {
    title: string;
    image: ImageAsset;
    lead: string;
    phone: { display: string; href: string };
    whatsappHref: string;
    whatsappLabel: string;
}

/** Full-bleed photo hero with centred copy and the two fastest ways to reach an adviser. */
export function ContactHero({ title, image, lead, phone, whatsappHref, whatsappLabel }: ContactHeroProps) {
    return (
        <section className='relative isolate flex min-h-[520px] items-center justify-center overflow-hidden bg-navy lg:min-h-[600px]'>
            <Image
                src={image.src}
                alt=''
                fill
                priority
                sizes='100vw'
                className='-z-20 object-cover object-[center_35%] motion-safe:animate-hero-zoom'
            />
            {/* Navy wash, deepest behind the centred copy. */}
            <div
                aria-hidden='true'
                className='absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(24,39,90,0.84)_0%,rgba(24,39,90,0.66)_55%,rgba(24,39,90,0.5)_100%)]'
            />

            <div className='mx-auto flex max-w-[760px] flex-col items-center px-5 py-20 text-center'>
                <Reveal animation='fadeIn' duration='fast'>
                    <nav aria-label='Breadcrumb' className='flex items-center gap-1.5 text-sm text-white/70'>
                        <Link href='/' className='transition-colors hover:text-white'>
                            Home
                        </Link>
                        <ChevronRight className='size-3.5' aria-hidden='true' />
                        <span aria-current='page' className='text-white'>
                            {title}
                        </span>
                    </nav>
                </Reveal>
                <Reveal animation='fadeInUp' delay={stagger(1)}>
                    <h1 className='mt-5 font-poppins text-4xl leading-[1.1] font-semibold text-white sm:text-5xl lg:text-[64px]'>
                        {title}
                    </h1>
                </Reveal>
                <Reveal animation='fadeInUp' delay={stagger(2)}>
                    <p className='mx-auto mt-5 max-w-[600px] text-base leading-relaxed text-white/80 lg:text-lg'>
                        {lead}
                    </p>
                </Reveal>
                <Reveal
                    animation='fadeInUp'
                    delay={stagger(3)}
                    className='mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row'>
                    <Button asChild variant='primary' size='cta' className='w-full sm:w-auto'>
                        <a href={phone.href}>
                            <Phone className='size-4' aria-hidden='true' />
                            {phone.display}
                        </a>
                    </Button>
                    <Button asChild variant='outlineOnDark' size='cta' className='w-full sm:w-auto'>
                        <a href={whatsappHref} target='_blank' rel='noopener noreferrer'>
                            <BrandGlyph glyph='whatsapp' className='size-[18px]' />
                            {whatsappLabel}
                        </a>
                    </Button>
                </Reveal>
            </div>
        </section>
    );
}
