import type { Metadata } from 'next';

import {
    AlumniSection,
    BenefitsSection,
    HeroSection,
    JourneySection,
    OverviewSection,
    ProgressionSection,
    RequirementsSection,
    StatsCard,
    StudyLocationSection,
    SubjectRoutesSection
} from '@/components/pages/international-foundation-year';
import { CtaBanner } from '@/components/shared';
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
            <HeroSection />
            <StatsCard />
            <OverviewSection />
            <BenefitsSection />
            <SubjectRoutesSection />
            <ProgressionSection />
            <RequirementsSection />
            <JourneySection />
            <StudyLocationSection />
            <AlumniSection />
            <CtaBanner />
            <PageJsonLd path='/international-foundation-year' breadcrumb={[{ name: 'International Foundation Year', path: '/international-foundation-year' }]} />
        </>
    );
}
