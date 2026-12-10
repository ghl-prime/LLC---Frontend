import type { Metadata } from 'next';

import { ServicesContact, ServicesHero, ServicesJourney } from '@/components/pages/services';
import { CtaBanner, LanguagesSection } from '@/components/shared';
import { PageJsonLd } from '@/components/shared/json-ld';
import { servicesMetadata } from '@/content/services';
import { buildMetadata } from '@/lib/api';

export function generateMetadata(): Promise<Metadata> {
    return buildMetadata('/services', {
        title: servicesMetadata.title,
        description: servicesMetadata.description,
        alternates: { canonical: '/services' },
        openGraph: { title: servicesMetadata.title, description: servicesMetadata.description, url: '/services' }
    });
}

export default function ServicesPage() {
    return (
        <>
            <ServicesHero />
            <ServicesJourney />
            <ServicesContact />
            <LanguagesSection />
            <CtaBanner />
            <PageJsonLd path='/services' breadcrumb={[{ name: 'Services', path: '/services' }]} />
        </>
    );
}
