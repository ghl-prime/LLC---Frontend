import type { Metadata } from 'next';

import SeoEditor from '@/components/dashboard/screens/seo-editor';

export const metadata: Metadata = { title: 'Edit SEO entry' };

export default async function Page({ params }: Readonly<{ params: Promise<{ id: string }> }>) {
    const { id } = await params;
    return <SeoEditor id={id} />;
}
