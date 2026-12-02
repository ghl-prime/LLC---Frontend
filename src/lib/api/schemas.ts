import { z } from 'zod';

/**
 * Zod schemas for the public backend responses (`/api/v1`, see backend/src/modules/*). They are deliberately
 * tolerant: optional fields may be missing or null, unknown fields are dropped.
 */
const optional = <T extends z.ZodType>(schema: T) => schema.nullish().transform((value) => value ?? undefined);

export const imageAssetSchema = z.object({ src: z.string().min(1), alt: z.string().default('') });

const linkSchema = z.object({ display: z.string(), href: z.string() });

export const settingsSchema = z.object({
    name: z.string(),
    shortName: optional(z.string()),
    title: optional(z.string()),
    description: optional(z.string()),
    url: optional(z.string()),
    locale: optional(z.string()),
    founded: optional(z.number()),
    phone: optional(linkSchema),
    phones: optional(z.array(linkSchema)),
    email: optional(z.string()),
    address: optional(z.string()),
    whatsapp: optional(z.object({ display: z.string(), number: z.string(), href: z.string() })),
    companyRegistration: optional(z.string()),
    developer: optional(z.string()),
    socials: optional(z.record(z.string(), z.string())),
    youtubeShorts: optional(z.string()),
    googleReviews: optional(
        z.object({
            rating: optional(z.string()),
            count: optional(z.string()),
            url: optional(z.string()),
            name: optional(z.string()),
            avatar: optional(imageAssetSchema),
            writeReviewLabel: optional(z.string())
        })
    ),
    businessHours: optional(z.array(z.string())),
    defaultOgImage: optional(imageAssetSchema),
    themeColor: optional(z.string())
});

const navItemSchema = z.object({ label: z.string(), href: z.string(), external: optional(z.boolean()) });
const menuSchema = z.object({
    key: z.string(),
    items: z.array(navItemSchema).default([]),
    columns: z.array(z.object({ title: z.string(), items: z.array(navItemSchema).default([]) })).default([]),
    ctas: z.array(z.object({ key: optional(z.string()), label: z.string(), href: z.string() })).default([]),
    extras: z.record(z.string(), z.unknown()).default({})
});
export const navigationSchema = z.record(z.string(), menuSchema);

export const seoSchema = z.object({
    pageSlug: z.string(),
    locale: z.string().default('en'),
    metaTitle: z.string(),
    metaDescription: optional(z.string()),
    metaKeywords: optional(z.string()),
    canonicalUrl: optional(z.string()),
    robotsIndex: z.boolean().default(true),
    robotsFollow: z.boolean().default(true),
    ogTitle: optional(z.string()),
    ogDescription: optional(z.string()),
    ogImageUrl: optional(z.string()),
    ogImageAlt: optional(z.string()),
    ogType: optional(z.string()),
    twitterCard: optional(z.enum(['summary', 'summary_large_image'])),
    twitterTitle: optional(z.string()),
    twitterDescription: optional(z.string()),
    twitterImageUrl: optional(z.string()),
    jsonLd: z.array(z.record(z.string(), z.unknown())).default([])
});

export const sitemapEntrySchema = z.object({
    path: z.string(),
    lastModified: z.coerce.date(),
    changeFrequency: z.enum(['always', 'hourly', 'daily', 'weekly', 'monthly', 'yearly', 'never']),
    priority: z.number()
});

const factSchema = z.object({ label: z.string(), value: z.string() });

export const courseCardSchema = z.object({
    slug: z.string(),
    title: z.string(),
    directoryTitle: optional(z.string()),
    category: z.string(),
    level: optional(z.string()),
    image: optional(imageAssetSchema),
    description: optional(z.string()),
    duration: optional(z.string()),
    fees: z.array(factSchema).default([]),
    highlights: z.array(z.string()).default([]),
    directoryOrder: optional(z.number()),
    featuredOrder: optional(z.number()),
    updatedAt: optional(z.coerce.date())
});

const courseBlockSchema = z.discriminatedUnion('type', [
    z.object({ type: z.literal('heading'), text: z.string() }),
    z.object({ type: z.literal('text'), content: z.string() }),
    z.object({ type: z.literal('accordion'), title: z.string(), content: z.string() }),
    z.object({ type: z.literal('chip'), text: z.string() })
]);

export const courseSchema = courseCardSchema.extend({
    heroImage: optional(imageAssetSchema),
    facts: z.array(factSchema).default([]),
    curriculum: z.array(z.object({ title: z.string(), description: optional(z.string()) })).default([]),
    tabs: z.array(z.object({ label: z.string(), sections: z.array(z.array(courseBlockSchema)) })).default([])
});

export const courseCategorySchema = z.object({
    name: z.string(),
    slug: z.string(),
    courseCount: optional(z.number())
});

export const blogCardSchema = z.object({
    slug: z.string(),
    title: z.string(),
    excerpt: z.string().default(''),
    coverImage: optional(imageAssetSchema),
    author: z.string().default('LLC Team'),
    category: z.string().default(''),
    tags: z.array(z.string()).default([]),
    publishedAt: optional(z.coerce.date()),
    readingMinutes: z.number().default(1)
});

export const blogPostSchema = blogCardSchema.extend({
    content: z.string().default(''),
    faqJsonLd: optional(z.string()),
    updatedAt: optional(z.coerce.date())
});

export const testimonialSchema = z.object({
    name: z.string(),
    avatarUrl: optional(z.string()),
    reviewedAt: optional(z.coerce.date()),
    text: z.string().default(''),
    rating: optional(z.number()),
    sourceUrl: optional(z.string()),
    order: optional(z.number())
});

export const galleryItemSchema = z.object({
    album: z.string(),
    type: z.enum(['photo', 'video']).default('photo'),
    src: z.string(),
    poster: optional(z.string()),
    title: optional(z.string()),
    caption: optional(z.string()),
    youtubeId: optional(z.string()),
    alt: z.string().default('')
});

export const pageSchema = z.object({
    slug: z.string(),
    title: z.string(),
    sections: z.record(z.string(), z.unknown()).default({})
});

export const metaSchema = z.object({
    page: z.number(),
    limit: z.number(),
    total: z.number(),
    totalPages: z.number()
});
