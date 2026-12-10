import type { NextConfig } from 'next';

type RemotePattern = NonNullable<NonNullable<NextConfig['images']>['remotePatterns']>[number];

/** Host that serves the backend's `/uploads/...` files (media library, gallery, form attachments). */
function apiUploadsPattern(): RemotePattern | undefined {
    const api = process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL;
    if (!api) return undefined;
    try {
        const url = new URL(api);
        return {
            protocol: url.protocol === 'https:' ? 'https' : 'http',
            hostname: url.hostname,
            port: url.port,
            pathname: '/uploads/**'
        };
    } catch {
        return undefined;
    }
}

/**
 * Legacy static-export paths → App Router routes.
 * Covers both the exported screen file names and conventional `.html` page names.
 */
const legacyHtmlRedirects: ReadonlyArray<{ source: string; destination: string }> = [
    { source: '/index.html', destination: '/' },
    { source: '/home.html', destination: '/' },
    { source: '/LondonLanguageClubHome.html', destination: '/' },
    { source: '/about.html', destination: '/about-us' },
    { source: '/about-us.html', destination: '/about-us' },
    { source: '/LondonLanguageClubAbout.html', destination: '/about-us' },
    { source: '/courses.html', destination: '/courses' },
    { source: '/LondonLanguageClubCourses.html', destination: '/courses' },
    { source: '/medical-foundation.html', destination: '/medical-foundation' },
    { source: '/LondonLanguageClubMedicalFoundation.html', destination: '/medical-foundation' },
    { source: '/services.html', destination: '/services' },
    { source: '/LondonLanguageClubServices.html', destination: '/services' },
    { source: '/blog.html', destination: '/blog' },
    { source: '/LondonLanguageClubBlog.html', destination: '/blog' },
    { source: '/career.html', destination: '/career' },
    { source: '/LondonLanguageClubCareer.html', destination: '/career' },
    { source: '/contact.html', destination: '/contact' },
    { source: '/LondonLanguageClubContact.html', destination: '/contact' }
];

const nextConfig: NextConfig = {
    output: 'standalone',
    images: {
        formats: ['image/avif', 'image/webp'],
        remotePatterns: [
            // Most imported blog posts still point at their original WordPress uploads.
            { protocol: 'https', hostname: 'londonlanguageclub.co.uk', pathname: '/wp-content/uploads/**' },
            { protocol: 'https', hostname: 'www.londonlanguageclub.co.uk', pathname: '/wp-content/uploads/**' },
            ...(apiUploadsPattern() ? [apiUploadsPattern() as RemotePattern] : [])
        ],
        // The local API (localhost) is a private address; allow optimising its images in development only.
        dangerouslyAllowLocalIP: process.env.NODE_ENV !== 'production'
    },
    async headers() {
        // Pre-launch: tell crawlers not to index or follow anything (see src/lib/indexing.ts).
        if (process.env.NEXT_PUBLIC_SITE_INDEXABLE === 'true') return [];
        return [{ source: '/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }];
    },
    async redirects() {
        return [
            ...legacyHtmlRedirects.map((redirect) => ({ ...redirect, permanent: true })),
            { source: '/about', destination: '/about-us', permanent: true },
            { source: '/course', destination: '/courses', permanent: true }
        ];
    }
};

export default nextConfig;
