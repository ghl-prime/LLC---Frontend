import Image from 'next/image';
import Link from 'next/link';

import { ArrowRight } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { Heading } from '@/components/shared/typography';
import { Button } from '@/components/ui/button';
import { whyChooseBanner as whyChooseBannerFallback } from '@/content/home';
import { getPageSection } from '@/lib/api';

/** 600px graduate photo band with navy overlay and centred white copy. */
export async function WhyChooseBanner() {
    const whyChooseBanner = await getPageSection('home', 'whyChooseBanner', whyChooseBannerFallback);
    return (
        <section className='relative flex min-h-[520px] items-center overflow-hidden bg-navy py-20 text-white lg:min-h-[600px]'>
            <Image
                src={whyChooseBanner.image.src}
                alt={whyChooseBanner.image.alt}
                fill
                sizes='100vw'
                className='object-cover object-top'
            />
            <div className='absolute inset-0 bg-navy/75' aria-hidden='true' />
            <Container className='relative flex flex-col items-center text-center'>
                <Reveal>
                    <Heading variant='h2' tone='white'>
                        {whyChooseBanner.title}
                    </Heading>
                </Reveal>
                <Reveal as='p' delay={stagger(1)} className='mt-6 max-w-[1000px] type-lead-md text-white'>
                    {whyChooseBanner.textBefore}
                    <Link href={whyChooseBanner.link.href} className='text-link hover:underline'>
                        {whyChooseBanner.link.label}
                    </Link>
                    {whyChooseBanner.textAfter}
                </Reveal>
                <Reveal delay={stagger(2)} className='mt-12'>
                    <Button asChild size='cta' variant='primaryOnDark'>
                        <Link href={whyChooseBanner.cta.href}>
                            {whyChooseBanner.cta.label}
                            <ArrowRight className='size-4' aria-hidden='true' />
                        </Link>
                    </Button>
                </Reveal>
            </Container>
        </section>
    );
}
