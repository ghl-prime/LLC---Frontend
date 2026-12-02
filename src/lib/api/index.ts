/**
 * Typed client for the London Language Club backend (`/api/v1`). Every fetcher is server-side, cached with
 * `next: { revalidate, tags }` and falls back to the static content in `src/content` when the API is unavailable.
 */
export { API_URL, assetUrl } from './config';
export { isBuildPhase } from './client';
export { getSiteConfig, getNavigation, contactLines, hoursLines, staticNavigation, type SiteNavigation } from './site';
export { getPageSection, type PageSlug } from './pages';
export {
    buildMetadata,
    type MetadataOptions,
    getPageJsonLd,
    getPageSeo,
    getSitemapEntries,
    organizationJsonLd,
    courseJsonLd,
    articleJsonLd,
    breadcrumbJsonLd,
    contactJsonLd,
    type Crumb,
    type JsonLdObject
} from './seo';
export {
    getCourse,
    getCourseCards,
    getCourseMap,
    getCourseSlugs,
    getCourseListing,
    getRelatedCourses,
    COURSES_PAGE_SIZE,
    type CourseListing,
    type CourseListingParams,
    getDirectoryCourses,
    type CourseLookup
} from './courses';
export {
    BLOG_PAGE_SIZE,
    blogPagePath,
    blogPath,
    getBlogPage,
    getBlogPost,
    getBlogSlugs,
    type BlogCardData,
    type BlogLookup,
    type BlogPage,
    type BlogPostData
} from './blog';
export { getLifeAtLlcPhotos, getReviews, getVideoShorts } from './content';
