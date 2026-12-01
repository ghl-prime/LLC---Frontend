import { siteConfig } from '@/lib/site-config';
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
export const mobileExtraNav: ReadonlyArray<NavItem> = [{ label: 'Contact', href: '/contact' }];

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
                { label: 'Contact', href: '/contact' },
                // Legal pages are not part of the export — linked to the live site's existing pages.
                { label: 'Privacy Policy', href: `${siteConfig.url}/privacy-policy/`, external: true },
                { label: 'Cookie Policy', href: `${siteConfig.url}/cookies-policy/`, external: true },
                { label: 'Legal Disclaimer', href: `${siteConfig.url}/legal-disclaimer/`, external: true }
            ]
        }
    ] satisfies ReadonlyArray<{ title: string; items: ReadonlyArray<NavItem> }>,
    contactTitle: 'Contact Us'
} as const;

export const whatsAppLabels = {
    home: "Need Help? Let's Chat",
    default: 'How can I help you?'
} as const;
