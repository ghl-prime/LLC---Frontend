import Link from 'next/link';

import { UserPlus } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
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
    return (
        <section className='bg-surface-alt py-16 lg:py-24'>
            <Container>
                <Reveal className='flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-8'>
                    <div>
                        <h2 className='font-poppins text-3xl leading-tight font-semibold text-ink lg:text-[40px]'>
                            {lifeAtLlc.title}
                        </h2>
                        <p className='mt-2 text-base text-ink-muted lg:text-lg'>{lifeAtLlc.description}</p>
                    </div>
                    <div className='flex shrink-0 flex-col gap-3 sm:items-end'>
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
