import type { MetadataRoute } from 'next';

import { coursePath, getAllCourses } from '@/lib/courses';
import { absoluteUrl } from '@/lib/site-config';

const STATIC_ROUTES: ReadonlyArray<{ path: string; priority: number }> = [
    { path: '/', priority: 1 },
    { path: '/about-us', priority: 0.8 },
    { path: '/courses', priority: 0.9 },
    { path: '/medical-foundation', priority: 0.8 },
    { path: '/international-foundation-year', priority: 0.8 },
    { path: '/services', priority: 0.8 },
    { path: '/blog', priority: 0.6 },
    { path: '/career', priority: 0.5 },
    { path: '/contact', priority: 0.7 }
];

export default function sitemap(): MetadataRoute.Sitemap {
    const lastModified = new Date();
    return [
        ...STATIC_ROUTES.map(({ path, priority }) => ({
            url: absoluteUrl(path),
            lastModified,
            changeFrequency: 'monthly' as const,
            priority
        })),
        ...getAllCourses().map((course) => ({
            url: absoluteUrl(coursePath(course)),
            lastModified,
            changeFrequency: 'monthly' as const,
            priority: 0.7
        }))
    ];
}
