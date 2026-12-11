import type { Metadata } from 'next';

import { z } from 'zod';

import { NO_INDEX_ROBOTS, SITE_INDEXABLE } from '@/lib/indexing';

import { apiGet } from './client';
import { TAGS, assetUrl } from './config';
import { seoSchema, sitemapEntrySchema } from './schemas';
import { getSiteConfig } from './site';
import type { ApiSeo, ApiSitemapEntry } from './types';

export type JsonLdObject = Record<string, unknown>;

/** SEO row of one route (`/seo?path=`). The backend derives `/course/*` and `/blog/*` rows when none was saved. */
export async function getPageSeo(path: string): Promise<ApiSeo | undefined> {
    // /course/* and /blog/* rows are derived from the course / post when none was saved: refresh them with the content.
    const derivedTag = path.startsWith('/course/') ? [TAGS.courses] : path.startsWith('/blog/') ? [TAGS.blog] : [];
    const result = await apiGet('/seo', seoSchema, {
        tags: [TAGS.seo, TAGS.seoPath(path), TAGS.settings, ...derivedTag],
        query: { path }
    });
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
 * robots, Open Graph and Twitter. When the API has no row (or is down) `fallback` - the page's static metadata - is used.
 */
export interface MetadataOptions {
    /** Image of the entity (e.g. a course photo): used when the SEO row has no OG image or only the site default. */
    image?: { src: string; alt?: string };
}

export async function buildMetadata(
    path: string,
    fallback: Metadata,
    options: MetadataOptions = {}
): Promise<Metadata> {
    const [seo, site] = await Promise.all([getPageSeo(path), getSiteConfig()]);
    if (!seo) {
        // API down / no row: keep the page's own metadata but still ship site-wide Open Graph + Twitter defaults.
        const og = fallback.openGraph;
        const title = typeof fallback.title === 'string' ? fallback.title : undefined;
        const description = fallback.description ?? undefined;
        const image = { url: assetUrl(site.defaultOgImage.src), alt: site.defaultOgImage.alt || site.name };
        const canonicalPath = typeof fallback.alternates?.canonical === 'string' ? fallback.alternates.canonical : path;
        return {
            ...fallback,
            alternates: { canonical: canonicalPath, ...fallback.alternates },
            openGraph: {
                type: 'website',
                siteName: site.name,
                locale: site.locale,
                url: canonicalPath,
                title,
                description,
                images: [image],
                ...og
            },
            twitter: { card: 'summary_large_image', title, description, images: [image.url], ...fallback.twitter },
            ...(SITE_INDEXABLE ? {} : { robots: NO_INDEX_ROBOTS })
        };
    }

    const description =
        seo.metaDescription ?? (typeof fallback.description === 'string' ? fallback.description : undefined);
    const canonical = seo.canonicalUrl ?? path;
    const hreflang = (seo.locale === 'en' ? site.locale : seo.locale).replace('_', '-');
    const isDefaultImage = !seo.ogImageUrl || seo.ogImageUrl === site.defaultOgImage.src;
    const own = isDefaultImage ? options.image : undefined;
    const imageSrc = own?.src ?? seo.ogImageUrl ?? site.defaultOgImage.src;
    const image = {
        url: assetUrl(imageSrc),
        alt: (own ? own.alt : undefined) || seo.ogImageAlt || seo.ogTitle || seo.metaTitle
    };
    const twitterImage = seo.twitterImageUrl ? assetUrl(seo.twitterImageUrl) : image.url;

    return {
        title: { absolute: seo.metaTitle },
        description,
        keywords: keywordList(seo.metaKeywords),
        alternates: { canonical, languages: { [hreflang]: canonical, 'x-default': canonical } },
        robots: SITE_INDEXABLE ? { index: seo.robotsIndex, follow: seo.robotsFollow } : NO_INDEX_ROBOTS,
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

const LOGO_PATH = '/images/brand/logo-b08042.png';

/** Absolute URL for a site path (`/x`) or an already absolute / API-hosted asset. */
function absolute(value: string, siteUrl: string): string {
    return new URL(assetUrl(value), siteUrl).toString();
}

const orgId = (siteUrl: string) => new URL('/#organization', siteUrl).toString();

export async function organizationJsonLd(): Promise<ReadonlyArray<JsonLdObject>> {
    const site = await getSiteConfig();
    return [
        {
            '@context': 'https://schema.org',
            '@type': 'EducationalOrganization',
            '@id': orgId(site.url),
            name: site.name,
            url: site.url,
            logo: absolute(LOGO_PATH, site.url),
            email: site.email,
            telephone: site.phone.display,
            address: site.address,
            foundingDate: String(site.founded),
            sameAs: Object.values(site.socials).filter(Boolean)
        },
        {
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            '@id': new URL('/#website', site.url).toString(),
            name: site.name,
            url: site.url,
            publisher: { '@id': orgId(site.url) },
            potentialAction: {
                '@type': 'SearchAction',
                target: {
                    '@type': 'EntryPoint',
                    urlTemplate: new URL('/courses?q={search_term_string}', site.url).toString()
                },
                'query-input': 'required name=search_term_string'
            }
        }
    ];
}

export interface Crumb {
    name: string;
    path: string;
}

/** BreadcrumbList for inner pages (Home first). */
export async function breadcrumbJsonLd(crumbs: ReadonlyArray<Crumb>): Promise<ReadonlyArray<JsonLdObject>> {
    const site = await getSiteConfig();
    const items = [{ name: 'Home', path: '/' }, ...crumbs];
    return [
        {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: items.map((crumb, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                name: crumb.name,
                item: new URL(crumb.path, site.url).toString()
            }))
        }
    ];
}

/** Contact page + the organisation's address, phone, email and socials (all from the dashboard settings). */
export async function contactJsonLd(): Promise<ReadonlyArray<JsonLdObject>> {
    const site = await getSiteConfig();
    return [
        {
            '@context': 'https://schema.org',
            '@type': 'ContactPage',
            name: `Contact ${site.name}`,
            url: new URL('/contact', site.url).toString(),
            mainEntity: {
                '@type': 'EducationalOrganization',
                '@id': orgId(site.url),
                name: site.name,
                url: site.url,
                logo: absolute(LOGO_PATH, site.url),
                email: site.email,
                telephone: site.phone.display,
                address: { '@type': 'PostalAddress', streetAddress: site.address },
                sameAs: Object.values(site.socials).filter(Boolean),
                contactPoint: {
                    '@type': 'ContactPoint',
                    contactType: 'customer support',
                    telephone: site.phone.display,
                    email: site.email,
                    areaServed: 'GB',
                    availableLanguage: ['English']
                }
            }
        }
    ];
}

const MONTHS = [
    'january',
    'february',
    'march',
    'april',
    'may',
    'june',
    'july',
    'august',
    'september',
    'october',
    'november',
    'december'
];

/** "January 2027, May 2027" -> ["2027-01", "2027-05"] (only entries that name a month and a year). */
function startDates(text: string | undefined): string[] {
    if (!text) return [];
    const found: string[] = [];
    for (const match of text.matchAll(/([A-Za-z]{3,9})\.?\s+(20\d{2})/g)) {
        const month = MONTHS.findIndex((name) => name.startsWith((match[1] ?? '').toLowerCase().slice(0, 3)));
        if (month >= 0) found.push(`${match[2]}-${String(month + 1).padStart(2, '0')}`);
    }
    return [...new Set(found)];
}

/** "£9,790 per year" -> "9790" (only an unambiguous GBP amount). */
function gbpAmount(text: string): string | undefined {
    const match = /£\s?(\d[\d,]*(?:\.\d+)?)/.exec(text);
    return match?.[1]?.replace(/,/g, '');
}

type FactRow = { label: string; value: string };

export async function courseJsonLd(course: {
    slug: string;
    title: string;
    description?: string;
    level?: string;
    category?: string;
    duration?: string;
    image?: { src: string };
    heroImage?: { src: string };
    facts?: ReadonlyArray<FactRow>;
    fees?: ReadonlyArray<FactRow>;
}): Promise<ReadonlyArray<JsonLdObject>> {
    const site = await getSiteConfig();
    const url = new URL(`/course/${course.slug}`, site.url).toString();
    const image = course.image ?? course.heroImage;
    const offers = (course.fees ?? [])
        .map((fee) => ({ fee, price: gbpAmount(fee.value) }))
        .filter((entry): entry is { fee: FactRow; price: string } => entry.price !== undefined)
        .map(({ fee, price }) => ({
            '@type': 'Offer',
            name: fee.label,
            price,
            priceCurrency: 'GBP',
            url,
            category: 'Tuition fee'
        }));
    const starts = startDates(course.facts?.find((fact) => /start|intake/i.test(fact.label))?.value);
    return [
        {
            '@context': 'https://schema.org',
            '@type': 'Course',
            name: course.title,
            description: course.description || `${course.title} - ${course.category ?? 'UK university course'}`,
            url,
            image: image ? absolute(image.src, site.url) : undefined,
            educationalLevel: course.level,
            about: course.category,
            provider: { '@type': 'EducationalOrganization', '@id': orgId(site.url), name: site.name, url: site.url },
            offers: offers.length > 0 ? offers : undefined,
            hasCourseInstance:
                starts.length > 0
                    ? starts.map((startDate) => ({
                          '@type': 'CourseInstance',
                          startDate,
                          courseMode: 'onsite',
                          courseWorkload: course.duration
                      }))
                    : undefined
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
    const url = new URL(`/blog/${post.slug}`, site.url).toString();
    const items: JsonLdObject[] = [
        {
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: post.title,
            description: post.excerpt,
            image: post.imageUrl ? absolute(post.imageUrl, site.url) : undefined,
            author: { '@type': 'Organization', name: post.author },
            publisher: {
                '@type': 'Organization',
                name: site.name,
                url: site.url,
                logo: { '@type': 'ImageObject', url: absolute(LOGO_PATH, site.url) }
            },
            datePublished: post.publishedAt?.toISOString(),
            dateModified: (post.updatedAt ?? post.publishedAt)?.toISOString(),
            mainEntityOfPage: { '@type': 'WebPage', '@id': url },
            url
        }
    ];
    if (post.faqJsonLd) {
        try {
            const parsed: unknown = JSON.parse(post.faqJsonLd);
            if (typeof parsed === 'object' && parsed !== null && !Array.isArray(parsed)) {
                items.push({ '@context': 'https://schema.org', ...(parsed as JsonLdObject) });
            }
        } catch {
            // Ignore malformed FAQ JSON-LD.
        }
    }
    return items;
}
