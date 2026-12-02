import type { Metadata } from 'next';

import SettingsScreen from '@/components/dashboard/screens/settings';

export const metadata: Metadata = { title: 'Site Settings' };

export default function Page() {
    return <SettingsScreen />;
}
