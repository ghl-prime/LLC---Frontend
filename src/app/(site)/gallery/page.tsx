import type { Metadata } from 'next';

import { GalleryBody, GalleryCta, GalleryHero } from '@/components/pages/gallery';
import { PageJsonLd } from '@/components/shared/json-ld';
import { galleryMetadata } from '@/content/gallery';
import { buildMetadata } from '@/lib/api';

export function generateMetadata(): Promise<Metadata> {
    return buildMetadata('/gallery', {
        title: galleryMetadata.title,
        description: galleryMetadata.description,
        alternates: { canonical: '/gallery' },
        openGraph: { title: galleryMetadata.title, description: galleryMetadata.description, url: '/gallery' }
    });
}

export default function GalleryPage() {
    return (
        <>
            <GalleryHero />
            <GalleryBody />
            <GalleryCta />
            <PageJsonLd
                path='/gallery'
                breadcrumb={[
                    { name: 'About Us', path: '/about-us' },
                    { name: 'Gallery', path: '/gallery' }
                ]}
            />
        </>
    );
}
