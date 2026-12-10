import { apiGet } from './client';
import { TAGS } from './config';
import { pageSchema } from './schemas';

/** Slugs of the backend `pages` collection that map to site routes (plus `shared` for site-wide blocks). */
export type PageSlug =
    | 'home'
    | 'about-us'
    | 'courses'
    | 'course-detail'
    | 'medical-foundation'
    | 'international-foundation-year'
    | 'international-foundation-year-application'
    | 'services'
    | 'blog'
    | 'career'
    | 'reviews'
    | 'privacy-policy'
    | 'cookies-policy'
    | 'legal-disclaimer'
    | 'contact'
    | 'shared';

const isRecord = (value: unknown): value is Record<string, unknown> =>
    typeof value === 'object' && value !== null && !Array.isArray(value);

/**
 * Cheap structural check: does `value` have the same shape as the static `fallback`? Objects must carry every key the
 * fallback has (with matching shapes); arrays must be arrays whose items match the keys common to all fallback items;
 * primitives must have the same type. Extra keys are fine. This stops a half-edited section in the dashboard from
 * crashing a component, which then renders its static content instead.
 */
export function conformsTo(fallback: unknown, value: unknown): boolean {
    if (Array.isArray(fallback)) {
        if (!Array.isArray(value)) return false;
        const records = fallback.filter(isRecord);
        if (records.length === 0)
            return value.every((item) => fallback.length === 0 || typeof item === typeof fallback[0]);
        const common = Object.keys(records[0] ?? {}).filter((key) => records.every((record) => key in record));
        return value.every(
            (item) => isRecord(item) && common.every((key) => key in item && conformsTo(records[0]?.[key], item[key]))
        );
    }
    if (isRecord(fallback)) {
        return (
            isRecord(value) &&
            Object.keys(fallback).every((key) => key in value && conformsTo(fallback[key], value[key]))
        );
    }
    return typeof value === typeof fallback;
}

/**
 * One section of a backend page (`/pages/:slug` → `sections[key]`), e.g. `getPageSection('home', 'homeAbout', homeAbout)`.
 * Falls back to the static content when the API is down, the page/section is missing or its shape does not match.
 */
export async function getPageSection<T>(slug: PageSlug, key: string, fallback: T): Promise<T> {
    const result = await apiGet(`/pages/${slug}`, pageSchema, { tags: [TAGS.page(slug)] });
    if (!result.ok) return fallback;
    const section = result.data.sections[key];
    return section !== undefined && conformsTo(fallback, section) ? (section as T) : fallback;
}
