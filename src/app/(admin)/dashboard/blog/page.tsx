import type { Metadata } from 'next';

import BlogScreen from '@/components/dashboard/screens/blog';

export const metadata: Metadata = { title: 'Blog' };

export default function Page() {
    return <BlogScreen />;
}
