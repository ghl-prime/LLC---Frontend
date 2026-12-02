import type { Metadata } from 'next';

import BlogEditor from '@/components/dashboard/screens/blog-editor';

export const metadata: Metadata = { title: 'Edit post' };

export default async function Page({ params }: Readonly<{ params: Promise<{ id: string }> }>) {
    const { id } = await params;
    return <BlogEditor id={id} />;
}
