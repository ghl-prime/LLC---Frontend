import type { ReactNode } from 'react';

import type { Metadata, Viewport } from 'next';

import { assetUrl, getSiteConfig } from '@/lib/api';
import { fontVariables } from '@/lib/fonts';
import { NO_INDEX_ROBOTS, SITE_INDEXABLE } from '@/lib/indexing';

import './globals.css';

export async function generateMetadata(): Promise<Metadata> {
    const site = await getSiteConfig();
    return {
        metadataBase: new URL(site.url),
        ...(SITE_INDEXABLE ? {} : { robots: NO_INDEX_ROBOTS }),
        title: {
            default: site.title,
            template: `%s | ${site.name}`
        },
        description: site.description,
        applicationName: site.name,
        openGraph: {
            type: 'website',
            locale: site.locale,
            siteName: site.name,
            title: site.title,
            description: site.description,
            url: '/',
            images: [{ url: assetUrl(site.defaultOgImage.src), width: 1440, height: 639, alt: site.name }]
        },
        twitter: {
            card: 'summary_large_image',
            title: site.title,
            description: site.description
        },
        alternates: { canonical: '/' }
    };
}

export const viewport: Viewport = {
    themeColor: '#1B285A',
    width: 'device-width',
    initialScale: 1
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
    return (
        <html lang='en-GB' className={fontVariables}>
            <body className='flex min-h-screen flex-col'>{children}</body>
        </html>
    );
}
