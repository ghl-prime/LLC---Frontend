import type { LinkAction, NavItem } from '@/types';

/** Header navigation (order and labels verbatim from the export). */
export const mainNav: ReadonlyArray<NavItem> = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about-us' },
    { label: 'Courses', href: '/courses' },
    { label: 'Medical Foundation', href: '/medical-foundation' },
    { label: 'NCUK Foundation', href: '/international-foundation-year' },
    { label: 'Services', href: '/services' },
    { label: 'Blog', href: '/blog' },
    { label: 'Career', href: '/career' }
];

/** Extra item shown only in the mobile Sheet (the desktop header exposes Contact via its CTA). */
export const mobileExtraNav: ReadonlyArray<NavItem> = [
    { label: 'Student Reviews', href: '/reviews' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Contact', href: '/contact' }
];

/** Dropdown links under a top-level item (keyed by its href); plain links, not a mega menu. */
export const navDropdowns: Readonly<Record<string, ReadonlyArray<NavItem & { description: string }>>> = {
    '/about-us': [
        { label: 'About Us', href: '/about-us', description: 'Our story and mission' },
        { label: 'Student Reviews', href: '/reviews', description: 'What our students say' },
        { label: 'Gallery', href: '/gallery', description: 'Photos from campus life' },
        { label: 'Contact Us', href: '/contact', description: 'Talk to an adviser' }
    ]
};

export const headerCta: LinkAction = { label: 'Join With Us', href: '/contact' };
export const topBarCta: LinkAction = { label: 'Book an Appointment', href: '/contact' };

export const footerContent = {
    about: 'Founded in 2017, the London Language Club (LLC) serves as an educational representative for student admissions in colleges and universities across the UK.',
    readMore: { label: 'Read More →', href: '/about-us' },
    socialHeading: 'Stay Connected With LLC',
    copyright: '© London Language Club (LLC) 2026. All rights reserved.',
    columns: [
        {
            title: 'Quick Links',
            items: [
                { label: 'Home', href: '/' },
                { label: 'About', href: '/about-us' },
                { label: 'Courses', href: '/courses' },
                { label: 'Services', href: '/services' }
            ]
        },
        {
            title: 'Site Resources',
            items: [
                { label: 'Blog', href: '/blog' },
                { label: 'Career', href: '/career' },
                { label: 'Student Reviews', href: '/reviews' },
                { label: 'Contact', href: '/contact' },
                { label: 'Privacy Policy', href: '/privacy-policy' },
                { label: 'Cookie Policy', href: '/cookies-policy' },
                { label: 'Legal Disclaimer', href: '/legal-disclaimer' }
            ]
        }
    ] satisfies ReadonlyArray<{ title: string; items: ReadonlyArray<NavItem> }>,
    contactTitle: 'Contact Us'
} as const;

export const whatsAppLabels = {
    home: "Need Help? Let's Chat",
    default: 'How can I help you?'
} as const;
