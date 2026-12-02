import type { Metadata } from 'next';

import SeoScreen from '@/components/dashboard/screens/seo';

export const metadata: Metadata = { title: 'SEO' };

export default function Page() {
    return <SeoScreen />;
}
