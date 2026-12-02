/**
 * Site-wide constants and the shape of the site settings. `siteConfig` is the static fallback: the live values come
 * from the backend (`getSiteConfig()` in `@/lib/api`), which falls back to this object when the API is unreachable.
 * Chrome values (phones, registration numbers, socials) match the live site's header/footer.
 */
export type SocialPlatform = 'facebook' | 'instagram' | 'youtube' | 'linkedin' | 'tiktok';

export interface PhoneLink {
    display: string;
    href: string;
}

export interface SiteConfig {
    name: string;
    shortName: string;
    title: string;
    description: string;
    url: string;
    locale: string;
    founded: number;
    /** Top bar / footer: one call number and one WhatsApp number (both +442071836569 on the live site). */
    phone: PhoneLink;
    phones: ReadonlyArray<PhoneLink>;
    email: string;
    address: string;
    whatsapp: { display: string; number: string; href: string };
    companyRegistration: string;
    developer: string;
    /** Profile URLs taken from the live site's header/footer. */
    socials: Record<SocialPlatform, string>;
    youtubeShorts: string;
    googleReviews: {
        rating: string;
        count: string;
        url: string;
        name?: string;
        avatar?: { src: string; alt: string };
        writeReviewLabel?: string;
    };
    businessHours: ReadonlyArray<string>;
    defaultOgImage: { src: string; alt: string };
    themeColor: string;
}

export const siteConfig: SiteConfig = {
    name: 'London Language Club',
    shortName: 'LLC',
    title: 'London Language Club — Free Expert UK University Guidance',
    description:
        'London Language Club (LLC) provides free, personalised guidance to help you choose the right course, apply with confidence, and succeed at top UK universities.',
    url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://londonlanguageclub.co.uk',
    locale: 'en_GB',
    founded: 2017,

    phone: { display: '+442071836569', href: 'tel:+442071836569' },
    phones: [{ display: '+442071836569', href: 'tel:+442071836569' }],
    email: 'info@londonlanguageclub.co.uk',
    address: 'G21, ExpressWay, 1 Dock Rd, London E16 1AH, United Kingdom',

    whatsapp: {
        display: '+442071836569',
        number: '442071836569',
        href: 'https://wa.me/442071836569'
    },

    companyRegistration: 'UK Company Reg. No: 10616261 And VAT Reg. No: 379530464',
    developer: 'Developed by Octopi Digital LLC',

    socials: {
        facebook: 'https://www.facebook.com/londonlanguageclub',
        instagram: 'https://www.instagram.com/londonlanguageclub/',
        youtube: 'https://www.youtube.com/@LondonLanguageClub',
        linkedin: 'https://www.linkedin.com/company/londonlanguageclub/',
        tiktok: 'https://www.tiktok.com/@londonlanguageclub'
    },
    youtubeShorts: 'https://www.youtube.com/@LondonLanguageClub/shorts',

    googleReviews: {
        rating: '4.9',
        count: '562 Google reviews',
        url: 'https://www.google.com/search?q=London+Language+Club+reviews'
    },

    businessHours: ['10am to 6pm (GMT)', 'Monday to Sunday'],
    defaultOgImage: { src: '/images/shared/graduate.webp', alt: 'London Language Club' },
    themeColor: '#1B285A'
};

export function absoluteUrl(path = '/'): string {
    return new URL(path, siteConfig.url).toString();
}
