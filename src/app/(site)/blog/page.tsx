import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { LatestInsightsSection } from '@/components/pages/blog';
import { CtaBanner, PageHero } from '@/components/shared';
import { PageJsonLd } from '@/components/shared/json-ld';
import { blogHero as blogHeroFallback, blogMetadata } from '@/content/blog';
import { buildMetadata, getBlogPage, getPageSection } from '@/lib/api';

export function generateMetadata(): Promise<Metadata> {
    return buildMetadata('/blog', {
        title: blogMetadata.title,
        description: blogMetadata.description,
        alternates: { canonical: '/blog' },
        openGraph: { title: blogMetadata.title, description: blogMetadata.description, url: '/blog' }
    });
}

export default async function BlogPage() {
    const [blogHero, blogPage] = await Promise.all([
        getPageSection('blog', 'blogHero', blogHeroFallback),
        getBlogPage(1)
    ]);
    if (!blogPage) notFound();
    return (
        <>
            <PageHero title={blogHero.title} image={blogHero.image} animateTitle />
            <LatestInsightsSection blogPage={blogPage} />
            <CtaBanner />
            <PageJsonLd path='/blog' breadcrumb={[{ name: 'Blog', path: '/blog' }]} />
        </>
    );
}
