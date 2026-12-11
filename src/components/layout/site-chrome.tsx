import type { ReactNode } from 'react';

import { Footer, Header, TopBar, WhatsAppWidget } from '@/components/layout';
import { ScrollToTop } from '@/components/layout/scroll-to-top';
import { MotionProvider } from '@/components/motion';

/**
 * Public-site chrome (skip link, top bar, header, footer, WhatsApp). Used by the (site) layout and the 404 page.
 * No global scroll animations, magnetic buttons or smooth-scroll hijacking: native scrolling and still content
 * (AGENTS.md rule 4). `ScrollAnimations` / `SmoothScroll` remain in @/components/motion but are not mounted.
 */
export function SiteChrome({ children }: Readonly<{ children: ReactNode }>) {
    return (
        <MotionProvider>
            <a
                href='#main-content'
                className='sr-only z-50 rounded-control bg-navy px-4 py-2 type-button text-white focus:not-sr-only focus:fixed focus:top-4 focus:left-4'>
                Skip to content
            </a>
            <ScrollToTop />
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
