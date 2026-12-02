/** JSON-LD starters for the SEO editor. Each returns a schema.org object pre-filled from the form. */
import type { PageSeo } from '@/lib/admin-api/types';

const SITE_URL = 'https://londonlanguageclub.co.uk';
const ORG = { '@type': 'EducationalOrganization', name: 'London Language Club', url: SITE_URL };

const urlOf = (f: Partial<PageSeo>) => f.canonicalUrl || `${SITE_URL}${f.pageSlug ?? ''}`;

export const SCHEMA_TEMPLATES: Record<string, (f: Partial<PageSeo>) => Record<string, unknown>> = {
    WebPage: (f) => ({
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: f.metaTitle ?? '',
        description: f.metaDescription ?? '',
        url: urlOf(f),
        inLanguage: 'en-GB'
    }),
    Organization: () => ({
        '@context': 'https://schema.org',
        '@type': 'EducationalOrganization',
        name: 'London Language Club',
        url: SITE_URL,
        logo: `${SITE_URL}/images/brand/logo-b08042.png`,
        sameAs: []
    }),
    Article: (f) => ({
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: f.metaTitle ?? '',
        description: f.metaDescription ?? '',
        image: f.ogImageUrl ?? '',
        mainEntityOfPage: urlOf(f),
        author: { '@type': 'Organization', name: 'London Language Club' },
        publisher: ORG,
        datePublished: new Date().toISOString().slice(0, 10)
    }),
    Course: (f) => ({
        '@context': 'https://schema.org',
        '@type': 'Course',
        name: f.pageTitle || f.metaTitle || '',
        description: f.metaDescription ?? '',
        url: urlOf(f),
        provider: ORG
    }),
    FAQPage: () => ({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [{ '@type': 'Question', name: 'Question?', acceptedAnswer: { '@type': 'Answer', text: 'Answer.' } }]
    }),
    BreadcrumbList: (f) => ({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
            { '@type': 'ListItem', position: 2, name: f.pageTitle || f.metaTitle || 'Page', item: urlOf(f) }
        ]
    }),
    LocalBusiness: () => ({
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        name: 'London Language Club',
        url: SITE_URL,
        telephone: '',
        address: { '@type': 'PostalAddress', addressLocality: 'London', addressCountry: 'GB' }
    })
};
