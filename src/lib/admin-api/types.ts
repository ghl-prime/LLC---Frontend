/** Shapes of the LLC admin API (backend/src/modules/*). Only the fields the dashboard reads or writes. */

export type Role = 'super_admin' | 'admin' | 'editor';
export const ROLE_RANK: Record<Role, number> = { editor: 1, admin: 2, super_admin: 3 };
export const ROLE_LABEL: Record<Role, string> = { super_admin: 'Super admin', admin: 'Admin', editor: 'Editor' };

export interface AdminUser {
    _id: string;
    name: string;
    email: string;
    role: Role;
    isActive: boolean;
    lastLoginAt?: string;
    createdAt?: string;
}

export interface ImageAsset {
    src: string;
    alt: string;
}

export interface SeoFields {
    metaTitle?: string;
    metaDescription?: string;
    canonicalUrl?: string;
    ogImageUrl?: string;
    robotsIndex?: boolean;
}

export interface Fact {
    label: string;
    value: string;
}

export type CourseBlock =
    | { type: 'heading'; text: string }
    | { type: 'text'; content: string }
    | { type: 'accordion'; title: string; content: string }
    | { type: 'chip'; text: string };

export interface CourseTab {
    label: string;
    sections: CourseBlock[][];
}

export interface CurriculumModule {
    title: string;
    description?: string;
}

export interface CourseListItem {
    _id: string;
    slug: string;
    title: string;
    directoryTitle?: string;
    category: string;
    level?: string;
    image?: ImageAsset;
    duration?: string;
    isPublished: boolean;
    directoryOrder?: number | null;
    featuredOrder?: number | null;
    updatedAt: string;
}

export interface Course extends CourseListItem {
    heroImage?: ImageAsset;
    description?: string;
    facts?: Fact[];
    fees?: Fact[];
    highlights?: string[];
    curriculum?: CurriculumModule[];
    tabs?: CourseTab[];
    liveUrl?: string;
    seo?: SeoFields;
}

export interface CourseCategory {
    _id: string;
    name: string;
    slug: string;
    description?: string;
    order?: number;
    showOnHome?: boolean;
    homeOrder?: number | null;
    isActive?: boolean;
    seo?: SeoFields;
}

export interface BlogListItem {
    _id: string;
    slug: string;
    title: string;
    excerpt?: string;
    coverImage?: ImageAsset;
    author?: string;
    category?: string;
    tags?: string[];
    status: 'draft' | 'published';
    source?: 'manual' | 'wordpress' | 'aiblogwrite';
    publishedAt?: string | null;
    updatedAt: string;
}

export interface BlogPost extends BlogListItem {
    content?: string;
    seo?: SeoFields;
    faqJsonLd?: string;
}

export interface PageSeo {
    _id: string;
    pageSlug: string;
    locale: string;
    pageTitle?: string;
    metaTitle: string;
    metaDescription?: string;
    metaKeywords?: string;
    canonicalUrl?: string;
    robotsIndex?: boolean;
    robotsFollow?: boolean;
    ogTitle?: string;
    ogDescription?: string;
    ogImageUrl?: string;
    ogImageAlt?: string;
    ogType?: string;
    twitterCard?: 'summary' | 'summary_large_image';
    twitterTitle?: string;
    twitterDescription?: string;
    twitterImageUrl?: string;
    jsonLd?: Record<string, unknown>[];
    hreflang?: { locale: string; href: string }[];
    sitemapEnabled?: boolean;
    sitemapPriority?: number;
    sitemapChangeFrequency?: string;
    isActive?: boolean;
    updatedAt?: string;
}

export type SubmissionStatus = 'new' | 'in_progress' | 'closed' | 'spam';
export const STATUS_LABEL: Record<SubmissionStatus, string> = {
    new: 'New',
    in_progress: 'In progress',
    closed: 'Closed',
    spam: 'Spam'
};

export interface Attachment {
    url: string;
    name: string;
    size: number;
    mimetype: string;
}

interface InboxBase {
    _id: string;
    isRead: boolean;
    status: SubmissionStatus;
    adminNotes?: string;
    pageUrl?: string;
    userAgent?: string;
    ip?: string;
    webhook?: { status: 'sent' | 'failed' | 'skipped'; statusCode?: number; error?: string; sentAt?: string };
    attachment?: Attachment;
    createdAt: string;
    updatedAt?: string;
}

export interface FormSubmission extends InboxBase {
    formKey: string;
    formName: string;
    fields: { key: string; label: string; value: string; type?: string }[];
}

export interface ContactMessage extends InboxBase {
    fullName: string;
    email: string;
    phone: string;
    subject: string;
    message?: string;
}

export interface CareerEnquiry extends InboxBase {
    fullName: string;
    email: string;
    phone: string;
    position?: string;
    experience?: string;
    message?: string;
    cvUrl?: string;
}

export interface FormSummary {
    formKey: string;
    formName: string;
    total: number;
    new: number;
    unread: number;
    lastAt?: string;
    webhookUrl: string;
    webhookEnabled: boolean;
    notifyEmail: string;
}

export interface MediaFile {
    _id: string;
    filename: string;
    originalName?: string;
    url: string;
    mimetype: string;
    size: number;
    width?: number;
    height?: number;
    originalSize?: number;
    alt?: string;
    folder?: string;
    createdAt: string;
}

export interface MediaFolder {
    path: string;
    name: string;
    parent: string;
    count: number;
}

export interface MediaReference {
    type: string;
    id: string;
    title: string;
    path: string;
    field: string;
}

export interface GalleryItem {
    _id: string;
    album: string;
    type?: 'photo' | 'video';
    src: string;
    poster?: string;
    youtubeId?: string;
    title?: string;
    caption?: string;
    alt?: string;
    order?: number;
    isPublished?: boolean;
}

export interface Testimonial {
    _id: string;
    name: string;
    initial?: string;
    timeAgo?: string;
    reviewedAt?: string;
    text: string;
    rating?: number;
    avatarTone?: 'navy' | 'coral';
    avatarUrl?: string;
    source?: 'google' | 'manual';
    sourceUrl?: string;
    order?: number;
    isPublished?: boolean;
}

export interface NavItem {
    label: string;
    href: string;
    external?: boolean;
}

export interface NavMenu {
    key: string;
    label?: string;
    items?: NavItem[];
    columns?: { title: string; items: NavItem[] }[];
    ctas?: { key: string; label: string; href: string }[];
    extras?: Record<string, unknown>;
    updatedAt?: string;
}

export interface SiteSettings {
    name: string;
    shortName?: string;
    title?: string;
    description?: string;
    url?: string;
    locale?: string;
    founded?: number;
    phone?: { display: string; href: string };
    phones?: { display: string; href: string }[];
    email?: string;
    address?: string;
    whatsapp?: { display: string; number: string; href: string };
    companyRegistration?: string;
    developer?: string;
    socials?: Record<string, string>;
    youtubeShorts?: string;
    googleReviews?: {
        rating: string;
        count: string;
        url: string;
        name?: string;
        avatar?: ImageAsset;
        writeReviewLabel?: string;
    };
    businessHours?: string[];
    defaultOgImage?: ImageAsset;
    themeColor?: string;
}

export interface PageDoc {
    _id?: string;
    slug: string;
    title: string;
    path?: string;
    status?: 'draft' | 'published';
    sections?: Record<string, unknown>;
    updatedAt?: string;
}

interface Split {
    total: number;
    published: number;
    draft: number;
}
export interface InboxCounts {
    total: number;
    new: number;
    unread: number;
}
export interface RecentSubmission {
    kind: 'form' | 'contact' | 'career';
    id: string;
    title: string;
    subtitle: string;
    formKey?: string;
    status: SubmissionStatus;
    isRead: boolean;
    createdAt: string;
}
export interface Stats {
    content: {
        courses: Split;
        blogPosts: Split;
        seoEntries: number;
        pages: number;
        testimonials: Split;
        gallery: number;
        media: { total: number; bytes: number };
    };
    inbox: {
        forms: InboxCounts;
        contacts: InboxCounts;
        careerEnquiries: InboxCounts;
        recent: RecentSubmission[];
    } | null;
    users: number | null;
}
