import type { MetadataRoute } from 'next';

import { getSiteConfig, getSitemapEntries } from '@/lib/api';
import { coursePath, getAllCourses } from '@/lib/courses';

const STATIC_ROUTES: ReadonlyArray<{ path: string; priority: number }> = [
    { path: '/', priority: 1 },
    { path: '/about-us', priority: 0.8 },
    { path: '/courses', priority: 0.9 },
    { path: '/medical-foundation', priority: 0.8 },
    { path: '/international-foundation-year', priority: 0.8 },
    { path: '/international-foundation-year-application', priority: 0.6 },
    { path: '/services', priority: 0.8 },
    { path: '/blog', priority: 0.6 },
    { path: '/career', priority: 0.5 },
    { path: '/contact', priority: 0.7 },
    { path: '/gallery', priority: 0.5 },
    { path: '/reviews', priority: 0.5 },
    { path: '/privacy-policy', priority: 0.3 },
    { path: '/cookies-policy', priority: 0.3 },
    { path: '/legal-disclaimer', priority: 0.3 }
];

/**
 * Sitemap from the backend (`/seo/sitemap`: routes flagged for the sitemap and indexable, every published course and
 * post). Falls back to the static route list when the API is unreachable.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const [site, entries] = await Promise.all([getSiteConfig(), getSitemapEntries()]);
    const url = (path: string) => new URL(path, site.url).toString();

    if (entries) {
        // `/courses/category/*` SEO rows have no page on this site (filters live in `/courses?category=`).
        return entries
            .filter((entry) => !entry.path.startsWith('/courses/category/'))
            .map((entry) => ({
                url: url(entry.path),
                lastModified: entry.lastModified,
                changeFrequency: entry.changeFrequency,
                priority: entry.priority
            }));
    }

    const lastModified = new Date();
    return [
        ...STATIC_ROUTES.map(({ path, priority }) => ({
            url: url(path),
            lastModified,
            changeFrequency: 'monthly' as const,
            priority
        })),
        ...getAllCourses().map((course) => ({
            url: url(coursePath(course)),
            lastModified,
            changeFrequency: 'monthly' as const,
            priority: 0.7
        }))
    ];
}
