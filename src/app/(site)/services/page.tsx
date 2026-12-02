import type { Metadata } from 'next';

import {
    ApplicationSection,
    ContactStrip,
    DocumentVerificationSection,
    IntroSection,
    MockInterviewsSection
} from '@/components/pages/services';
import { CtaBanner, LanguagesSection, PageHero } from '@/components/shared';
import { PageJsonLd } from '@/components/shared/json-ld';
import { servicesHero as servicesHeroFallback, servicesMetadata } from '@/content/services';
import { buildMetadata, getPageSection } from '@/lib/api';

export function generateMetadata(): Promise<Metadata> {
    return buildMetadata('/services', {
        title: servicesMetadata.title,
        description: servicesMetadata.description,
        alternates: { canonical: '/services' },
        openGraph: { title: servicesMetadata.title, description: servicesMetadata.description, url: '/services' }
    });
}

export default async function ServicesPage() {
    const servicesHero = await getPageSection('services', 'servicesHero', servicesHeroFallback);
    return (
        <>
            <PageHero title={servicesHero.title} image={servicesHero.image} animateTitle />
            <IntroSection />
            <ContactStrip />
            <LanguagesSection />
            <DocumentVerificationSection />
            <ApplicationSection />
            <MockInterviewsSection />
            <CtaBanner />
            <PageJsonLd path='/services' breadcrumb={[{ name: 'Services', path: '/services' }]} />
        </>
    );
}
