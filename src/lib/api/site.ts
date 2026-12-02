import type { ContactCardLine } from '@/content/contact';
import { footerContent, headerCta, mainNav, mobileExtraNav, topBarCta, whatsAppLabels } from '@/content/navigation';
import { type SiteConfig, siteConfig as staticSiteConfig } from '@/lib/site-config';
import type { LinkAction, NavItem } from '@/types';

import { apiGet } from './client';
import { TAGS, assetUrl } from './config';
import { navigationSchema, settingsSchema } from './schemas';
import type { ApiNavigation, ApiSettings } from './types';

/* ------------------------------------------------------------------ */
/*  Settings                                                           */
/* ------------------------------------------------------------------ */

const SOCIAL_KEYS = ['facebook', 'instagram', 'youtube', 'linkedin', 'tiktok'] as const;

function mapSettings(api: ApiSettings): SiteConfig {
    const base = staticSiteConfig;
    const socials = { ...base.socials };
    for (const key of SOCIAL_KEYS) {
        const url = api.socials?.[key];
        if (url) socials[key] = url;
    }
    const reviews = api.googleReviews;
    return {
        name: api.name,
        shortName: api.shortName ?? base.shortName,
        title: api.title ?? base.title,
        description: api.description ?? base.description,
        url: process.env.NEXT_PUBLIC_SITE_URL ?? api.url ?? base.url,
        locale: api.locale ?? base.locale,
        founded: api.founded ?? base.founded,
        phone: api.phone ?? base.phone,
        phones: api.phones && api.phones.length > 0 ? api.phones : api.phone ? [api.phone] : base.phones,
        email: api.email ?? base.email,
        address: api.address ?? base.address,
        whatsapp: api.whatsapp ?? base.whatsapp,
        companyRegistration: api.companyRegistration ?? base.companyRegistration,
        developer: api.developer ?? base.developer,
        socials,
        youtubeShorts: api.youtubeShorts ?? base.youtubeShorts,
        googleReviews: {
            rating: reviews?.rating ?? base.googleReviews.rating,
            count: reviews?.count ?? base.googleReviews.count,
            url: reviews?.url ?? base.googleReviews.url,
            name: reviews?.name,
            avatar: reviews?.avatar ? { src: assetUrl(reviews.avatar.src), alt: reviews.avatar.alt } : undefined,
            writeReviewLabel: reviews?.writeReviewLabel
        },
        businessHours: api.businessHours && api.businessHours.length > 0 ? api.businessHours : base.businessHours,
        defaultOgImage: api.defaultOgImage
            ? { src: assetUrl(api.defaultOgImage.src), alt: api.defaultOgImage.alt }
            : base.defaultOgImage,
        themeColor: api.themeColor ?? base.themeColor
    };
}

/** Site settings (contact details, socials, registration, hours...) with the static config as fallback. */
export async function getSiteConfig(): Promise<SiteConfig> {
    const result = await apiGet('/settings', settingsSchema, { tags: [TAGS.settings, TAGS.layout] });
    return result.ok ? mapSettings(result.data) : staticSiteConfig;
}

/** Phone / WhatsApp / email rows of the contact cards, built from the settings (single source of truth). */
export function contactLines(site: SiteConfig): ReadonlyArray<ContactCardLine> {
    return [
        { icon: 'phone', label: site.phone.display, href: site.phone.href },
        { icon: 'whatsapp', label: site.whatsapp.display, href: site.whatsapp.href, external: true },
        { icon: 'mail', label: site.email, href: `mailto:${site.email}` }
    ];
}

/** Business-hours rows of the contact cards: first line gets the clock glyph, the rest the calendar. */
export function hoursLines(site: SiteConfig): ReadonlyArray<ContactCardLine> {
    return site.businessHours.map((label, index) => ({ icon: index === 0 ? 'clock' : 'calendar', label }));
}

/* ------------------------------------------------------------------ */
/*  Navigation                                                         */
/* ------------------------------------------------------------------ */

export interface SiteNavigation {
    mainNav: ReadonlyArray<NavItem>;
    mobileExtraNav: ReadonlyArray<NavItem>;
    headerCta: LinkAction;
    topBarCta: LinkAction;
    footer: {
        about: string;
        readMore: LinkAction;
        socialHeading: string;
        copyright: string;
        contactTitle: string;
        columns: ReadonlyArray<{ title: string; items: ReadonlyArray<NavItem> }>;
    };
    whatsAppLabel: string;
}

export const staticNavigation: SiteNavigation = {
    mainNav,
    mobileExtraNav,
    headerCta,
    topBarCta,
    footer: {
        about: footerContent.about,
        readMore: footerContent.readMore,
        socialHeading: footerContent.socialHeading,
        copyright: footerContent.copyright,
        contactTitle: footerContent.contactTitle,
        columns: footerContent.columns
    },
    whatsAppLabel: whatsAppLabels.default
};

const text = (value: unknown, fallback: string): string => (typeof value === 'string' && value ? value : fallback);

const items = (list: ReadonlyArray<NavItem>, fallback: ReadonlyArray<NavItem>): ReadonlyArray<NavItem> =>
    list.length > 0
        ? list.map(({ label, href, external }) => ({ label, href, ...(external ? { external } : {}) }))
        : fallback;

function mapNavigation(api: ApiNavigation): SiteNavigation {
    const base = staticNavigation;
    const header = api.header;
    const footer = api.footer;
    const cta = (key: string, fallback: LinkAction): LinkAction => {
        const found = header?.ctas.find((entry) => entry.key === key);
        return found ? { label: found.label, href: found.href } : fallback;
    };
    const readMore = footer?.ctas.find((entry) => entry.key === 'readMore');
    const labels = footer?.extras.whatsAppLabels;
    const whatsAppDefault =
        typeof labels === 'object' && labels !== null && 'default' in labels
            ? (labels as { default?: unknown }).default
            : '';

    return {
        mainNav: items(header?.items ?? [], base.mainNav),
        mobileExtraNav: api['mobile-extra'] ? items(api['mobile-extra'].items, []) : base.mobileExtraNav,
        headerCta: cta('headerCta', base.headerCta),
        topBarCta: cta('topBarCta', base.topBarCta),
        footer: {
            about: text(footer?.extras.about, base.footer.about),
            readMore: readMore ? { label: readMore.label, href: readMore.href } : base.footer.readMore,
            socialHeading: text(footer?.extras.socialHeading, base.footer.socialHeading),
            copyright: text(footer?.extras.copyright, base.footer.copyright),
            contactTitle: text(footer?.extras.contactTitle, base.footer.contactTitle),
            columns:
                footer && footer.columns.length > 0
                    ? footer.columns.map((column) => ({ title: column.title, items: items(column.items, []) }))
                    : base.footer.columns
        },
        whatsAppLabel: text(whatsAppDefault, base.whatsAppLabel)
    };
}

/** Header, mobile and footer menus plus the footer/WhatsApp copy, with the static content as fallback. */
export async function getNavigation(): Promise<SiteNavigation> {
    const result = await apiGet('/navigation', navigationSchema, { tags: [TAGS.navigation, TAGS.layout] });
    return result.ok ? mapNavigation(result.data) : staticNavigation;
}
