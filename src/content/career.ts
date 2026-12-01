import type { ContactCardContent } from '@/content/contact';
import type { ImageAsset } from '@/types';

export const careerMetadata = {
    title: 'Careers at London Language Club',
    description:
        'We are actively recruiting passionate, driven individuals to join London Language Club. Attractive salaries, flexible working hours and full training provided.'
} as const;

export const careerHero = {
    title: 'Careers at London Language Club',
    image: { src: '/images/career/hero.webp', alt: 'Careers at London Language Club' } satisfies ImageAsset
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
