import Image from 'next/image';
import Link from 'next/link';

import { UserPlus } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { EyebrowPill } from '@/components/shared/typography';
import { Button } from '@/components/ui/button';
import { lifeAtLlc as lifeAtLlcFallback } from '@/content/home';
import { getLifeAtLlcPhotos, getNavigation, getPageSection } from '@/lib/api';

import { LifeGallery } from './life-gallery';

export async function LifeAtLlcSection() {
    const copyFallback = { title: lifeAtLlcFallback.title, description: lifeAtLlcFallback.description };
    const [lifeAtLlc, photos, { headerCta }] = await Promise.all([
        getPageSection('home', 'lifeAtLlc', copyFallback),
        getLifeAtLlcPhotos(),
        getNavigation()
    ]);
    /** The CMS title currently repeats the eyebrow ("Life at LLC"); show the real heading in that case. */
    const title =
        !lifeAtLlc.title || String(lifeAtLlc.title) === String(lifeAtLlcFallback.eyebrow)
            ? lifeAtLlcFallback.title
            : lifeAtLlc.title;
    return (
        <section className='bg-surface-alt py-16 lg:py-24'>
            <Container>
                <Reveal className='section-head flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-8'>
                    <div>
                        <EyebrowPill
                            icon={
                                <Image
                                    src='/images/brand/llc-union-jack-crest.png'
                                    alt=''
                                    width={16}
                                    height={24}
                                    sizes='16px'
                                    className='h-6 w-4 rounded-xs object-cover'
                                />
                            }>
                            {lifeAtLlcFallback.eyebrow}
                        </EyebrowPill>
                        <h2 className='mt-4 font-heading text-[25px] leading-tight font-semibold text-navy sm:text-3xl lg:text-[40px]'>
                            {title}
                        </h2>
                        <p className='mt-2 text-base text-ink-muted lg:text-lg'>{lifeAtLlc.description}</p>
                    </div>
                    <div className='flex shrink-0 flex-col gap-3 lg:items-end'>
                        <Button asChild variant='primary' size='cta'>
                            <Link href={headerCta.href}>
                                <UserPlus className='size-4' aria-hidden='true' />
                                {headerCta.label}
                            </Link>
                        </Button>
                        <p className='text-sm text-ink-muted'>
                            {photos.length} photos from our students and campus visits
                        </p>
                    </div>
                </Reveal>
                <Reveal delay={stagger(1)} className='mt-10'>
                    <LifeGallery photos={photos} />
                </Reveal>
            </Container>
        </section>
    );
}
