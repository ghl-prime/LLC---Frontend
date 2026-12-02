import type { MetadataRoute } from 'next';

import { getSiteConfig } from '@/lib/api';

export default async function robots(): Promise<MetadataRoute.Robots> {
    const site = await getSiteConfig();
    return {
        // The admin dashboard and its auth screens live under these paths: keep them out of search.
        rules: [
            {
                userAgent: '*',
                allow: '/',
                disallow: ['/dashboard', '/login', '/forgot-password', '/reset-password', '/api/']
            }
        ],
        sitemap: new URL('/sitemap.xml', site.url).toString()
    };
}
