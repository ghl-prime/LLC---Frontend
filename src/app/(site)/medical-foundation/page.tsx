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
import { PageJsonLd } from '@/components/shared/json-ld';
import { medicalMetadata } from '@/content/medical-foundation';
import { buildMetadata } from '@/lib/api';

export function generateMetadata(): Promise<Metadata> {
    return buildMetadata('/medical-foundation', {
        title: medicalMetadata.title,
        description: medicalMetadata.description,
        alternates: { canonical: '/medical-foundation' },
        openGraph: {
            title: medicalMetadata.title,
            description: medicalMetadata.description,
            url: '/medical-foundation'
        }
    });
}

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
            <PageJsonLd path='/medical-foundation' breadcrumb={[{ name: 'Medical Foundation Programme', path: '/medical-foundation' }]} />
        </>
    );
}
