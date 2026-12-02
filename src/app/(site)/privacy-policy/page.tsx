import type { Metadata } from 'next';

import { LegalDocument } from '@/components/pages/legal';
import { CtaBanner } from '@/components/shared';
import { PageJsonLd } from '@/components/shared/json-ld';
import { privacyPolicy as privacyPolicyFallback } from '@/content/legal';
import { buildMetadata, getPageSection } from '@/lib/api';

const { title, description } = privacyPolicyFallback.metadata;

export function generateMetadata(): Promise<Metadata> {
    return buildMetadata('/privacy-policy', {
        title: { absolute: title },
        description,
        alternates: { canonical: '/privacy-policy' },
        openGraph: { title, description, url: '/privacy-policy' }
    });
}

export default async function PrivacyPolicyPage() {
    const privacyPolicy = await getPageSection('privacy-policy', 'legalDocument', privacyPolicyFallback);
    return (
        <>
            <LegalDocument content={privacyPolicy} />
            <CtaBanner />
            <PageJsonLd path='/privacy-policy' breadcrumb={[{ name: 'Privacy Policy', path: '/privacy-policy' }]} />
        </>
    );
}
