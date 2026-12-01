import { sharedImages } from '@/content/shared';
import type { IconCard, ImageAsset, LinkAction, Review, Stat, VideoShort } from '@/types';

/**
 * Home page copy. Text comes from the design export ("content is valid"); section structure, extra design text
 * (e.g. "Subject Areas") and media come from the live site.
 */

export const homeMetadata = {
    title: 'London Language Club — Free Expert UK University Guidance',
    description:
        'London Language Club: Find Your Perfect UK University Course - Free Expert Guidance. Free, personalised support to choose the right course, apply with confidence, and succeed at top UK universities.'
} as const;

/** Full-width intro video with "Tap to Unmute" prompt (live site). */
export const homeHero = {
    videoSrc: '/videos/hero.mp4',
    poster: sharedImages.studentsCorridor,
    unmuteLabel: 'Tap to Unmute'
} as const;

export const homeIntroHeadline = 'London Language Club: Find Your Perfect UK University Course - Free Expert Guidance';

export const homeAbout = {
    eyebrow: 'About London Language Club',
    eyebrowHref: '/about-us',
    title: 'Why Students Choose London Language Club',
    teamImage: {
        src: '/images/home/advisors.webp',
        alt: 'London Language Club education advisors'
    } satisfies ImageAsset,
    progress: [
        { label: 'University Admissions Success', value: 95 },
        { label: 'Application & Compliance Accuracy', value: 99 },
        { label: 'One-to-One Counselling Satisfaction', value: 98 }
    ],
    lead: {
        before: 'We provide free, personalised guidance to help you choose the right course, ',
        link: { label: 'apply with confidence', href: '/courses' } satisfies LinkAction,
        after: ', and succeed at top UK universities.'
    },
    cardsTop: [
        {
            iconSrc: '/images/icons/about-end-to-end.svg',
            title: 'End-to-End Guidance',
            description: 'We handle every step of your application.'
        },
        {
            iconSrc: '/images/icons/about-diverse-team.svg',
            title: 'Diverse Team',
            description: 'Friendly consultants with global expertise.'
        }
    ] satisfies IconCard[],
    collabImage: sharedImages.studentsCollaborating,
    cardsBottom: [
        {
            iconSrc: '/images/icons/about-proven-success.svg',
            title: 'Proven Success',
            description: 'Hundreds of students placed in top UK universities.'
        },
        {
            iconSrc: '/images/icons/about-established.svg',
            title: 'Established in 2017',
            description: 'Years of experience with international admissions.'
        }
    ] satisfies IconCard[],
    cta: { label: 'More About Us', href: '/about-us' } satisfies LinkAction
} as const;

export const homeStats: ReadonlyArray<Stat> = [
    { label: 'Successfully Enrolled', value: '1,000+', caption: 'Across UK Universities' },
    { label: 'Languages Supported', value: '15+', caption: 'For Global Students' },
    { label: 'UK Universities & Colleges', value: '50+', caption: 'Trusted Partnerships' },
    { label: 'Years of Experience', value: '8+', caption: 'In Student Recruitment' }
];

export const homeStatsBackdrop = sharedImages.studentsCorridor;

export const studyFlexibly = {
    eyebrow: 'Start Your Journey',
    title: 'Study Flexibly and Build Your Future in the UK',
    subjects: [
        'Business & Management',
        'Computing & Technology',
        'Health & Social Care',
        'Psychology',
        'Fashion & Creative Arts',
        'Music and Performing Arts'
    ],
    subjectsHref: '/courses',
    intro: 'Choose from flexible class schedules and career-focused courses, with expert guidance and funding options to support your goals.',
    video: {
        title: 'London Language Club',
        src: '/videos/llc-intro.mp4'
    }
} as const;

export const keyServices = {
    eyebrow: 'Our Key Services',
    title: 'Take The Next Step Towards Your UK University Journey',
    description:
        'We make admissions simple with free guidance, multilingual support and trusted partnerships across the UK.',
    items: [
        {
            iconSrc: '/images/icons/finding-university.svg',
            title: 'Finding the Right University',
            description: 'We match you with universities that fit your career goals and budget.'
        },
        {
            iconSrc: '/images/icons/course-selection.svg',
            title: 'Course Selection',
            description: 'Explore programmes tailored to your future.',
            href: '/courses'
        },
        {
            iconSrc: '/images/icons/document-preparation.svg',
            title: 'Document Preparation',
            description: 'Hassle-free documentation and compliance checking.',
            href: '/services'
        },
        {
            iconSrc: '/images/icons/interview-preparation.svg',
            title: 'Interview Preparation',
            description: 'Build confidence with mock interviews and coaching.'
        },
        {
            iconSrc: '/images/icons/preparation-classes.svg',
            title: 'Preparation Classes',
            description: 'Get ready for academic and language requirements.'
        },
        {
            iconSrc: '/images/icons/one-to-one-counselling.svg',
            title: 'One-to-One Counselling',
            description: 'Personalised support for your journey.',
            href: '/contact'
        }
    ] satisfies IconCard[]
} as const;

/** Two auto-scrolling course rows, in the same order as the live site. */
export const subjectAreas = {
    eyebrow: 'Subject Areas',
    title: 'Explore Subject Areas by Interest',
    intro: 'Explore courses from Business to Science and Arts. Choose what inspires you and start your UK journey.',
    rows: [
        [
            'foundation-degree-health-and-care-management-fdsc',
            'foundation-degree-computing-and-digital-futures-fdsc',
            'foundation-degree-business-and-innovation-fda',
            'hnd-construction-management',
            'hnd-digital-technologies-cyber-security',
            'tourism-and-events-management-fda',
            'foundation-degree-hospitality-and-event-management-fda'
        ],
        [
            'bsc-hons-digital-marketing-and-management',
            'bsc-hons-supply-chain-management',
            'ba-hons-criminology-and-psychology',
            'bsc-hons-project-management',
            'bsc-hons-psychology',
            'bsc-hons-computing',
            'llb-hons-law',
            'bsc-hons-accounting-and-finance',
            'ba-hons-graphic-design'
        ]
    ],
    cardCta: 'more details',
    cta: { label: 'Explore Subjects', href: '/courses' } satisfies LinkAction
} as const;

export const whyChooseBanner = {
    title: 'Why Students Choose LLC',
    textBefore: 'At ',
    link: { label: 'London Language Club', href: '/about-us' } satisfies LinkAction,
    textAfter:
        ', we support students at every stage of their UK university course journey – from choosing the right course and preparing applications to verifying documents and getting ready for interviews. Our experienced team provides personalised guidance to help each student find the university that best fits their goals, interests, and qualifications.',
    cta: { label: 'About Us', href: '/about-us' } satisfies LinkAction,
    image: sharedImages.graduate
} as const;

export const videoShorts = {
    title: 'Find Out More About Us',
    description: 'Explore helpful insights, experiences, and opportunities shared by our community.',
    items: [
        {
            title: 'Untitled #shorts',
            caption: 'At London Language Club',
            youtubeId: '2X8yLzsykM4',
            poster: { src: '/images/home/short-1.jpg', alt: 'London Language Club YouTube short 1' }
        },
        {
            title: 'Untitled #shorts',
            caption: 'Free University Support',
            youtubeId: 'zEUDJqqEM2k',
            poster: { src: '/images/home/short-2.jpg', alt: 'London Language Club YouTube short 2' }
        },
        {
            title: 'Want to study with us?',
            caption: 'Apply With Confidence',
            youtubeId: 'myzUHwbelPg',
            poster: { src: '/images/home/short-3.jpg', alt: 'London Language Club YouTube short 3' }
        },
        {
            title: 'Calling All Mums',
            caption: 'Flexible Schedules',
            youtubeId: 'XWkdnKk0A0c',
            poster: { src: '/images/home/short-4.jpg', alt: 'London Language Club YouTube short 4' }
        }
    ] satisfies VideoShort[],
    cta: { label: 'See More Videos' }
} as const;

const lifeAlts = [
    'LLC student at the University of Sunderland in London',
    'LLC students at enrolment',
    'LLC students at a group workshop',
    'LLC students outside a partner university',
    'LLC students together on campus',
    'LLC study room',
    'LLC student at a partner university',
    'LLC student on enrolment day',
    'LLC student classroom',
    'LLC student with her student ID',
    'LLC student with his student ID',
    'LLC student at Arden University',
    'LLC student at a partner campus',
    'LLC student at London College of Contemporary Arts',
    'LLC students with their student IDs',
    'LLC student with his student ID card',
    'LLC students at Arden University welcome event'
];

export const lifeAtLlc = {
    title: 'Life at LLC',
    description: 'Real moments, real community, real progress.',
    /** Real student photos from the live site's carousel. */
    photos: lifeAlts.map((alt, index) => ({ src: `/images/home/life-${index + 1}.jpg`, alt })) satisfies ImageAsset[]
} as const;

export const testimonials = {
    eyebrow: 'Testimonials',
    title: 'Read More Reviews on Google',
    summary: {
        name: 'London Language Club - LLC',
        writeReview: 'Write a review'
    },
    readMore: 'Read more',
    reviews: [
        {
            name: 'Aurelia Vasconcelos',
            initial: 'A',
            timeAgo: '2 months ago',
            text: 'I had an excellent experience! I was so excited with my advisor Petruta she is very helpful during my admission.',
            avatarTone: 'navy'
        },
        {
            name: 'Iela Ionela',
            initial: 'I',
            timeAgo: '4 months ago',
            text: "A dream come true, thanks entirely to Petruta's guidance, professionalism, trust, support and patience.",
            avatarTone: 'coral'
        },
        {
            name: 'Gheorghe Vilsagi',
            initial: 'G',
            timeAgo: '5 months ago',
            text: 'Very good helpful staff. I have got a lot of help. Nice clear staff. I recommend for everyone.',
            avatarTone: 'navy'
        }
    ] satisfies Review[]
} as const;
