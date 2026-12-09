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

/** Text and highlight tiles over the hero video (CMS key `homeHeroContent`). */
export const homeHeroContent = {
    title: 'Find Your Perfect UK University Course',
    lead: 'Free, personalised guidance to help you choose the right course, apply with confidence and succeed at top UK universities. From course selection and document checks to interview coaching and enrolment day, our multilingual advisers support you at every step.',
    primaryCta: { label: 'Book an Appointment', href: '/contact' } satisfies LinkAction,
    secondaryCta: { label: 'Explore Courses', href: '/courses' } satisfies LinkAction,
    /** Tiles along the bottom of the hero; `tone` picks the icon/value colour, `icon` the glyph. */
    highlights: [
        { value: '4.9', label: 'Google Rating', icon: 'star', tone: 'amber' },
        { value: '1,000+', label: 'Students Enrolled', icon: 'graduation', tone: 'blue' },
        { value: '50+', label: 'UK Universities', icon: 'university', tone: 'crimson' },
        { value: '15+', label: 'Languages Supported', icon: 'languages', tone: 'navy' },
        { value: 'Free', label: 'Expert Guidance', icon: 'support', tone: 'orange' },
        { value: 'London', label: 'Since 2017', icon: 'location', tone: 'teal' }
    ]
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

/** Longer card copy and the header CTA for Key Services (a new key, so the CMS `keyServices` block stays valid). */
export const keyServicesDetails = {
    cta: { label: 'Contact us', href: '/contact' },
    descriptions: {
        'Finding the Right University':
            'We match you with universities that fit your career goals and budget, so you can compare your options with confidence before you apply.',
        'Course Selection':
            'Explore programmes tailored to your future. We help you understand what each course involves so you choose the one that suits you.',
        'Document Preparation':
            'Hassle-free documentation and compliance checking. We review your paperwork so your application is complete when you submit it.',
        'Interview Preparation':
            'Build confidence with mock interviews and coaching, so you know what to expect and can present yourself clearly on the day.',
        'Preparation Classes':
            'Get ready for academic and language requirements with classes that help you reach the standard your chosen course expects.',
        'One-to-One Counselling':
            'Personalised support for your journey, with an advisor who talks through your plans and guides you at every step.'
    } as Record<string, string>
};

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

/** The four support stages named in the Why Choose paragraph, shown as a journey (new key; CMS block untouched). */
export const whyChooseSteps = {
    image: {
        src: '/images/home/why-choose.webp',
        alt: 'Graduate holding a mortarboard up outside a university building'
    } satisfies ImageAsset,
    steps: ['Choose the right course', 'Prepare your application', 'Verify your documents', 'Get ready for interviews']
};

/**
 * Why Choose journey planner. Careers are mapped per course category (only categories with live courses are offered).
 * PLACEHOLDER step times per study level: review before launch.
 */
export const whyChooseJourney = {
    degreeLabel: 'I want to study',
    careerLabel: 'I want to become',
    stepDetails: [
        'We match courses to your goals, grades and budget.',
        'We prepare and submit your application with you.',
        'We check every document so nothing holds you back.',
        'Mock interviews and coaching so you feel ready.'
    ],
    stepTimes: {
        default: ['1 week', '2 to 3 weeks', '1 to 2 weeks', '1 week'],
        Postgraduate: ['1 to 2 weeks', '3 to 4 weeks', '2 weeks', '1 to 2 weeks'],
        Undergraduate: ['1 week', '2 to 3 weeks', '1 to 2 weeks', '1 week'],
        'FdA/FdSc': ['1 week', '2 weeks', '1 week', '1 week'],
        'HNC/HND': ['1 week', '2 weeks', '1 week', '1 week']
    } as Record<string, ReadonlyArray<string>>,
    careers: {
        'Business & Management': 'Business Manager',
        'Computing & Technology': 'Software Engineer',
        'Health & Social Care': 'Healthcare Manager',
        'Hospitality & Tourism': 'Hotel & Events Manager',
        'Fashion & Creative Arts': 'Graphic Designer',
        Psychology: 'Psychologist',
        'Music and Performing Arts': 'Performing Artist',
        Law: 'Lawyer',
        'Construction & Built Environment': 'Construction Manager',
        'Foundation & Pathways': 'University Graduate'
    } as Record<string, string>,
    successTitle: 'Destination reached',
    destinationCta: { label: 'View this course', fallbackHref: '/courses' }
};

/** Home course-category grid under the hero. `{total}` and `{subjects}` are filled from live course data. */
export const courseCategories = {
    eyebrow: 'Course categories',
    title: 'Explore Courses by Subject',
    intro: 'Browse {total} UK university courses across {subjects} subjects and find the one that fits your goals.',
    allLabel: 'All courses',
    allHref: '/courses',
    max: 7
};

/** Popular courses rail: featured courses first, topped up with other courses that have a photo. */
export const popularCourses = {
    eyebrow: 'Popular courses',
    title: 'Popular UK University Courses',
    intro: 'The courses our students ask about most, from foundation degrees to undergraduate study.',
    cardCta: 'View course',
    cta: { label: 'Explore all courses', href: '/courses' },
    count: 8
};

/** Latest articles: newest blog posts (four cards plus a list of four). */
export const latestArticles = {
    eyebrow: 'From our blog',
    title: 'Latest Articles & Student Guides',
    intro: 'Admissions advice, UK visa updates and study tips from our advisers.',
    cta: { label: 'View all articles', href: '/blog' },
    secondaryCta: { label: 'Ask an adviser', href: '/contact' },
    readLabel: 'Read article',
    count: 8
};

/** Comparison: applying alone vs with LLC (claims limited to the services listed above). */
export const comparison = {
    eyebrow: 'Why it matters',
    title: 'Applying Alone vs Applying With LLC',
    intro: 'The same university application, with and without an adviser beside you.',
    alone: {
        title: 'Applying on your own',
        points: [
            'Sifting through hundreds of courses by yourself',
            'Paying for advice or going without it',
            'Guessing which documents each university needs',
            'Walking into interviews unprepared',
            'Help only available in English',
            'Unsure which universities really fit you'
        ]
    },
    llc: {
        title: 'With London Language Club',
        points: [
            'One-to-one counselling with tailored course suggestions',
            'Free, personalised guidance from start to finish',
            'Document preparation and checks before you apply',
            'Interview preparation with our advisers',
            'Multilingual advisers who speak your language',
            'Help finding the right UK university for your goals'
        ]
    },
    cta: { label: 'Book a free consultation', href: '/contact' },
    secondaryCta: { label: 'See our services', href: '/services' },
    image: { src: '/images/home/advisors.webp', alt: '' }
};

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
        avatar: { src: '/images/home/reviews/llc-profile.webp', alt: 'London Language Club - LLC on Google' },
        writeReview: 'Write a review'
    },
    readMore: 'Read the full review on Google',
    /** Google reviews as shown by the live site's review widget. */
    reviews: [
        {
            name: 'Mădălina Valentina Bodescu',
            avatar: '/images/home/reviews/madalina-valentina-bodescu.webp',
            date: '2026-10-30',
            text: 'Thank you for your support'
        },
        {
            name: 'Cîrciumaru Andreea',
            avatar: '/images/home/reviews/circiumaru-andreea.webp',
            date: '2026-10-03',
            text: "I had an excellent experience with these wonderful people. Petruța is a truly special person; whenever I had questions, she was quick to respond and helped me with everything I needed ♥️. And I mustn't forget Sakina —I couldn't have done it without her help and patience . Thank you, and I highly recommend you!"
        },
        {
            name: 'Luis De Sousa',
            avatar: '/images/home/reviews/luis-de-sousa.webp',
            date: '2026-10-03',
            text: 'Petruta Botezatu, Great agent, using pre-assessments and creating multiple paths to work toward mastery, has helped myself to become confident learner who sees myself as capable of growth and change, creating pathways to personalized learning, and deeper growth. Also Sakina has supported through out the process.Highly recommended.'
        },
        {
            name: 'Aurelia Vasconcelos',
            avatar: '/images/home/reviews/aurelia-vasconcelos.webp',
            date: '2026-10-02',
            text: 'I had an excellent experience I was so excited with my advisor Petruta she is very helpful during my admition proses she is attention to details outstanding she is always make sure document,step,requirements was correct and complete. I appreciate it mos was that she explained everything is clearly,patiently quiding me trough each stage so I always understood what was happening and what I need to do next. Her professionalism,kindness and dedition truly make a difference.i am very grateful for all her help,and I highly recommended anyone going through any university admissions proses. Thank you so much Petruita you’re so amazing advisor by Aurelia'
        },
        {
            name: 'Lela Ionela',
            avatar: '/images/home/reviews/lela-ionela.webp',
            date: '2026-09-25',
            text: "A dream come true, thanks entirely to Petruta’s guidance—characterized by professionalism, trust, support, and flawless communication. I wouldn't miss the chance to give an outstanding recommendation. I highly recommend her services; it was a true pleasure to rely on her guidance for university enrollment! Thank you for all your support, Petruta!"
        },
        {
            name: 'Gheorghe Vilagi',
            avatar: '/images/home/reviews/gheorghe-vilagi.webp',
            date: '2026-09-25',
            text: 'Very good helpfull stuff. I have get a lot of help. Nice clear stuff. I recommend for everyone. Thank you so much . Appreciated.'
        },
        {
            name: 'Eugen anastasie',
            avatar: '/images/home/reviews/eugen-anastasie.webp',
            date: '2026-09-25',
            text: ''
        },
        {
            name: 'Rahimullah Saighani',
            avatar: '/images/home/reviews/rahimullah-saighani.webp',
            date: '2026-09-24',
            text: 'LLC truly has an experienced and professional team, with excellent educational services and highly knowledgeable advisors'
        },
        {
            name: 'Pathmasri Vimalendira',
            avatar: '/images/home/reviews/pathmasri-vimalendira.webp',
            date: '2026-09-23',
            text: 'Overall experience was great, all credit to Sakina and Mahfuz. They were both extremely helpful and understanding throughout the process.'
        },
        {
            name: 'Straus Herbert',
            avatar: '/images/home/reviews/straus-herbert.webp',
            date: '2026-09-23',
            text: 'Most profesionall stuff i recommend you all'
        }
    ] satisfies Review[]
} as const;
