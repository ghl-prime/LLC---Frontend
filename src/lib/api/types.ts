import type { z } from 'zod';

import type {
    blogCardSchema,
    blogPostSchema,
    courseCardSchema,
    courseCategorySchema,
    courseSchema,
    galleryItemSchema,
    metaSchema,
    navigationSchema,
    pageSchema,
    seoSchema,
    settingsSchema,
    sitemapEntrySchema,
    testimonialSchema
} from './schemas';

/** Response types of the public backend API (`/api/v1`), inferred from the zod schemas in `schemas.ts`. */
export type ApiSettings = z.infer<typeof settingsSchema>;
export type ApiNavigation = z.infer<typeof navigationSchema>;
export type ApiSeo = z.infer<typeof seoSchema>;
export type ApiSitemapEntry = z.infer<typeof sitemapEntrySchema>;
export type ApiCourseCard = z.infer<typeof courseCardSchema>;
export type ApiCourse = z.infer<typeof courseSchema>;
export type ApiCourseCategory = z.infer<typeof courseCategorySchema>;
export type ApiBlogCard = z.infer<typeof blogCardSchema>;
export type ApiBlogPost = z.infer<typeof blogPostSchema>;
export type ApiTestimonial = z.infer<typeof testimonialSchema>;
export type ApiGalleryItem = z.infer<typeof galleryItemSchema>;
export type ApiPage = z.infer<typeof pageSchema>;
export type ApiMeta = z.infer<typeof metaSchema>;

/** Result of an API read: data, "this does not exist" (404) or "could not reach / parse" (callers use a fallback). */
export type ApiResult<T> = { ok: true; data: T; meta?: ApiMeta } | { ok: false; reason: 'not-found' | 'error' };
