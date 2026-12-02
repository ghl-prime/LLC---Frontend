import type { ReactNode } from 'react';

import Image from 'next/image';
import Link from 'next/link';

import { Heading, Text } from '@/components/shared/typography';
import type { BlogCardData } from '@/lib/api';

const cardClasses =
    'flex h-full flex-col overflow-hidden rounded-xl bg-surface-alt transition duration-300 hover:-translate-y-1 hover:shadow-raised';

/** Internal posts use client navigation; the static fallback cards open the live article in a new tab. */
function CardLink({ href, children }: { href: string; children: ReactNode }) {
    if (href.startsWith('http')) {
        return (
            <a href={href} target='_blank' rel='noopener noreferrer' className={cardClasses}>
                {children}
            </a>
        );
    }
    return (
        <Link href={href} className={cardClasses}>
            {children}
        </Link>
    );
}

/** Live blog card: grey 16px-radius card, 260px photo, two-line clamped title, "author | date" meta row. */
export function BlogCard({ post }: { post: BlogCardData }) {
    return (
        <CardLink href={post.href}>
            <div className='relative h-[260px] w-full shrink-0 overflow-hidden rounded-t-xl bg-surface-alt'>
                {post.image ? (
                    <Image
                        src={post.image.src}
                        alt={post.image.alt}
                        fill
                        sizes='(min-width: 1024px) 365px, (min-width: 768px) 50vw, 100vw'
                        className='object-cover'
                    />
                ) : null}
            </div>
            <div className='flex flex-1 flex-col justify-between'>
                <Heading as='h3' variant='h3' tone='ink' className='line-clamp-2 px-4 pt-4'>
                    {post.title}
                </Heading>
                <Text as='div' variant='body' tone='ink' className='flex flex-wrap items-center p-4'>
                    <span>{post.author}</span>
                    <span className='mx-2 h-[13px] w-0.5 bg-ink-muted' aria-hidden='true' />
                    <time>{post.date}</time>
                </Text>
            </div>
        </CardLink>
    );
}
