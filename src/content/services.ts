import { sharedImages } from '@/content/shared';
import type { ImageAsset, Video } from '@/types';

export const servicesMetadata = {
    title: 'Our Services',
    description:
        'Comprehensive London Language Club Services for UK University Admission Programmes — personalised guidance, document verification, application submission, mock interviews and test guidance.'
} as const;

export const servicesHero = {
    title: 'Our Services',
    image: {
        src: '/images/services/hero-advice.webp',
        alt: 'An LLC adviser talking a student through options on a laptop'
    } satisfies ImageAsset
} as const;

/** Navy line icon + title + grey lead copy (intro "UK Partnerships" block). */
export interface ServiceFeature {
    iconSrc: string;
    /** Rendered icon size in px (the live icons are 36 and 41px). */
    iconSize: number;
    title: string;
    description: string;
}

export const servicesIntro = {
    title: 'Comprehensive London Language Club Services for UK University Admission Programmes',
    image: {
        src: '/images/services/advisor-partnering.webp',
        alt: 'Advisor partnering with students'
    } satisfies ImageAsset,
    eyebrow: 'UK Partnerships',
    subtitle: 'Partnering With Leading UK Institutions',
    text: 'We connect students with top UK universities and trusted partner institutions for successful placements.',
    features: [
        {
            iconSrc: '/images/services/icon-target.svg',
            iconSize: 36,
            title: 'Personalised Guidance & Recommendations',
            description:
                'One-to-one counselling to understand your goals, with tailored course and university suggestions that fit your future.'
        },
        {
            iconSrc: '/images/services/icon-headset.svg',
            iconSize: 41,
            title: 'Support Made Simple',
            description:
                'Multilingual advice in your own language and easy access via phone, email, WhatsApp, or our online form.'
        }
    ] satisfies ServiceFeature[]
} as const;

export interface ContactStripItem {
    label: string;
    value: string;
    href: string;
    caption: string;
    withArrow?: boolean;
}

export const contactStrip = {
    backdrop: sharedImages.studentsCorridor,
    items: [
        {
            label: 'Call Us Anytime',
            value: '+44 20 7183 6569',
            href: 'tel:+442071836569',
            caption: 'Speak directly with our advisors'
        },
        {
            label: 'E-mail Us',
            value: 'info@londonlanguageclub.co.uk',
            href: 'mailto:info@londonlanguageclub.co.uk',
            caption: 'Get quick replies from our team'
        },
        {
            label: 'Online Form',
            value: 'Submit Here',
            href: '/contact',
            caption: 'Fill out our contact form in minutes',
            withArrow: true
        }
    ] satisfies ContactStripItem[]
} as const;

/** Grey card: SVG icon (intrinsic size), navy title, hairline, grey copy. */
export interface DocumentCard {
    iconSrc: string;
    iconWidth: number;
    iconHeight: number;
    title: string;
    description: string;
}

export const documentVerification = {
    eyebrow: 'What We Do',
    title: 'Document Verification',
    description:
        "We ensure all required documents are properly arranged and meet each university's unique requirements.",
    items: [
        {
            iconSrc: '/images/services/fi_8783682.svg',
            iconWidth: 32,
            iconHeight: 42,
            title: 'ID Verification',
            description: 'Making sure all identity documents meet official standards.'
        },
        {
            iconSrc: '/images/services/fi_12454063.svg',
            iconWidth: 42,
            iconHeight: 43,
            title: 'CV Assessment',
            description: 'Reviewing and improving student CVs.'
        },
        {
            iconSrc: '/images/services/fi_10227649.svg',
            iconWidth: 40,
            iconHeight: 41,
            title: 'Personal Statements & SOPs',
            description: 'Crafting tailored documents for each university.'
        },
        {
            iconSrc: '/images/services/fi_9015312.svg',
            iconWidth: 38,
            iconHeight: 39,
            title: 'Student Portfolios',
            description: 'Support for creative fields (graphic design, illustration, etc.).'
        }
    ] satisfies DocumentCard[]
} as const;

/** Also consumed by the course-detail page (`eyebrow`, `title`, `description`, `items`). */
export const applicationSubmission = {
    eyebrow: 'Your Next Step',
    title: 'Application Submission Made Simple',
    description: 'We take care of the entire submission process so you can focus on your future.',
    items: [
        'Collect and verify all required documents',
        'Submit your application directly to the chosen university',
        'Handle administrative tasks on your behalf',
        'Provide continuous support until you receive your unconditional offer'
    ],
    checkIconSrc: '/images/services/icon-check-circle.svg',
    video: {
        poster: { src: '/images/services/application-video.webp', alt: 'Application submission preview' },
        duration: '0:46',
        src: '/videos/application-support.mp4'
    } satisfies Video
} as const;

export const mockInterviews = {
    eyebrow: 'Your Final Step',
    title: 'Mock Interviews and Test Guidance',
    description:
        'Comprehensive preparation to help you ace your university admissions interviews and English language tests.',
    items: [
        {
            title: 'Tailored Training',
            description: 'Coaching designed for the interview style of your chosen university.',
            image: { src: '/images/services/tailored-training.webp', alt: 'Tailored Training' }
        },
        {
            title: 'Test Guidance',
            description:
                "Support for English proficiency exams including IELTS, PTE, and Duolingo English Test, ensuring you're fully prepared.",
            image: { src: '/images/services/test-guidance.webp', alt: 'Test Guidance' }
        },
        {
            title: 'Mock Practice',
            description: 'Realistic mock interviews to build confidence, improve communication, and perform your best.',
            image: { src: '/images/services/mock-practice.webp', alt: 'Mock Practice' }
        }
    ] satisfies Array<{ title: string; description: string; image: ImageAsset }>
} as const;

/** Redesigned services page (new CMS key): hero copy and the four journey stages (ids are in-page anchors). */
export const servicesJourney = {
    heroText:
        'From the first conversation to your admissions interview, our advisers guide every step of your UK university application, free of charge.',
    cardTitle: 'Your route to a UK university',
    primaryCta: { label: 'Book free advice', href: '/contact' },
    secondaryCta: { label: 'See how it works', href: '#guidance' },
    stages: [
        { id: 'guidance', label: 'Personal guidance', summary: 'Choose the right course and university' },
        { id: 'documents', label: 'Document verification', summary: 'Get every document ready and checked' },
        { id: 'application', label: 'Application submission', summary: 'We submit and follow up for you' },
        { id: 'interviews', label: 'Interviews and tests', summary: 'Prepare with mock interviews and test support' }
    ],
    contactTitle: 'Talk to an adviser today',
    contactText: 'Free, independent advice in your own language.'
} as const;
