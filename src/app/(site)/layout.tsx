import { type ReactNode, Suspense } from 'react';

import { AnalyticsTracker } from '@/components/analytics/tracker';
import { SiteChrome } from '@/components/layout/site-chrome';

export default function SiteLayout({ children }: Readonly<{ children: ReactNode }>) {
    return (
        <SiteChrome>
            {children}
            <Suspense fallback={null}>
                <AnalyticsTracker />
            </Suspense>
        </SiteChrome>
    );
}
