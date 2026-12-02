import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { Heading, Text } from '@/components/shared/typography';
import { blogIntro as blogIntroFallback } from '@/content/blog';
import { type BlogPage, getPageSection } from '@/lib/api';

import { BlogCard } from './blog-card';
import { BlogPagination } from './blog-pagination';

/** "Our Blog / Latest Insights & Student Guides" split header, 3-column article grid and pagination. */
export async function LatestInsightsSection({ blogPage }: { blogPage: BlogPage }) {
    const blogIntro = await getPageSection('blog', 'blogIntro', blogIntroFallback);
    return (
        <section className='bg-surface py-14 lg:py-20'>
            <Container>
                <div className='flex flex-col gap-4 p-3 lg:flex-row lg:justify-between lg:gap-[60px]'>
                    <Reveal animation='fadeInLeft' className='lg:flex-1 lg:p-2.5'>
                        <Text variant='body' tone='coral'>
                            {blogIntro.eyebrow}
                        </Text>
                        <Heading variant='h2' tone='ink' className='mt-4 lg:w-3/5'>
                            {blogIntro.title}
                        </Heading>
                    </Reveal>
                    <Reveal animation='fadeInRight' delay={stagger(1)} className='lg:flex-1 lg:p-2.5'>
                        <Text variant='lead' className='lg:mt-4 lg:w-[89%]'>
                            {blogIntro.description}
                        </Text>
                    </Reveal>
                </div>
                <div className='p-3'>
                    <ul className='grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3'>
                        {blogPage.posts.map((post, index) => (
                            <Reveal key={post.href} as='li' delay={stagger(index, 3)}>
                                <BlogCard post={post} />
                            </Reveal>
                        ))}
                    </ul>
                    <Reveal animation='fadeIn'>
                        <BlogPagination links={blogPage.pagination} />
                    </Reveal>
                </div>
            </Container>
        </section>
    );
}
