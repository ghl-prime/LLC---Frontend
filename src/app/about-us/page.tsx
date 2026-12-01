import type { Metadata } from 'next';

import {
    CareerOpportunitySection,
    GeographicCoverageSection,
    MissionVisionSection,
    OverviewSection,
    QualityAssuranceSection,
    StudentPortfolioSection,
    UniqueApproachSection
} from '@/components/pages/about-us';
import { CtaBanner, FaqSection, PageHero } from '@/components/shared';
import { aboutFaq, aboutHero, aboutMetadata } from '@/content/about-us';

export const metadata: Metadata = {
    title: aboutMetadata.title,
    description: aboutMetadata.description,
    alternates: { canonical: '/about-us' },
    openGraph: { title: aboutMetadata.title, description: aboutMetadata.description, url: '/about-us' }
};

export default function AboutUsPage() {
    return (
        <>
            <PageHero title={aboutHero.title} image={aboutHero.image} animateTitle position='top' />
            <OverviewSection />
            <MissionVisionSection />
            <StudentPortfolioSection />
            <GeographicCoverageSection />
            <CareerOpportunitySection />
            <UniqueApproachSection />
            <QualityAssuranceSection />
            <FaqSection title={aboutFaq.title} items={aboutFaq.items} />
            <CtaBanner />
        </>
    );
}
