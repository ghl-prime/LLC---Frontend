/**
 * Backend API configuration. Server components read `API_URL` (falls back to `NEXT_PUBLIC_API_URL`); the browser
 * (forms) only sees `NEXT_PUBLIC_API_URL`. When neither is set outside development the API is simply not used and
 * every fetcher returns its static fallback.
 */
const DEV_DEFAULT = 'http://localhost:5000/api/v1';

function clean(value: string | undefined): string | undefined {
    const trimmed = value?.trim().replace(/\/+$/, '');
    return trimmed ? trimmed : undefined;
}

export const API_URL: string | undefined =
    clean(process.env.API_URL) ??
    clean(process.env.NEXT_PUBLIC_API_URL) ??
    (process.env.NODE_ENV === 'production' ? undefined : DEV_DEFAULT);

/** Origin that serves `/uploads/...` (the API URL without its `/api/v1` suffix). */
export const API_ORIGIN: string | undefined = API_URL?.replace(/\/api\/v1$/, '');

/** Seconds a fetched response stays fresh before Next re-fetches it (on-demand revalidation shortens this). */
export const REVALIDATE_SECONDS = 300;

/** A slow or hung API must never block rendering for longer than this. */
export const REQUEST_TIMEOUT_MS = 4000;

/** Cache tags. The backend sends the same names to `/api/revalidate` (see its revalidate service). */
export const TAGS = {
    settings: 'settings',
    navigation: 'navigation',
    layout: 'layout',
    courses: 'courses',
    courseCategories: 'course-categories',
    blog: 'blog',
    gallery: 'gallery',
    testimonials: 'testimonials',
    seo: 'seo',
    seoPath: (path: string) => `seo:${path}`,
    page: (slug: string) => `page:${slug}`
} as const;

/** Prefix API-hosted files (`/uploads/...`) with the API origin; site assets (`/images/...`) stay relative. */
export function assetUrl(src: string): string {
    if (src.startsWith('/uploads/') && API_ORIGIN) return `${API_ORIGIN}${src}`;
    return src;
}

/** Remote hosts `next/image` may optimise (see next.config.ts); anything else must be served as-is, not crash. */
const OPTIMISED_HOSTS = new Set(['londonlanguageclub.co.uk', 'www.londonlanguageclub.co.uk']);

/** True for an absolute image URL on a host that is not allow-listed for optimisation. */
export function imageUnoptimized(src: string): boolean {
    if (!/^https?:\/\//.test(src)) return false;
    try {
        const url = new URL(src);
        if (API_ORIGIN && url.origin === new URL(API_ORIGIN).origin) return false;
        return !(OPTIMISED_HOSTS.has(url.hostname) && url.pathname.startsWith('/wp-content/uploads/'));
    } catch {
        return true;
    }
}
