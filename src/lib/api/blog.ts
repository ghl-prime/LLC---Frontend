import { z } from 'zod';

import { type BlogPageLink, blogPagination, blogPosts } from '@/content/blog';
import type { ImageAsset } from '@/types';

import { apiGet } from './client';
import { TAGS, assetUrl } from './config';
import { blogCardSchema, blogPostSchema } from './schemas';
import type { ApiBlogCard, ApiBlogPost } from './types';

/** Cards per blog page (the design shows a 3 × 2 grid). */
export const BLOG_PAGE_SIZE = 9;

/** What a blog card needs. `href` is an internal route for API posts and the live article for the static fallback. */
export interface BlogCardData {
    title: string;
    image?: ImageAsset;
    author: string;
    date: string;
    href: string;
    /** Listing extras (API posts only; the static fallback leaves them out). */
    excerpt?: string;
    category?: string;
    readingMinutes?: number;
}

export interface BlogPostData extends BlogCardData {
    slug: string;
    excerpt: string;
    /** Sanitised HTML (the backend cleans it on save). */
    html: string;
    tags: ReadonlyArray<string>;
    readingMinutes: number;
    publishedAt?: Date;
    updatedAt?: Date;
    faqJsonLd?: string;
}

export const blogPath = (slug: string): string => `/blog/${slug}`;
export const blogPagePath = (page: number): string => (page <= 1 ? '/blog' : `/blog/page/${page}`);

const dateFormat = new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC'
});
const formatDate = (date: Date | undefined): string => (date ? dateFormat.format(date) : '');

const toImage = (api: ApiBlogCard['coverImage'], fallbackAlt: string): ImageAsset | undefined =>
    api ? { src: assetUrl(api.src), alt: api.alt || fallbackAlt } : undefined;

const toCard = (post: ApiBlogCard): BlogCardData => ({
    title: post.title,
    image: toImage(post.coverImage, post.title),
    author: post.author,
    date: formatDate(post.publishedAt),
    href: blogPath(post.slug),
    excerpt: post.excerpt,
    category: post.tags[0] ?? post.category,
    readingMinutes: post.readingMinutes
});

const toPost = (post: ApiBlogPost): BlogPostData => ({
    ...toCard(post),
    slug: post.slug,
    excerpt: post.excerpt,
    html: post.content,
    tags: post.tags,
    readingMinutes: post.readingMinutes,
    publishedAt: post.publishedAt,
    updatedAt: post.updatedAt,
    faqJsonLd: post.faqJsonLd
});

export interface BlogPage {
    posts: ReadonlyArray<BlogCardData>;
    pagination: ReadonlyArray<BlogPageLink>;
}

/** One page of the blog listing, newest first. Falls back to the static cards (first page only). */
export async function getBlogPage(page: number): Promise<BlogPage | undefined> {
    const result = await apiGet('/blog', z.array(blogCardSchema), {
        tags: [TAGS.blog],
        query: { page, limit: BLOG_PAGE_SIZE }
    });
    if (result.ok) {
        const totalPages = Math.max(result.meta?.totalPages ?? 1, 1);
        if (page > totalPages) return undefined;
        return { posts: result.data.map(toCard), pagination: buildPagination(page, totalPages) };
    }
    if (page > 1) return undefined;
    return { posts: blogPosts, pagination: blogPagination };
}

/** The newest `limit` posts in one request (home page). Falls back to the static cards. */
export async function getLatestPosts(limit: number): Promise<ReadonlyArray<BlogCardData>> {
    const result = await apiGet('/blog', z.array(blogCardSchema), {
        tags: [TAGS.blog],
        query: { page: 1, limit }
    });
    return result.ok ? result.data.map(toCard) : blogPosts.slice(0, limit);
}

/** Pagination links with ellipses for the current page (`1 … 4 5 6 … 11`). */
export function buildPagination(page: number, totalPages: number): ReadonlyArray<BlogPageLink> {
    if (totalPages <= 1) return [];
    const wanted = new Set([1, totalPages, page - 1, page, page + 1].filter((n) => n >= 1 && n <= totalPages));
    const numbers = [...wanted].toSorted((a, b) => a - b);
    const links: BlogPageLink[] = [];
    numbers.forEach((n, index) => {
        const previous = numbers[index - 1];
        if (previous !== undefined && n - previous > 1) links.push({ label: '…', ellipsis: true });
        links.push(n === page ? { label: String(n), current: true } : { label: String(n), href: blogPagePath(n) });
    });
    return links;
}

export type BlogLookup = { status: 'found'; post: BlogPostData } | { status: 'not-found' } | { status: 'unavailable' };

/** One published post. There is no static fallback: the old cards only link to the live site. */
export async function getBlogPost(slug: string): Promise<BlogLookup> {
    const result = await apiGet(`/blog/${encodeURIComponent(slug)}`, blogPostSchema, { tags: [TAGS.blog] });
    if (result.ok) return { status: 'found', post: toPost(result.data) };
    return { status: result.reason === 'not-found' ? 'not-found' : 'unavailable' };
}

/** Slugs of the newest posts, prerendered at build time. */
export async function getBlogSlugs(): Promise<ReadonlyArray<string>> {
    const result = await apiGet('/blog', z.array(blogCardSchema), { tags: [TAGS.blog], query: { limit: 12 } });
    return result.ok ? result.data.map((post) => post.slug) : [];
}
