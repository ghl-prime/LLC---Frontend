import type { NextConfig } from 'next';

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
        formats: ['image/avif', 'image/webp']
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
