import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { LatestInsightsSection } from '@/components/pages/blog';
import { CtaBanner } from '@/components/shared';
import { PageJsonLd } from '@/components/shared/json-ld';
import { blogMetadata } from '@/content/blog';
import { buildMetadata, getBlogPage } from '@/lib/api';

export function generateMetadata(): Promise<Metadata> {
    return buildMetadata('/blog', {
        title: blogMetadata.title,
        description: blogMetadata.description,
        alternates: { canonical: '/blog' },
        openGraph: { title: blogMetadata.title, description: blogMetadata.description, url: '/blog' }
    });
}

export default async function BlogPage() {
    const blogPage = await getBlogPage(1);
    if (!blogPage) notFound();
    return (
        <>
            <LatestInsightsSection blogPage={blogPage} page={1} />
            <CtaBanner />
            <PageJsonLd path='/blog' breadcrumb={[{ name: 'Blog', path: '/blog' }]} />
        </>
    );
}
