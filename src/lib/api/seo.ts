import type { Metadata } from 'next';

import { z } from 'zod';

import { apiGet } from './client';
import { TAGS, assetUrl } from './config';
import { seoSchema, sitemapEntrySchema } from './schemas';
import { getSiteConfig } from './site';
import type { ApiSeo, ApiSitemapEntry } from './types';

export type JsonLdObject = Record<string, unknown>;

/** SEO row of one route (`/seo?path=`). The backend derives `/course/*` and `/blog/*` rows when none was saved. */
export async function getPageSeo(path: string): Promise<ApiSeo | undefined> {
    const result = await apiGet('/seo', seoSchema, { tags: [TAGS.seo, TAGS.seoPath(path)], query: { path } });
    return result.ok ? result.data : undefined;
}

const keywordList = (keywords: string | undefined): string[] | undefined => {
    const list = keywords
        ?.split(',')
        .map((keyword) => keyword.trim())
        .filter(Boolean);
    return list && list.length > 0 ? list : undefined;
};

/**
 * Metadata for a route from the dashboard's SEO row: absolute title, description, keywords, canonical + hreflang,
 * robots, Open Graph and Twitter. When the API has no row (or is down) `fallback` — the page's static metadata — is used.
 */
export async function buildMetadata(path: string, fallback: Metadata): Promise<Metadata> {
    const [seo, site] = await Promise.all([getPageSeo(path), getSiteConfig()]);
    if (!seo) return fallback;

    const description = seo.metaDescription ?? undefined;
    const canonical = seo.canonicalUrl ?? path;
    const hreflang = (seo.locale === 'en' ? site.locale : seo.locale).replace('_', '-');
    const imageSrc = seo.ogImageUrl ?? site.defaultOgImage.src;
    const image = { url: assetUrl(imageSrc), alt: seo.ogImageAlt ?? seo.ogTitle ?? seo.metaTitle };
    const twitterImage = seo.twitterImageUrl ? assetUrl(seo.twitterImageUrl) : image.url;

    return {
        title: { absolute: seo.metaTitle },
        description,
        keywords: keywordList(seo.metaKeywords),
        alternates: { canonical, languages: { [hreflang]: canonical, 'x-default': canonical } },
        robots: { index: seo.robotsIndex, follow: seo.robotsFollow },
        openGraph: {
            type: seo.ogType === 'article' ? 'article' : 'website',
            siteName: site.name,
            locale: site.locale,
            url: canonical,
            title: seo.ogTitle ?? seo.metaTitle,
            description: seo.ogDescription ?? description,
            images: [image]
        },
        twitter: {
            card: seo.twitterCard ?? 'summary_large_image',
            title: seo.twitterTitle ?? seo.ogTitle ?? seo.metaTitle,
            description: seo.twitterDescription ?? seo.ogDescription ?? description,
            images: [twitterImage]
        }
    };
}

/** JSON-LD objects saved for a route in the dashboard. */
export async function getPageJsonLd(path: string): Promise<ReadonlyArray<JsonLdObject>> {
    return (await getPageSeo(path))?.jsonLd ?? [];
}

/** Sitemap entries (routes with `sitemapEnabled` + indexable, every published course and post), or undefined offline. */
export async function getSitemapEntries(): Promise<ReadonlyArray<ApiSitemapEntry> | undefined> {
    const result = await apiGet('/seo/sitemap', z.array(sitemapEntrySchema), {
        tags: [TAGS.seo, TAGS.courses, TAGS.blog]
    });
    return result.ok && result.data.length > 0 ? result.data : undefined;
}

/* ------------------------------------------------------------------ */
/*  Derived JSON-LD (used only when the dashboard saved none)          */
/* ------------------------------------------------------------------ */

export async function organizationJsonLd(): Promise<ReadonlyArray<JsonLdObject>> {
    const site = await getSiteConfig();
    return [
        {
            '@context': 'https://schema.org',
            '@type': 'EducationalOrganization',
            name: site.name,
            url: site.url,
            logo: new URL('/images/brand/logo-b08042.png', site.url).toString(),
            email: site.email,
            telephone: site.phone.display,
            address: site.address,
            foundingDate: String(site.founded),
            sameAs: Object.values(site.socials)
        },
        { '@context': 'https://schema.org', '@type': 'WebSite', name: site.name, url: site.url }
    ];
}

export async function courseJsonLd(course: {
    slug: string;
    title: string;
    description?: string;
}): Promise<ReadonlyArray<JsonLdObject>> {
    const site = await getSiteConfig();
    return [
        {
            '@context': 'https://schema.org',
            '@type': 'Course',
            name: course.title,
            description: course.description,
            url: new URL(`/course/${course.slug}`, site.url).toString(),
            provider: { '@type': 'EducationalOrganization', name: site.name, url: site.url }
        }
    ];
}

export async function articleJsonLd(post: {
    slug: string;
    title: string;
    excerpt: string;
    author: string;
    imageUrl?: string;
    publishedAt?: Date;
    updatedAt?: Date;
    faqJsonLd?: string;
}): Promise<ReadonlyArray<JsonLdObject>> {
    const site = await getSiteConfig();
    const items: JsonLdObject[] = [
        {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: post.title,
            description: post.excerpt,
            image: post.imageUrl ? new URL(post.imageUrl, site.url).toString() : undefined,
            author: { '@type': 'Organization', name: post.author },
            publisher: { '@type': 'Organization', name: site.name, url: site.url },
            datePublished: post.publishedAt?.toISOString(),
            dateModified: (post.updatedAt ?? post.publishedAt)?.toISOString(),
            mainEntityOfPage: new URL(`/blog/${post.slug}`, site.url).toString()
        }
    ];
    if (post.faqJsonLd) {
        try {
            const parsed: unknown = JSON.parse(post.faqJsonLd);
            if (typeof parsed === 'object' && parsed !== null && !Array.isArray(parsed))
                items.push(parsed as JsonLdObject);
        } catch {
            // Ignore malformed FAQ JSON-LD.
        }
    }
    return items;
}
