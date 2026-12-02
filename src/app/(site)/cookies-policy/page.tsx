import type { Metadata } from 'next';

import { LegalDocument } from '@/components/pages/legal';
import { CtaBanner } from '@/components/shared';
import { PageJsonLd } from '@/components/shared/json-ld';
import { cookiesPolicy as cookiesPolicyFallback } from '@/content/legal';
import { buildMetadata, getPageSection } from '@/lib/api';

const { title, description } = cookiesPolicyFallback.metadata;

export function generateMetadata(): Promise<Metadata> {
    return buildMetadata('/cookies-policy', {
        title: { absolute: title },
        description,
        alternates: { canonical: '/cookies-policy' },
        openGraph: { title, description, url: '/cookies-policy' }
    });
}

export default async function CookiesPolicyPage() {
    const cookiesPolicy = await getPageSection('cookies-policy', 'legalDocument', cookiesPolicyFallback);
    return (
        <>
            <LegalDocument content={cookiesPolicy} />
            <CtaBanner />
            <PageJsonLd path='/cookies-policy' breadcrumb={[{ name: 'Cookies Policy', path: '/cookies-policy' }]} />
        </>
    );
}
