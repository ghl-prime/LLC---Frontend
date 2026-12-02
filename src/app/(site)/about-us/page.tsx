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
import { PageJsonLd } from '@/components/shared/json-ld';
import { aboutFaq as aboutFaqFallback, aboutHero as aboutHeroFallback, aboutMetadata } from '@/content/about-us';
import { buildMetadata, getPageSection } from '@/lib/api';

export function generateMetadata(): Promise<Metadata> {
    return buildMetadata('/about-us', {
        title: aboutMetadata.title,
        description: aboutMetadata.description,
        alternates: { canonical: '/about-us' },
        openGraph: { title: aboutMetadata.title, description: aboutMetadata.description, url: '/about-us' }
    });
}

export default async function AboutUsPage() {
    const [aboutHero, aboutFaq] = await Promise.all([
        getPageSection('about-us', 'aboutHero', aboutHeroFallback),
        getPageSection('about-us', 'aboutFaq', aboutFaqFallback)
    ]);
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
            <PageJsonLd path='/about-us' breadcrumb={[{ name: 'About Us', path: '/about-us' }]} />
        </>
    );
}
