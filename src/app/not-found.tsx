import type { Metadata } from 'next';
import Link from 'next/link';

import { ArrowRight } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { SiteChrome } from '@/components/layout/site-chrome';
import { CtaBanner } from '@/components/shared';
import { Eyebrow, Heading, Text } from '@/components/shared/typography';
import { Button } from '@/components/ui/button';
import { NO_INDEX_ROBOTS, SITE_INDEXABLE } from '@/lib/indexing';

export const metadata: Metadata = {
    title: 'Page Not Found',
    robots: SITE_INDEXABLE ? { index: false } : NO_INDEX_ROBOTS
};

export default function NotFound() {
    return (
        <SiteChrome>
            <section className='bg-surface py-16'>
                <Container size='cta' className='flex flex-col items-center gap-4 text-center'>
                    <Eyebrow>404</Eyebrow>
                    <Heading as='h1' variant='h2'>
                        Page Not Found
                    </Heading>
                    <Text>The page you are looking for doesn&apos;t exist or has moved.</Text>
                    <div className='flex flex-wrap justify-center gap-4'>
                        <Button asChild size='md'>
                            <Link href='/'>
                                Home
                                <ArrowRight className='size-[18px]' aria-hidden='true' />
                            </Link>
                        </Button>
                        <Button asChild variant='outline' size='md'>
                            <Link href='/courses'>Explore Subjects</Link>
                        </Button>
                    </div>
                </Container>
            </section>
            <CtaBanner />
        </SiteChrome>
    );
}
