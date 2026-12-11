import Image from 'next/image';
import Link from 'next/link';

import { ArrowRight, ArrowUpRight, BookOpen, MessageCircle, Newspaper } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { Eyebrow, Heading, Text } from '@/components/shared/typography';
import { Button } from '@/components/ui/button';
import { latestArticles as latestArticlesFallback } from '@/content/home';
import { getPageSection } from '@/lib/api';
import { type BlogCardData, getLatestPosts } from '@/lib/api/blog';

/** Static fallback cards point at the live site, so those open in a new tab. */
const linkProps = (href: string) => (href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {});

function Meta({
    post,
    compact = false,
    className = ''
}: {
    post: BlogCardData;
    compact?: boolean;
    className?: string;
}) {
    return (
        <p className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-muted ${className}`}>
            {post.date ? <time>{post.date}</time> : null}
            {post.date && post.author ? (
                <span aria-hidden='true' className={`h-3 w-px bg-line ${compact ? 'max-sm:hidden' : ''}`} />
            ) : null}
            {post.author ? <span className={compact ? 'max-sm:hidden' : ''}>by {post.author}</span> : null}
        </p>
    );
}

function ArticleCard({ post, readLabel }: { post: BlogCardData; readLabel: string }) {
    return (
        <Link
            href={post.href}
            {...linkProps(post.href)}
            className='group flex h-full flex-col focus-visible:outline-none'>
            <span className='relative block aspect-[4/3] overflow-hidden rounded-[5px] bg-surface-strong ring-coral ring-offset-2 group-focus-visible:ring-2'>
                {post.image ? (
                    <Image
                        src={post.image.src}
                        alt={post.image.alt}
                        fill
                        sizes='(min-width: 1024px) 340px, (min-width: 640px) 50vw, 100vw'
                        className='object-cover transition-[scale] duration-700 ease-out group-hover:scale-105 motion-reduce:group-hover:scale-100'
                    />
                ) : null}
                <span
                    aria-hidden='true'
                    className='absolute inset-0 bg-gradient-to-t from-navy-dark/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100'
                />
                <span className='absolute bottom-5 left-5 inline-flex translate-y-3 items-center gap-2 rounded-[5px] bg-white px-4 py-2 text-sm font-semibold text-navy opacity-0 shadow-lg transition-[opacity,translate] duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100'>
                    <ArrowRight className='size-4 text-coral' aria-hidden='true' />
                    {readLabel}
                </span>
            </span>
            <Meta post={post} className='mt-5' />
            <h3 className='mt-2 line-clamp-3 font-poppins text-xl leading-snug font-semibold text-navy transition-colors duration-200 group-hover:text-coral'>
                {post.title}
            </h3>
        </Link>
    );
}

function ArticleRow({ post }: { post: BlogCardData }) {
    return (
        <Link
            href={post.href}
            {...linkProps(post.href)}
            className='group grid h-full grid-cols-[112px_minmax(0,1fr)] items-center gap-5 py-5 focus-visible:outline-none sm:grid-cols-[180px_minmax(0,1fr)] lg:py-0'>
            <span className='relative block aspect-[4/3] overflow-hidden rounded-[5px] bg-surface-strong ring-coral ring-offset-2 group-focus-visible:ring-2'>
                {post.image ? (
                    <Image
                        src={post.image.src}
                        alt={post.image.alt}
                        fill
                        sizes='180px'
                        className='object-cover transition-[scale] duration-500 ease-out group-hover:scale-110 motion-reduce:group-hover:scale-100'
                    />
                ) : null}
            </span>
            <span className='flex min-w-0 items-start gap-4'>
                <span className='min-w-0 flex-1'>
                    <Meta post={post} compact />
                    <span className='mt-1.5 line-clamp-3 font-poppins text-base leading-snug font-semibold text-navy transition-colors duration-200 group-hover:text-coral lg:text-lg'>
                        {post.title}
                    </span>
                </span>
                <span className='mt-1 hidden size-9 shrink-0 items-center justify-center rounded-full border border-line text-navy transition-[background-color,border-color,color,rotate] duration-300 group-hover:rotate-45 group-hover:border-coral group-hover:bg-coral group-hover:text-white sm:flex'>
                    <ArrowUpRight className='size-4' aria-hidden='true' />
                </span>
            </span>
        </Link>
    );
}

/** Newest blog posts: four cards on the left beside a divided list of the next four, with the blog CTAs in the header. */
export async function LatestArticlesSection() {
    const copy = await getPageSection('home', 'latestArticles', latestArticlesFallback);
    const posts = (await getLatestPosts(copy.count)).slice(0, copy.count);
    if (posts.length === 0) return null;
    const cards = posts.slice(0, 4);
    const rest = posts.slice(4);

    return (
        <section className='bg-surface py-16 lg:py-24'>
            <Container>
                <div className='grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16'>
                    <div>
                        <Reveal>
                            <Eyebrow className='inline-flex w-fit items-center gap-2 rounded-[5px] bg-coral-soft px-3 py-1.5'>
                                <Newspaper className='size-4' aria-hidden='true' />
                                {copy.eyebrow}
                            </Eyebrow>
                        </Reveal>
                        <Reveal delay={stagger(1)}>
                            <Heading variant='h2' tone='ink' className='mt-4'>
                                {copy.title}
                            </Heading>
                        </Reveal>
                        <Reveal delay={stagger(2)}>
                            <Text variant='lead' className='mt-3 max-w-[600px]'>
                                {copy.intro}
                            </Text>
                        </Reveal>
                    </div>
                    <Reveal delay={stagger(3)} className='flex flex-wrap gap-2.5 max-sm:[&_a]:px-4'>
                        <Button asChild variant='primary' size='cta'>
                            <Link href={copy.cta.href}>
                                <BookOpen className='size-4' aria-hidden='true' />
                                {copy.cta.label}
                            </Link>
                        </Button>
                        <Button asChild size='cta' variant='outlineNavy'>
                            <Link href={copy.secondaryCta.href}>
                                <MessageCircle className='size-4' aria-hidden='true' />
                                {copy.secondaryCta.label}
                            </Link>
                        </Button>
                    </Reveal>
                </div>

                <div className='mt-10 grid gap-10 lg:mt-14 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-14'>
                    <ul className='grid gap-8 sm:grid-cols-2 sm:gap-6'>
                        {cards.map((post, index) => (
                            <Reveal key={post.href} as='li' delay={stagger(index, 4)}>
                                <ArticleCard post={post} readLabel={copy.readLabel} />
                            </Reveal>
                        ))}
                    </ul>
                    {rest.length > 0 ? (
                        <ul className='-my-5 divide-y divide-line lg:my-0 lg:grid lg:grid-rows-4'>
                            {rest.map((post, index) => (
                                <Reveal key={post.href} as='li' delay={stagger(index, 6)}>
                                    <ArticleRow post={post} />
                                </Reveal>
                            ))}
                        </ul>
                    ) : null}
                </div>
            </Container>
        </section>
    );
}
