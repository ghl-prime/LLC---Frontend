import type { Metadata } from 'next';

import VisibilityScreen from '@/components/dashboard/screens/visibility';

export const metadata: Metadata = { title: 'AI Visibility' };

export default function Page() {
    return <VisibilityScreen />;
}
