import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { LatestInsightsSection } from '@/components/pages/blog';
import { CtaBanner, PageHero } from '@/components/shared';
import { blogHero as blogHeroFallback } from '@/content/blog';
import { blogPagePath, buildMetadata, getBlogPage, getPageSection } from '@/lib/api';

interface BlogListingPageProps {
    params: Promise<{ page: string }>;
}

const parsePage = (value: string): number | undefined => {
    const page = Number(value);
    return Number.isInteger(page) && page >= 2 ? page : undefined;
};

/** `/blog/page/N` (N ≥ 2): older posts. Page 1 is `/blog`. Pages render on first request, then are cached. */
export const dynamicParams = true;

export function generateStaticParams(): Array<{ page: string }> {
    return [];
}

export async function generateMetadata({ params }: BlogListingPageProps): Promise<Metadata> {
    const page = parsePage((await params).page);
    if (!page) return { robots: { index: false } };
    const path = blogPagePath(page);
    const base = await buildMetadata('/blog', { title: 'Blog', alternates: { canonical: '/blog' } });
    // Same title/description as the blog home, but each page is canonical to itself.
    return {
        ...base,
        alternates: { ...base.alternates, canonical: path },
        openGraph: { ...base.openGraph, url: path }
    };
}

export default async function BlogListingPage({ params }: BlogListingPageProps) {
    const page = parsePage((await params).page);
    if (!page) notFound();
    const [blogHero, blogPage] = await Promise.all([
        getPageSection('blog', 'blogHero', blogHeroFallback),
        getBlogPage(page)
    ]);
    if (!blogPage) notFound();

    return (
        <>
            <PageHero title={blogHero.title} image={blogHero.image} animateTitle />
            <LatestInsightsSection blogPage={blogPage} />
            <CtaBanner />
        </>
    );
}
