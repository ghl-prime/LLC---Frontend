import type { Metadata } from 'next';

import {
    IfyAlumni,
    IfyBenefits,
    IfyHero,
    IfyJourney,
    IfyOverview,
    IfyProgression,
    IfyRequirements,
    IfyStudyLocation,
    IfySubjectRoutes
} from '@/components/pages/international-foundation-year';
import { PageJsonLd } from '@/components/shared/json-ld';
import { ifyMetadata } from '@/content/international-foundation-year';
import { buildMetadata } from '@/lib/api';

export function generateMetadata(): Promise<Metadata> {
    return buildMetadata('/international-foundation-year', {
        title: ifyMetadata.title,
        description: ifyMetadata.description,
        alternates: { canonical: '/international-foundation-year' },
        openGraph: {
            title: ifyMetadata.title,
            description: ifyMetadata.description,
            url: '/international-foundation-year'
        }
    });
}

export default function InternationalFoundationYearPage() {
    return (
        <>
            <IfyHero />
            <IfyOverview />
            <IfyBenefits />
            <IfySubjectRoutes />
            <IfyProgression />
            <IfyRequirements />
            <IfyJourney />
            <IfyStudyLocation />
            <IfyAlumni />
            <PageJsonLd
                path='/international-foundation-year'
                breadcrumb={[{ name: 'International Foundation Year', path: '/international-foundation-year' }]}
            />
        </>
    );
}
