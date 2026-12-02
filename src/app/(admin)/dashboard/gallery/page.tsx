import type { Metadata } from 'next';

import GalleryScreen from '@/components/dashboard/screens/gallery';

export const metadata: Metadata = { title: 'Gallery' };

export default function Page() {
    return <GalleryScreen />;
}
