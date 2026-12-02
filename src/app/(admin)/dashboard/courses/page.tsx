import type { Metadata } from 'next';

import CoursesScreen from '@/components/dashboard/screens/courses';

export const metadata: Metadata = { title: 'Courses' };

export default function Page() {
    return <CoursesScreen />;
}
