import Image from 'next/image';
import Link from 'next/link';

import { ChevronRight, Phone } from 'lucide-react';

import { BrandGlyph } from '@/components/layout/social-icon';
import { Reveal, stagger } from '@/components/motion';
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
                    <a
                        href={phone.href}
                        className='group inline-flex h-[52px] w-full items-center justify-center gap-3 rounded-[5px] bg-white pr-6 pl-2 font-medium text-navy shadow-[0_12px_32px_-12px_rgba(0,0,0,0.45)] transition-[background-color,color,box-shadow,transform] duration-300 ease-card hover:bg-coral hover:text-white hover:shadow-[0_10px_30px_-10px_rgba(255,101,117,0.7)] active:scale-[0.98] sm:w-auto'>
                        <span className='flex size-9 items-center justify-center rounded-[4px] bg-coral text-white transition-colors duration-300 group-hover:bg-navy'>
                            <Phone className='size-4' strokeWidth={2.2} aria-hidden='true' />
                        </span>
                        {phone.display}
                    </a>
                    <a
                        href={whatsappHref}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='group inline-flex h-[52px] w-full items-center justify-center gap-3 rounded-[5px] border border-white/30 bg-white/10 pr-6 pl-2 font-medium text-white backdrop-blur-md transition-[background-color,border-color,transform] duration-300 ease-card hover:border-whatsapp hover:bg-whatsapp active:scale-[0.98] sm:w-auto'>
                        <span className='flex size-9 items-center justify-center rounded-[4px] bg-whatsapp text-white transition-colors duration-300 group-hover:bg-navy'>
                            <BrandGlyph glyph='whatsapp' className='size-[18px]' />
                        </span>
                        {whatsappLabel}
                    </a>
                </Reveal>
            </div>
        </section>
    );
}
