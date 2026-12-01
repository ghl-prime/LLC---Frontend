import type { Metadata } from 'next';

import {
    ApplicationSection,
    ContactStrip,
    DocumentVerificationSection,
    IntroSection,
    MockInterviewsSection
} from '@/components/pages/services';
import { CtaBanner, LanguagesSection, PageHero } from '@/components/shared';
import { servicesHero, servicesMetadata } from '@/content/services';

export const metadata: Metadata = {
    title: servicesMetadata.title,
    description: servicesMetadata.description,
    alternates: { canonical: '/services' },
    openGraph: { title: servicesMetadata.title, description: servicesMetadata.description, url: '/services' }
};

export default function ServicesPage() {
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
        </>
    );
}
