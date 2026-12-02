import type { Metadata } from 'next';

import NavigationScreen from '@/components/dashboard/screens/navigation';

export const metadata: Metadata = { title: 'Navigation' };

export default function Page() {
    return <NavigationScreen />;
}
