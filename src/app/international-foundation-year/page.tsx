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
import { ifyMetadata } from '@/content/international-foundation-year';

export const metadata: Metadata = {
    title: ifyMetadata.title,
    description: ifyMetadata.description,
    alternates: { canonical: '/international-foundation-year' },
    openGraph: {
        title: ifyMetadata.title,
        description: ifyMetadata.description,
        url: '/international-foundation-year'
    }
};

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
        </>
    );
}
