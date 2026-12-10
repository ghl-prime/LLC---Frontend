import type { Metadata } from 'next';

import {
    MedicalAudience,
    MedicalExperience,
    MedicalHero,
    MedicalJourney,
    MedicalModules,
    MedicalProgression,
    MedicalReady,
    MedicalRequirements,
    MedicalWhy
} from '@/components/pages/medical-foundation';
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
            <MedicalHero />
            <MedicalAudience />
            <MedicalWhy />
            <MedicalModules />
            <MedicalProgression />
            <MedicalRequirements />
            <MedicalJourney />
            <MedicalExperience />
            <MedicalReady />
            <PageJsonLd
                path='/medical-foundation'
                breadcrumb={[{ name: 'Medical Foundation Programme', path: '/medical-foundation' }]}
            />
        </>
    );
}
