import type { Metadata } from 'next';

import { CourseDirectorySection, CoursesIntroSection } from '@/components/pages/courses';
import { CtaBanner, PageHero } from '@/components/shared';
import { coursesPage } from '@/content/courses';

export const metadata: Metadata = {
    title: 'Courses',
    description: coursesPage.intro.description,
    alternates: { canonical: '/courses' },
    openGraph: { title: 'Courses', description: coursesPage.intro.description, url: '/courses' }
};

export default function CoursesPage() {
    return (
        <>
            <PageHero title={coursesPage.hero.title} image={coursesPage.hero.image} />
            <CoursesIntroSection />
            <CourseDirectorySection />
            <CtaBanner />
        </>
    );
}
