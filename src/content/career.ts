import type { ContactCardContent } from '@/content/contact';
import type { ImageAsset } from '@/types';

export const careerMetadata = {
    title: 'Careers at London Language Club',
    description:
        'We are actively recruiting passionate, driven individuals to join London Language Club. Attractive salaries, flexible working hours and full training provided.'
} as const;

export const careerHero = {
    title: 'Careers at London Language Club',
    image: {
        src: '/images/courses/course-hero.webp',
        alt: 'LLC advisers in a team meeting at the London office'
    } satisfies ImageAsset
} as const;

/** The live carousel of outlined "We Are recruiting!!!" cards (rendered static, edges faded). */
export const recruitingTicker = {
    label: 'We Are recruiting!!!',
    count: 12
} as const;

export const careerContactCard: ContactCardContent = {
    detailsTitle: 'Contact Details:',
    details: [
        { icon: 'phone', label: '+442071836569', href: 'tel:+442071836569' },
        { icon: 'whatsapp', label: '+442071836569', href: 'https://wa.me/442071836569', external: true },
        { icon: 'mail', label: 'info@londonlanguageclub.co.uk', href: 'mailto:info@londonlanguageclub.co.uk' }
    ],
    hoursTitle: 'Business Hours',
    hours: [
        { icon: 'clock', label: '10:00 – 18:00 (GMT)' },
        { icon: 'calendar', label: 'Monday – Sunday' }
    ]
};

export const joinTeam = {
    title: 'Join Our Growing Team in London',
    text: 'We are actively recruiting passionate, driven individuals to join London Language Club. Whether you are an experienced education consultant or taking your first steps in student recruitment, we provide the platform and training to help you build a rewarding career.',
    perks: [
        'Offering attractive salaries and flexible working hours',
        'Full training will be provided',
        'Applicants with little or no prior experience are also welcome.'
    ],
    hrPrompt: 'If you are interested, please contact our HR team below:',
    hrContacts: [
        { icon: 'phone', label: '+44 20 7183 6569', href: 'tel:+442071836569' },
        { icon: 'whatsapp', label: '+44 20 7183 6569', href: 'https://wa.me/442071836569', external: true }
    ]
} as const satisfies {
    title: string;
    text: string;
    perks: ReadonlyArray<string>;
    hrPrompt: string;
    hrContacts: ReadonlyArray<{ icon: 'phone' | 'whatsapp'; label: string; href: string; external?: boolean }>;
};

/** Redesigned career page (new CMS keys). Placeholder copy drawn from `joinTeam`; review before launch. */
export const careerPage = {
    hero: {
        eyebrow: 'Careers at LLC',
        image: {
            src: '/images/courses/course-hero.webp',
            alt: 'LLC advisers in a team meeting at the London office'
        } satisfies ImageAsset,
        badge: 'Now hiring in London',
        perksTitle: 'What we offer'
    },
    profiles: {
        eyebrow: 'Who we are looking for',
        title: 'Two ways into the team',
        items: [
            {
                icon: 'briefcase',
                title: 'Experienced education consultants',
                text: 'You already guide students through UK admissions. Bring that experience to a growing team with a network of partner colleges and universities.'
            },
            {
                icon: 'sprout',
                title: 'New to student recruitment',
                text: 'Little or no experience is welcome. If you are passionate and driven, we provide full training to help you build the skills.'
            }
        ]
    },
    gallery: {
        title: 'A day at LLC',
        photos: [
            { src: '/images/stock/office-meeting.webp', alt: 'A team meeting around a table' },
            { src: '/images/stock/chart-review.webp', alt: 'Colleagues reviewing a chart together' },
            { src: '/images/stock/whiteboard-lesson.webp', alt: 'A tutor teaching at a whiteboard' },
            { src: '/images/stock/presentation.webp', alt: 'A presenter leading a session' }
        ] satisfies ReadonlyArray<ImageAsset>
    },
    steps: {
        eyebrow: 'How to apply',
        title: 'From first call to first day',
        items: [
            {
                title: 'Contact our HR team',
                text: 'Call or send a WhatsApp message to tell us a little about yourself.'
            },
            {
                title: 'Have a conversation',
                text: 'We talk through the role, your experience and the hours that suit you.'
            },
            {
                title: 'Start with full training',
                text: 'You join the team and learn the work with full training provided.'
            }
        ]
    },
    contact: {
        title: 'Talk to our HR team',
        text: 'Interested? Get in touch by phone or WhatsApp during business hours.',
        image: { src: '/images/stock/team-laugh.webp', alt: 'Colleagues talking in an office' } satisfies ImageAsset
    }
} as const;
