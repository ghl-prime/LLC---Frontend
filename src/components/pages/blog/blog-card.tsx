import Image from 'next/image';

import { Heading, Text } from '@/components/shared/typography';
import type { BlogArticle } from '@/content/blog';

/** Live blog card: grey 16px-radius card, 260px photo, two-line clamped title, "author | date" meta row. */
export function BlogCard({ post }: { post: BlogArticle }) {
    return (
        <a
            href={post.href}
            target='_blank'
            rel='noopener noreferrer'
            className='flex h-full flex-col overflow-hidden rounded-xl bg-surface-alt transition duration-300 hover:-translate-y-1 hover:shadow-raised'>
            <div className='relative h-[260px] w-full shrink-0 overflow-hidden rounded-t-xl'>
                <Image
                    src={post.image.src}
                    alt={post.image.alt}
                    fill
                    sizes='(min-width: 1024px) 365px, (min-width: 768px) 50vw, 100vw'
                    className='object-cover'
                />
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
        </a>
    );
}
