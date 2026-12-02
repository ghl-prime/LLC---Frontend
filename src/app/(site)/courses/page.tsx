import type { Metadata } from 'next';

import { CourseDirectorySection, CoursesIntroSection } from '@/components/pages/courses';
import { CtaBanner, PageHero } from '@/components/shared';
import { PageJsonLd } from '@/components/shared/json-ld';
import { coursesPage as coursesPageFallback } from '@/content/courses';
import { buildMetadata, getPageSection } from '@/lib/api';

export function generateMetadata(): Promise<Metadata> {
    return buildMetadata('/courses', {
        title: 'Courses',
        description: coursesPageFallback.intro.description,
        alternates: { canonical: '/courses' },
        openGraph: { title: 'Courses', description: coursesPageFallback.intro.description, url: '/courses' }
    });
}

export default async function CoursesPage() {
    const coursesPage = await getPageSection('courses', 'coursesPage', coursesPageFallback);
    return (
        <>
            <PageHero title={coursesPage.hero.title} image={coursesPage.hero.image} />
            <CoursesIntroSection />
            <CourseDirectorySection />
            <CtaBanner />
            <PageJsonLd path='/courses' />
        </>
    );
}
