import type { Metadata } from 'next';

import {
    AudienceSection,
    HeroSection,
    JourneySection,
    ModulesSection,
    PartnersSection,
    ProgrammeFactsStrip,
    ProgressionSection,
    ReadyCtaSection,
    RequirementsSection,
    StatsStrip,
    StudentExperienceSection,
    WhyChooseSection
} from '@/components/pages/medical-foundation';
import { CtaBanner } from '@/components/shared';
import { medicalMetadata } from '@/content/medical-foundation';

export const metadata: Metadata = {
    title: medicalMetadata.title,
    description: medicalMetadata.description,
    alternates: { canonical: '/medical-foundation' },
    openGraph: { title: medicalMetadata.title, description: medicalMetadata.description, url: '/medical-foundation' }
};

export default function MedicalFoundationPage() {
    return (
        <>
            <HeroSection />
            <StatsStrip />
            <AudienceSection />
            <WhyChooseSection />
            <ModulesSection />
            <ProgressionSection />
            <PartnersSection />
            <RequirementsSection />
            <JourneySection />
            <ProgrammeFactsStrip />
            <StudentExperienceSection />
            <ReadyCtaSection />
            <CtaBanner />
        </>
    );
}
