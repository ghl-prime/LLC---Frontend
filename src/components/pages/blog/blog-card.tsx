import type { ReactNode } from 'react';

import Image from 'next/image';
import Link from 'next/link';

import { ArrowUpRight, Clock3 } from 'lucide-react';

import type { BlogCardData } from '@/lib/api';
import { cn } from '@/lib/utils';

/** Internal posts use client navigation; the static fallback cards open the live article in a new tab. */
export function PostLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
    if (href.startsWith('http')) {
        return (
            <a href={href} target='_blank' rel='noopener noreferrer' className={className}>
                {children}
            </a>
        );
    }
    return (
        <Link href={href} className={className}>
            {children}
        </Link>
    );
}

/** Date and reading time, as one quiet meta line. */
export function PostMeta({ post, className }: { post: BlogCardData; className?: string }) {
    return (
        <p className={cn('flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-ink-muted', className)}>
            {post.date ? <time>{post.date}</time> : null}
            {post.readingMinutes ? (
                <>
                    <span aria-hidden='true' className='size-1 rounded-full bg-current opacity-40' />
                    <span className='inline-flex items-center gap-1'>
                        <Clock3 className='size-3.5' aria-hidden='true' />
                        {post.readingMinutes} min read
                    </span>
                </>
            ) : null}
        </p>
    );
}

/** Coral topic label (text only, no pill). */
export function PostTopic({ post, className }: { post: BlogCardData; className?: string }) {
    if (!post.category) return null;
    return (
        <span className={cn('text-xs font-semibold tracking-[0.06em] text-coral uppercase', className)}>
            {post.category}
        </span>
    );
}

/**
 * White card on the tinted grid: inset photo, topic, title, two-line excerpt, then a footer with the meta line and
 * an arrow chip that turns coral on hover.
 */
export function BlogCard({ post }: { post: BlogCardData }) {
    return (
        <PostLink
            href={post.href}
            className='group flex h-full flex-col rounded-[16px] border border-line bg-white p-3 transition-[box-shadow,translate] duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgb(32_50_106/0.45)] focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-4 focus-visible:outline-none'>
            <div className='relative aspect-[16/10] w-full overflow-hidden rounded-[12px] bg-surface-soft'>
                {post.image ? (
                    <Image
                        src={post.image.src}
                        alt={post.image.alt}
                        fill
                        sizes='(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw'
                        className='object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]'
                    />
                ) : null}
            </div>
            <div className='flex flex-1 flex-col px-3 pt-5 pb-3'>
                <PostTopic post={post} />
                <h3 className='mt-2 line-clamp-2 font-poppins text-lg leading-snug font-semibold text-navy'>
                    {post.title}
                </h3>
                {post.excerpt ? (
                    <p className='mt-2 line-clamp-2 text-[15px] leading-relaxed text-ink-muted'>{post.excerpt}</p>
                ) : null}
                <div className='mt-auto flex items-center justify-between gap-3 pt-5'>
                    <PostMeta post={post} />
                    <span className='flex size-9 shrink-0 items-center justify-center rounded-full bg-[#F6F7FB] text-navy transition-colors duration-300 group-hover:bg-coral group-hover:text-white'>
                        <ArrowUpRight className='size-[18px]' aria-hidden='true' />
                    </span>
                </div>
            </div>
        </PostLink>
    );
}

/** Compact row for the "Most recent" list: thumbnail, topic, two-line title, date. */
export function BlogRow({ post }: { post: BlogCardData }) {
    return (
        <PostLink
            href={post.href}
            className='group flex items-center gap-5 rounded-[12px] focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-4 focus-visible:outline-none'>
            <div className='relative aspect-[4/3] w-[132px] shrink-0 overflow-hidden rounded-[12px] bg-surface-soft sm:w-[150px]'>
                {post.image ? (
                    <Image
                        src={post.image.src}
                        alt={post.image.alt}
                        fill
                        sizes='150px'
                        className='object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]'
                    />
                ) : null}
            </div>
            <div className='min-w-0'>
                <PostTopic post={post} />
                <h3 className='mt-1.5 line-clamp-2 font-poppins text-[17px] leading-snug font-semibold text-navy transition-colors duration-200 group-hover:text-coral'>
                    {post.title}
                </h3>
                <PostMeta post={post} className='mt-2' />
            </div>
        </PostLink>
    );
}
