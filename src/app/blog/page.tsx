import type { Metadata } from 'next';

import { LatestInsightsSection } from '@/components/pages/blog';
import { CtaBanner, PageHero } from '@/components/shared';
import { blogHero, blogMetadata } from '@/content/blog';

export const metadata: Metadata = {
    title: blogMetadata.title,
    description: blogMetadata.description,
    alternates: { canonical: '/blog' },
    openGraph: { title: blogMetadata.title, description: blogMetadata.description, url: '/blog' }
};

export default function BlogPage() {
    return (
        <>
            <PageHero title={blogHero.title} image={blogHero.image} animateTitle />
            <LatestInsightsSection />
            <CtaBanner />
        </>
    );
}
