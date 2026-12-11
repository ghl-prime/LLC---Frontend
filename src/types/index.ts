import type { LucideIcon } from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  Primitives                                                         */
/* ------------------------------------------------------------------ */

export interface ImageAsset {
    src: string;
    alt: string;
}

export interface NavItem {
    label: string;
    href: string;
    external?: boolean;
}

export interface LinkAction {
    label: string;
    href: string;
}

export interface ContactLine {
    icon: LucideIcon;
    label: string;
    href?: string;
}

/* ------------------------------------------------------------------ */
/*  Reusable content blocks                                            */
/* ------------------------------------------------------------------ */

export interface SectionIntro {
    eyebrow?: string;
    title: string;
    description?: string;
}

export interface Feature {
    icon: LucideIcon;
    title: string;
    description: string;
}

export interface Stat {
    label: string;
    value: string;
    caption: string;
}

export interface Faq {
    question: string;
    answer: string;
}

export interface Review {
    name: string;
    /** Reviewer photo (downloaded from the live site's Google reviews widget). */
    avatar: string;
    /** ISO date (YYYY-MM-DD); the slider renders it as "2 months ago", like the live widget. */
    date: string;
    text: string;
    /** 1-5 stars (defaults to 5). */
    rating?: number;
}

export interface Video {
    poster: ImageAsset;
    /** Running time shown on the player bar, e.g. `0:46`. */
    duration?: string;
    /** Self-hosted MP4 path under `public/videos`. */
    src?: string;
    /** YouTube video id. When neither `src` nor `youtubeId` is set, the play button links to the YouTube channel. */
    youtubeId?: string;
}

export interface VideoShort extends Video {
    title: string;
    caption: string;
}

/* ------------------------------------------------------------------ */
/*  Languages                                                          */
/* ------------------------------------------------------------------ */

export interface Language {
    name: string;
    /** Greeting shown in the hover bubble (live site). */
    greeting: string;
    /** Circular flag SVG extracted from the live site. */
    flagSrc: string;
}

/** Icon-led card whose icon is an SVG asset from the live site. */
export interface IconCard {
    iconSrc: string;
    title: string;
    description: string;
    href?: string;
}

/* ------------------------------------------------------------------ */
/*  Courses                                                            */
/* ------------------------------------------------------------------ */

export type CourseCategory =
    | 'Business & Management'
    | 'Computing & Technology'
    | 'Health & Social Care'
    | 'Psychology'
    | 'Fashion & Creative Arts'
    | 'Music and Performing Arts'
    | 'Hospitality & Tourism'
    | 'Law'
    | 'Construction & Built Environment'
    | 'Foundation & Pathways';

export interface CurriculumModule {
    title: string;
    description?: string;
}

export interface Course {
    slug: string;
    /** Full title as shown on course cards and the detail page. */
    title: string;
    /** Shorter label used in the Courses directory (defaults to `title`). */
    directoryTitle?: string;
    /** Category name (one of the dashboard's course categories). */
    category: CourseCategory | (string & {});
    /** Study level, e.g. `Undergraduate` (API courses). */
    level?: string;
    /** Quick-facts rows and tuition-fee rows from the dashboard (API courses). */
    facts?: ReadonlyArray<{ label: string; value: string }>;
    fees?: ReadonlyArray<{ label: string; value: string }>;
    image?: ImageAsset;
    description?: string;
    duration?: string;
    /** Not present in the design export - supply from the university prospectus. */
    highlights: ReadonlyArray<string>;
    /** Not present in the design export - supply from the university prospectus. */
    curriculum: ReadonlyArray<CurriculumModule>;
    /** Position in the Courses directory list; `undefined` = not listed in the directory. */
    directoryOrder?: number;
    /** Position in the Home "featured courses" grid; `undefined` = not featured. */
    featuredOrder?: number;
    /** Detail-page tabs (About, Quick facts, Modules, …) imported verbatim from the live course page. */
    tabs?: ReadonlyArray<CourseTab>;
    /** Detail-page banner photo; defaults to `courseDetailPage.hero.image`. */
    heroImage?: ImageAsset;
}

/* ------------------------------------------------------------------ */
/*  Blog                                                               */
/* ------------------------------------------------------------------ */

export interface BlogPost {
    title: string;
    image: ImageAsset;
    author: string;
    date: string;
}

/* ------------------------------------------------------------------ */
/*  Course detail tabs                                                 */
/* ------------------------------------------------------------------ */

/**
 * One content block of a course-detail tab. `content` uses a tiny markup: blocks separated by a blank line,
 * `- ` bullet / `+ ` numbered list lines, `### ` sub-headings, `**bold**`, `[text](href)` and `
` line breaks.
 */
export type CourseBlock =
    | { type: 'heading'; text: string }
    | { type: 'text'; content: string }
    | { type: 'accordion'; title: string; content: string }
    | { type: 'chip'; text: string };

export interface CourseTab {
    label: string;
    /** Each section is one live container: the first renders as the bordered card, the rest sit below it. */
    sections: ReadonlyArray<ReadonlyArray<CourseBlock>>;
}
