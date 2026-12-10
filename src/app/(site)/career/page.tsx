import type { Metadata } from 'next';

import { CareerContact, CareerHero, CareerProfiles, CareerSteps } from '@/components/pages/career';
import { CtaBanner } from '@/components/shared';
import { PageJsonLd } from '@/components/shared/json-ld';
import { careerMetadata } from '@/content/career';
import { buildMetadata } from '@/lib/api';

export function generateMetadata(): Promise<Metadata> {
    return buildMetadata('/career', {
        title: { absolute: careerMetadata.title },
        description: careerMetadata.description,
        alternates: { canonical: '/career' },
        openGraph: { title: careerMetadata.title, description: careerMetadata.description, url: '/career' }
    });
}

export default function CareerPage() {
    return (
        <>
            <CareerHero />
            <CareerProfiles />
            <CareerSteps />
            <CareerContact />
            <CtaBanner />
            <PageJsonLd path='/career' breadcrumb={[{ name: 'Career', path: '/career' }]} />
        </>
    );
}
