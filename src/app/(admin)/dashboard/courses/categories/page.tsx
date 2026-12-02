import type { Metadata } from 'next';

import CourseCategoriesScreen from '@/components/dashboard/screens/course-categories';

export const metadata: Metadata = { title: 'Course categories' };

export default function Page() {
    return <CourseCategoriesScreen />;
}
