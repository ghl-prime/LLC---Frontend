import type { BlogPost, ImageAsset } from '@/types';

export const blogMetadata = {
    title: 'Blog & Resources',
    description:
        'Stay up to date with expert admissions advice, UK visa updates, and practical guides to help you succeed throughout your university journey.'
} as const;

export const blogHero = {
    title: 'Blog & Resources',
    image: { src: '/images/blog/hero.webp', alt: 'University students exploring London' } satisfies ImageAsset
} as const;

export const blogIntro = {
    eyebrow: 'Our Blog',
    title: 'Latest Insights & Student Guides',
    description:
        'Stay up to date with expert admissions advice, UK visa updates, and practical guides to help you succeed throughout your university journey.'
} as const;

/** A blog card. We have no article pages yet, so each card opens the live article in a new tab. */
export interface BlogArticle extends BlogPost {
    href: string;
}

const LIVE_SITE = 'https://londonlanguageclub.co.uk';

/** Full titles as on the live site (the cards clamp them to two lines). */
export const blogPosts: ReadonlyArray<BlogArticle> = [
    {
        title: 'English Language Courses in London for International Students',
        image: { src: '/images/blog/english-language-courses-london.jpg', alt: 'English Language Courses in London' },
        author: 'LLC Team',
        date: 'October 20, 2026',
        href: `${LIVE_SITE}/english-language-courses-in-london-for-international-students-copy-url-slug/`
    },
    {
        title: 'Russell Group Universities: Does It Really Matter?',
        image: { src: '/images/blog/russell-group-universities.jpg', alt: 'Russell Group Universities' },
        author: 'LLC Team',
        date: 'October 18, 2026',
        href: `${LIVE_SITE}/russell-group-universities/`
    },
    {
        title: 'How to Start a Personal Statement: Openings That Actually Work in 2027',
        image: { src: '/images/blog/personal-statement-openings.jpg', alt: 'How to Start a Personal Statement' },
        author: 'LLC Team',
        date: 'October 15, 2026',
        href: `${LIVE_SITE}/how-to-start-a-personal-statement/`
    },
    {
        title: 'UK University Open Days: How to Get Real Value From a Visit',
        image: { src: '/images/blog/university-open-days.jpg', alt: 'UK University Open Days' },
        author: 'LLC Team',
        date: 'October 13, 2026',
        href: `${LIVE_SITE}/uk-university-open-days/`
    },
    {
        title: 'How to Choose Your 5 UCAS Choices Strategically',
        image: { src: '/images/blog/ucas-choices.jpg', alt: 'How to Choose Your 5 UCAS Choices Strategically' },
        author: 'LLC Team',
        date: 'October 10, 2026',
        href: `${LIVE_SITE}/how-to-choose-your-5-ucas-choices/`
    },
    {
        title: 'Criminology and Psychology Degree UK: What It Involves and Where It Leads',
        image: { src: '/images/blog/criminology-psychology-degree.jpg', alt: 'Criminology and Psychology Degree UK' },
        author: 'LLC Team',
        date: 'October 8, 2026',
        href: `${LIVE_SITE}/londonlanguageclub-co-uk-criminology-and-psychology-degree-uk/`
    }
];

export interface BlogPageLink {
    label: string;
    /** Set for pages that only exist on the live blog (opened in a new tab). */
    href?: string;
    current?: boolean;
    ellipsis?: boolean;
}

/** Pagination as on the live site. Page 1 is ours; older pages only exist on the live blog. */
export const blogPagination: ReadonlyArray<BlogPageLink> = [
    { label: '1', current: true },
    { label: '2', href: `${LIVE_SITE}/blog/2/` },
    { label: '3', href: `${LIVE_SITE}/blog/3/` },
    { label: '…', ellipsis: true },
    { label: '5', href: `${LIVE_SITE}/blog/5/` }
];
