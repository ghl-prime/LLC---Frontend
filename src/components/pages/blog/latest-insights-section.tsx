import Image from 'next/image';
import Link from 'next/link';

import { ArrowRight, ChevronRight, Clock3, Newspaper } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { blogHero as blogHeroFallback, blogIntro as blogIntroFallback } from '@/content/blog';
import { type BlogPage, getPageSection } from '@/lib/api';

import { BlogCard, BlogRow, PostLink } from './blog-card';
import { BlogPagination } from './blog-pagination';

/** Posts beside the featured story on page 1. */
const SIDE_COUNT = 2;

/**
 * Blog listing. Page 1: a white editorial header, then the newest post as a large image-led story with the next two
 * as compact rows beside it, then the rest on a tinted 3-column grid of white cards. Later pages: header + grid.
 */
export async function LatestInsightsSection({ blogPage, page = 1 }: { blogPage: BlogPage; page?: number }) {
    const [hero, intro] = await Promise.all([
        getPageSection('blog', 'blogHero', blogHeroFallback),
        getPageSection('blog', 'blogIntro', blogIntroFallback)
    ]);
    const showFeature = page === 1 && blogPage.posts.length > SIDE_COUNT + 1;
    const [featured] = blogPage.posts;
    const side = showFeature ? blogPage.posts.slice(1, 1 + SIDE_COUNT) : [];
    const rest = showFeature ? blogPage.posts.slice(1 + SIDE_COUNT) : blogPage.posts;

    return (
        <>
            <section className='bg-white pt-8 pb-14 lg:pt-12 lg:pb-20'>
                <Container size='wide'>
                    <nav aria-label='Breadcrumb'>
                        <ol className='flex items-center gap-1.5 text-sm text-ink-muted'>
                            <li>
                                <Link href='/' className='transition-colors duration-150 hover:text-navy'>
                                    Home
                                </Link>
                            </li>
                            <li className='flex items-center gap-1.5'>
                                <ChevronRight className='size-3.5' aria-hidden='true' />
                                <span aria-current='page' className='text-navy'>
                                    {page > 1 ? `Blog, page ${page}` : 'Blog'}
                                </span>
                            </li>
                        </ol>
                    </nav>

                    <div className='mt-8 flex flex-col gap-5 border-b border-line pb-10 lg:mt-10 lg:flex-row lg:items-end lg:justify-between lg:gap-16 lg:pb-12'>
                        <Reveal>
                            <p className='inline-flex w-fit items-center gap-2 rounded-[5px] bg-coral-soft px-3 py-1.5 text-sm font-semibold text-coral'>
                                <Newspaper className='size-4' aria-hidden='true' />
                                {intro.title}
                            </p>
                            <h1 className='mt-5 font-poppins text-[40px] leading-[1.05] font-semibold tracking-[-0.01em] text-navy sm:text-[52px] lg:text-[60px]'>
                                {hero.title}
                            </h1>
                        </Reveal>
                        <Reveal delay={stagger(1)}>
                            <p className='max-w-[30rem] text-[17px] leading-[1.7] text-pretty text-ink-muted'>
                                {intro.description}
                            </p>
                        </Reveal>
                    </div>

                    {showFeature && featured ? (
                        <div className='mt-10 grid gap-10 lg:mt-12 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-12'>
                            <Reveal delay={stagger(1)}>
                                <PostLink
                                    href={featured.href}
                                    className='group relative isolate flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-[20px] bg-navy p-6 text-white focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-4 focus-visible:outline-none sm:aspect-[16/11] sm:p-9'>
                                    {featured.image ? (
                                        <Image
                                            src={featured.image.src}
                                            alt={featured.image.alt}
                                            fill
                                            priority
                                            sizes='(min-width: 1024px) 760px, 100vw'
                                            className='-z-20 object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]'
                                        />
                                    ) : null}
                                    <span
                                        aria-hidden='true'
                                        className='absolute inset-0 -z-10 bg-gradient-to-t from-navy-dark via-navy-dark/55 to-transparent'
                                    />
                                    <span className='flex flex-wrap items-center gap-2 text-xs font-semibold'>
                                        <span className='rounded-[5px] bg-coral px-2.5 py-1'>Latest article</span>
                                        {featured.category ? (
                                            <span className='rounded-[5px] bg-white/15 px-2.5 py-1 backdrop-blur-sm'>
                                                {featured.category}
                                            </span>
                                        ) : null}
                                    </span>
                                    <h2 className='mt-4 max-w-[30ch] font-poppins text-[24px] leading-tight font-semibold text-balance sm:text-[32px]'>
                                        {featured.title}
                                    </h2>
                                    {featured.excerpt ? (
                                        <p className='mt-3 line-clamp-2 max-w-[56ch] text-[15px] leading-relaxed text-white/75 max-sm:hidden'>
                                            {featured.excerpt}
                                        </p>
                                    ) : null}
                                    <span className='mt-6 flex flex-wrap items-center justify-between gap-4'>
                                        <span className='flex items-center gap-3 text-[13px] text-white/70'>
                                            {featured.date ? <time>{featured.date}</time> : null}
                                            {featured.readingMinutes ? (
                                                <span className='inline-flex items-center gap-1'>
                                                    <Clock3 className='size-3.5' aria-hidden='true' />
                                                    {featured.readingMinutes} min read
                                                </span>
                                            ) : null}
                                        </span>
                                        <span className='inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-navy transition-colors duration-300 group-hover:bg-coral group-hover:text-white'>
                                            Read the article
                                            <ArrowRight
                                                className='size-4 transition-transform duration-200 group-hover:translate-x-0.5'
                                                aria-hidden='true'
                                            />
                                        </span>
                                    </span>
                                </PostLink>
                            </Reveal>

                            <div className='flex flex-col'>
                                <h2 className='font-poppins text-lg font-semibold text-navy'>Most recent</h2>
                                <ul className='mt-5 flex flex-1 flex-col divide-y divide-line'>
                                    {side.map((post, index) => (
                                        <Reveal
                                            as='li'
                                            key={post.href}
                                            delay={stagger(index + 2)}
                                            className='flex flex-1 items-center py-6 first:pt-0'>
                                            <BlogRow post={post} />
                                        </Reveal>
                                    ))}
                                </ul>
                                <a
                                    href='#more-articles'
                                    className='mt-6 inline-flex w-fit items-center gap-2 text-sm font-semibold text-navy underline underline-offset-4 transition-colors duration-150 hover:text-coral'>
                                    Browse all articles
                                    <ArrowRight className='size-4 rotate-90' aria-hidden='true' />
                                </a>
                            </div>
                        </div>
                    ) : null}
                </Container>
            </section>

            <section id='more-articles' aria-label='More articles' className='bg-[#F6F7FB] py-16 lg:py-24'>
                <Container size='wide'>
                    {showFeature ? (
                        <h2 className='mb-10 font-poppins text-[26px] font-semibold text-navy sm:text-[30px]'>
                            More guides and updates
                        </h2>
                    ) : null}
                    <ul className='grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8'>
                        {rest.map((post, index) => (
                            <Reveal key={post.href} as='li' delay={stagger(index % 3, 3)}>
                                <BlogCard post={post} />
                            </Reveal>
                        ))}
                    </ul>
                    <BlogPagination links={blogPage.pagination} />
                </Container>
            </section>
        </>
    );
}
