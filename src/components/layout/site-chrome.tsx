import type { ReactNode } from 'react';

import { Footer, Header, TopBar, WhatsAppWidget } from '@/components/layout';
import { MotionProvider, ScrollAnimations, SmoothScroll } from '@/components/motion';

/** Public-site chrome (skip link, top bar, header, footer, WhatsApp). Used by the (site) layout and the 404 page. */
export function SiteChrome({ children }: Readonly<{ children: ReactNode }>) {
    return (
        <MotionProvider>
            <SmoothScroll />
            <ScrollAnimations />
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
    );
}
