import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { ArrowLeft } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { CtaBanner, PageHero } from '@/components/shared';
import { PageJsonLd } from '@/components/shared/json-ld';
import { blogHero as blogHeroFallback } from '@/content/blog';
import {
    articleJsonLd,
    blogPath,
    buildMetadata,
    getBlogPost,
    getBlogSlugs,
    getPageSection,
    isBuildPhase
} from '@/lib/api';
import { NO_INDEX_ROBOTS, SITE_INDEXABLE } from '@/lib/indexing';

interface BlogPostPageProps {
    params: Promise<{ slug: string }>;
}

/** Posts published after the build render on first request and are then cached. */
export const dynamicParams = true;

export async function generateStaticParams(): Promise<Array<{ slug: string }>> {
    return (await getBlogSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
    const { slug } = await params;
    const lookup = await getBlogPost(slug);
    if (lookup.status !== 'found') return { robots: SITE_INDEXABLE ? { index: false } : NO_INDEX_ROBOTS };
    const { post } = lookup;
    return buildMetadata(blogPath(slug), {
        title: post.title,
        description: post.excerpt,
        alternates: { canonical: blogPath(slug) },
        openGraph: {
            type: 'article',
            title: post.title,
            description: post.excerpt,
            url: blogPath(slug),
            images: post.image ? [{ url: post.image.src, alt: post.image.alt }] : undefined
        }
    });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
    const { slug } = await params;
    const [lookup, blogHero] = await Promise.all([
        getBlogPost(slug),
        getPageSection('blog', 'blogHero', blogHeroFallback)
    ]);
    if (lookup.status === 'not-found') notFound();
    if (lookup.status === 'unavailable') {
        // Never fail (or cache a 404 for) a build because the API is offline; at runtime show the error page.
        if (isBuildPhase) notFound();
        throw new Error(`Blog post "${slug}" is temporarily unavailable`);
    }
    const { post } = lookup;

    return (
        <>
            <PageHero
                title={post.title}
                titleVariant='display'
                image={post.image ?? blogHero.image}
                tint
                className='lg:h-[400px]'
            />
            <article className='bg-surface py-12 lg:py-16'>
                <Container size='narrow'>
                    <div className='mb-8 flex flex-wrap items-center gap-x-2 type-body text-ink-muted'>
                        <span>{post.author}</span>
                        {post.date ? (
                            <>
                                <span className='h-[13px] w-0.5 bg-ink-muted' aria-hidden='true' />
                                <time dateTime={post.publishedAt?.toISOString()}>{post.date}</time>
                            </>
                        ) : null}
                        <span className='h-[13px] w-0.5 bg-ink-muted' aria-hidden='true' />
                        <span>{post.readingMinutes} min read</span>
                    </div>
                    <div className='blog-prose' dangerouslySetInnerHTML={{ __html: post.html }} />
                    {post.tags.length > 0 ? (
                        <ul className='mt-10 flex flex-wrap gap-2'>
                            {post.tags.map((tag) => (
                                <li
                                    key={tag}
                                    className='rounded-full bg-surface-alt px-3 py-1 type-small text-ink-muted'>
                                    {tag}
                                </li>
                            ))}
                        </ul>
                    ) : null}
                    <Link
                        href='/blog'
                        className='mt-10 inline-flex items-center gap-2 type-nav text-navy transition-colors duration-150 hover:text-coral'>
                        <ArrowLeft className='size-4' aria-hidden='true' />
                        Back to blog
                    </Link>
                </Container>
            </article>
            <CtaBanner />
            <PageJsonLd
                path={blogPath(slug)}
                breadcrumb={[
                    { name: 'Blog', path: '/blog' },
                    { name: post.title, path: blogPath(slug) }
                ]}
                fallback={articleJsonLd({
                    slug,
                    title: post.title,
                    excerpt: post.excerpt,
                    author: post.author,
                    imageUrl: post.image?.src,
                    publishedAt: post.publishedAt,
                    updatedAt: post.updatedAt,
                    faqJsonLd: post.faqJsonLd
                })}
            />
        </>
    );
}
