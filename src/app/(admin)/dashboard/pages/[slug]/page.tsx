import type { Metadata } from 'next';

import { PageEditor } from '@/components/dashboard/screens/pages';

export const metadata: Metadata = { title: 'Edit page' };

export default async function Page({ params }: Readonly<{ params: Promise<{ slug: string }> }>) {
    const { slug } = await params;
    return <PageEditor slug={slug} />;
}
