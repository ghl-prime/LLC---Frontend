import type { ReactNode } from 'react';

import type { Metadata, Viewport } from 'next';

import { Footer, Header, TopBar, WhatsAppWidget } from '@/components/layout';
import { MotionProvider } from '@/components/motion';
import { fontVariables } from '@/lib/fonts';
import { siteConfig } from '@/lib/site-config';

import './globals.css';

export const metadata: Metadata = {
    metadataBase: new URL(siteConfig.url),
    title: {
        default: siteConfig.title,
        template: `%s | ${siteConfig.name}`
    },
    description: siteConfig.description,
    applicationName: siteConfig.name,
    openGraph: {
        type: 'website',
        locale: siteConfig.locale,
        siteName: siteConfig.name,
        title: siteConfig.title,
        description: siteConfig.description,
        url: '/',
        images: [{ url: '/images/shared/graduate.webp', width: 1440, height: 639, alt: siteConfig.name }]
    },
    twitter: {
        card: 'summary_large_image',
        title: siteConfig.title,
        description: siteConfig.description
    },
    alternates: { canonical: '/' }
};

export const viewport: Viewport = {
    themeColor: '#1B285A',
    width: 'device-width',
    initialScale: 1
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
    return (
        <html lang='en-GB' className={fontVariables}>
            <body className='flex min-h-screen flex-col'>
                <MotionProvider>
                    <a
                        href='#main-content'
                        className='sr-only z-50 rounded-control bg-coral px-4 py-2 type-button text-white focus:not-sr-only focus:fixed focus:top-4 focus:left-4'>
                        Skip to content
                    </a>
                    <TopBar />
                    <Header />
                    <main id='main-content' className='flex-1'>
                        {children}
                    </main>
                    <Footer />
                    <WhatsAppWidget />
                </MotionProvider>
            </body>
        </html>
    );
}
