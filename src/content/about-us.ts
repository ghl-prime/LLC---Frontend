import { homeStats } from '@/content/home';
import type { Faq, ImageAsset, LinkAction, Stat } from '@/types';

export const aboutMetadata = {
    title: 'About Us',
    description:
        'Founded in 2017, the London Language Club (LLC) serves as an educational representative for several prestigious colleges and universities, guiding students towards UK universities.'
} as const;

export const aboutHero = {
    title: 'About Us',
    image: { src: '/images/about/hero.webp', alt: 'Graduating student smiling' } satisfies ImageAsset
} as const;

/** One tile of the live 2×2 overview matrix. */
export interface MatrixTile {
    title: string;
    description: string;
    icon: { src: string; width: number; height: number };
    /** `light` = soft grey tile with navy copy; the others are photo tiles with a tinted overlay. */
    tone: 'light' | 'navy' | 'dark' | 'frosted';
    backdrop?: string;
    /** The live "Application Assistance" title is set in Poppins (an Elementor override); kept for parity. */
    poppinsTitle?: boolean;
}

export const aboutOverview = {
    matrix: [
        {
            icon: { src: '/images/about/icons/uk-student-recruitment.webp', width: 63, height: 63 },
            title: 'UK Student Recruitment',
            description: 'Connecting students with leading universities and colleges across the United Kingdom.',
            tone: 'light'
        },
        {
            icon: { src: '/images/about/icons/guidance-support.webp', width: 50, height: 62 },
            title: 'Guidance & Support',
            description:
                'Helping students make informed decisions about their study options and university choices in the UK.',
            tone: 'navy',
            backdrop: '/images/about/matrix-backdrop.webp'
        },
        {
            icon: { src: '/images/about/icons/application-assistance.webp', width: 50, height: 50 },
            title: 'Application Assistance',
            description: 'Assisting students in navigating the admission formalities smoothly.',
            tone: 'dark',
            backdrop: '/images/about/application-assistance.webp',
            poppinsTitle: true
        },
        {
            icon: { src: '/images/about/icons/independent-advice.webp', width: 63, height: 63 },
            title: 'Independent & Honest Advice',
            description:
                'Providing transparent, unbiased guidance on UK universities, entry requirements, and available programmes.',
            tone: 'frosted',
            backdrop: '/images/about/honest-advice.webp'
        }
    ] satisfies MatrixTile[],
    eyebrow: 'About LLC',
    title: 'London Language Club Guiding Students Towards UK Universities',
    paragraphs: {
        firstBefore: 'Founded in 2017, the ',
        firstHighlight: { label: 'London Language Club (LLC)', href: '/' } satisfies LinkAction,
        firstAfter:
            ' serves as an educational representative for several prestigious colleges and universities, facilitating student recruitment across the globe. Our role involves guiding potential students in making well-informed decisions about their choice of study and assisting them in navigating the formalities associated with applying for admission to their preferred institutions.',
        second: 'We are dedicated to offering independent and honest advice to prospective students regarding colleges, universities, and their respective programmes.'
    },
    supportLabel: 'Get Support',
    supportIcon: '/images/about/icons/get-support.svg'
} as const;

/**
 * Live counters animate from 0 to these values (`data-to-value` 1000 / 15 / 50 / 8) — the same final figures as
 * the Home stats band, so both About rows reuse them.
 */
export const aboutStats: ReadonlyArray<Stat> = homeStats;

export const missionVision = {
    eyebrow: 'Our Mission & Vision',
    crest: { src: '/images/brand/llc-crest.webp', alt: 'London Language Club crest' },
    title: 'Helping You Step Into a Brighter Future',
    mission: {
        title: 'Our Mission',
        text: 'At the London Language Club (LLC), our mission is to empower students in pursuing higher education by providing expert guidance, transparent information, and personalised assistance throughout the admission process.'
    },
    vision: {
        title: 'Our Vision',
        text: 'Our vision is to be the premier educational representative, fostering a community where aspiring minds receive transparent, honest advice. We aspire to continue facilitating seamless student recruitment, empowering individuals to step into a brighter future.'
    }
} as const;

export const studentPortfolio = {
    eyebrow: 'Student Portfolio',
    title: 'Celebrating The Success of Our UK-Bound Students',
    description:
        'Welcoming learners from diverse nationalities and backgrounds, we empower them to achieve success at top universities across the United Kingdom.',
    bulletIcon: '/images/about/icons/flag-bullet.svg',
    points: [
        'LLC’s vibrant and welcoming student community reflects a rich mix of learners who have chosen to study in the UK.',
        'Our diverse portfolio includes students from various cultural and ethnic backgrounds, proudly celebrating inclusivity and global representation.',
        'This supportive environment highlights equality, opportunity, and academic success, helping every student thrive in their UK education journey.'
    ],
    image: {
        src: '/images/about/student-portfolio.webp',
        alt: 'Diverse group of UK-bound university students'
    } satisfies ImageAsset
} as const;

export const geographicCoverage = {
    eyebrow: 'Geographic Coverage',
    title: 'Our UK Network Connecting Students to Leading Universities',
    highlight: { label: 'The London Language Club (LLC)', href: '/' } satisfies LinkAction,
    textAfter:
        ' has established strong collaborative alliances with renowned universities and colleges across the United Kingdom. At LLC, we offer an inclusive range of flexible entry options, diverse campuses, and a wide array of programs designed to meet the distinctive educational needs of every student.',
    cta: { label: 'Explore Courses', href: '/courses' } satisfies LinkAction,
    backdrop: '/images/about/geographic-coverage-bg.webp',
    image: { src: '/images/about/uk-map.webp', alt: 'UK map with magnifying glass and compass' } satisfies ImageAsset
} as const;

/** Native `<video controls>` like the live page (no poster; `preload="metadata"`). */
export interface AboutVideo {
    src: string;
    label: string;
}

export const careerOpportunity = {
    eyebrow: 'Career Opportunity',
    title: 'Build Your Career with the University of Greater Manchester',
    textBefore:
        'Want to move forward in your career and secure better job opportunities? Join the University of Greater Manchester (Manchester campus) and ',
    link: { label: 'choose a course', href: '/courses' } satisfies LinkAction,
    textAfter:
        ' that aligns with your goals. Study just two days a week with fully funded, flexible classes and career-focused programmes designed to support real-world progression. The upcoming intake is now open, and places are limited, so early applications are encouraged.',
    cta: { label: 'Apply Now', href: '/contact' } satisfies LinkAction,
    video: {
        src: '/videos/university-of-greater-manchester.mp4',
        label: 'University of Greater Manchester upcoming intake'
    } satisfies AboutVideo
} as const;

export interface ApproachItem {
    icon: { src: string; width: number; height: number };
    title: string;
    description: string;
}

export const uniqueApproach = {
    eyebrow: 'Our Unique Approach',
    title: 'Shaping Futures Through Personalised Guidance',
    description:
        'Connecting students with the right universities while providing personalised guidance, ethical practice, and comprehensive support.',
    items: [
        {
            icon: { src: '/images/about/icons/student-alignment.svg', width: 32, height: 46 },
            title: 'Student Alignment',
            description: 'Carefully matching each student with the right university for their goals.'
        },
        {
            icon: { src: '/images/about/icons/inclusive-support.svg', width: 46, height: 46 },
            title: 'Inclusive Support',
            description: 'Providing full guidance for a smooth transition to their chosen college.'
        },
        {
            icon: { src: '/images/about/icons/ethics-diversity.svg', width: 45, height: 46 },
            title: 'Ethics & Diversity',
            description: 'Fostering an inclusive culture that values every student’s unique needs.'
        },
        {
            icon: { src: '/images/about/icons/future-success.svg', width: 60, height: 45 },
            title: 'Future Success',
            description: 'Going above and beyond to pave the way for every student towards a successful future.'
        }
    ] satisfies ApproachItem[]
} as const;

export const qualityAssurance = {
    eyebrow: 'Quality Assurance',
    title: 'Guiding Students Towards Academic Success',
    text: 'At LLC, we carefully review every application and provide complete support for all required documentation. Tailored preparation and aptitude-based placement help students transition smoothly and achieve success.',
    video: {
        src: '/videos/sunderland-upcoming-intake.mp4',
        label: 'University of Sunderland in London upcoming intake'
    } satisfies AboutVideo
} as const;

export const aboutFaq = {
    title: 'Frequently Asked Questions',
    items: [
        {
            question: 'What is London Language Club and what do you do?',
            answer: 'London Language Club (LLC) is an educational representative connecting students with leading UK universities and colleges, offering free guidance and admissions support.'
        },
        {
            question: 'Is London Language Club’s guidance service free for students?',
            answer: 'Yes, our consultation, course matching, and application support services are completely free for students.'
        },
        {
            question: 'Which countries do you recruit students from?',
            answer: 'We support both UK domestic learners and international students from across Europe, Asia, Africa, and the Middle East.'
        },
        {
            question: 'How does LLC match me with the right UK university?',
            answer: 'Our advisors review your academic background, career goals, and preferred study mode to recommend the best-fit universities and programmes.'
        },
        {
            question: 'How many students has London Language Club helped, and what is your success rate?',
            answer: 'Since 2017, LLC has guided hundreds of students into UK universities with a consistently high enrolment success rate.'
        }
    ] satisfies Faq[]
} as const;
