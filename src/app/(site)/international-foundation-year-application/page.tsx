import type { Metadata } from 'next';

import { ApplicationFormSection, ApplicationHero } from '@/components/pages/international-foundation-year-application';
import { CtaBanner } from '@/components/shared';
import { PageJsonLd } from '@/components/shared/json-ld';
import { ifyApplicationMetadata } from '@/content/international-foundation-year-application';
import { buildMetadata } from '@/lib/api';

const path = '/international-foundation-year-application';

export function generateMetadata(): Promise<Metadata> {
    return buildMetadata(path, {
        title: ifyApplicationMetadata.title,
        description: ifyApplicationMetadata.description,
        alternates: { canonical: path },
        openGraph: { title: ifyApplicationMetadata.title, description: ifyApplicationMetadata.description, url: path }
    });
}

export default function InternationalFoundationYearApplicationPage() {
    return (
        <>
            <ApplicationHero />
            <ApplicationFormSection />
            <CtaBanner />
            <PageJsonLd path={path} breadcrumb={[{ name: 'International Foundation Year', path: '/international-foundation-year' }, { name: 'Application', path }]} />
        </>
    );
}
