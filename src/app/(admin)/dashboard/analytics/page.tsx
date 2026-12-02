import type { Metadata } from 'next';

import AnalyticsScreen from '@/components/dashboard/screens/analytics';

export const metadata: Metadata = { title: 'Analytics' };

export default function Page() {
    return <AnalyticsScreen />;
}
