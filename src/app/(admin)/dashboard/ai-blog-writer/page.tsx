import type { Metadata } from 'next';

import AiBlogWriterScreen from '@/components/dashboard/screens/ai-blog-writer';

export const metadata: Metadata = { title: 'AI Blog Writer' };

export default function Page() {
    return <AiBlogWriterScreen />;
}
