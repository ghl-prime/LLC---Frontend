import type { Metadata } from 'next';

import MediaScreen from '@/components/dashboard/screens/media';

export const metadata: Metadata = { title: 'Media Library' };

export default function Page() {
    return <MediaScreen />;
}
