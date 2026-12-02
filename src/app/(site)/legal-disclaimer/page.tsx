import type { Metadata } from 'next';

import { LegalDocument } from '@/components/pages/legal';
import { CtaBanner } from '@/components/shared';
import { PageJsonLd } from '@/components/shared/json-ld';
import { legalDisclaimer as legalDisclaimerFallback } from '@/content/legal';
import { buildMetadata, getPageSection } from '@/lib/api';

const { title, description } = legalDisclaimerFallback.metadata;

export function generateMetadata(): Promise<Metadata> {
    return buildMetadata('/legal-disclaimer', {
        title: { absolute: title },
        description,
        alternates: { canonical: '/legal-disclaimer' },
        openGraph: { title, description, url: '/legal-disclaimer' }
    });
}

export default async function LegalDisclaimerPage() {
    const legalDisclaimer = await getPageSection('legal-disclaimer', 'legalDocument', legalDisclaimerFallback);
    return (
        <>
            <LegalDocument content={legalDisclaimer} />
            <CtaBanner />
            <PageJsonLd path='/legal-disclaimer' breadcrumb={[{ name: 'Legal Disclaimer', path: '/legal-disclaimer' }]} />
        </>
    );
}
