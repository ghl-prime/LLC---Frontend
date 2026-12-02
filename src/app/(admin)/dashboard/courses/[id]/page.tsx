import type { Metadata } from 'next';

import CourseEditor from '@/components/dashboard/screens/course-editor';

export const metadata: Metadata = { title: 'Edit course' };

export default async function Page({ params }: Readonly<{ params: Promise<{ id: string }> }>) {
    const { id } = await params;
    return <CourseEditor id={id} />;
}
