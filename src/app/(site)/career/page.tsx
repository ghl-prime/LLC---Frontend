import type { Metadata } from 'next';

import { JoinTeamSection, RecruitingTicker } from '@/components/pages/career';
import { CtaBanner, PageHero } from '@/components/shared';
import { PageJsonLd } from '@/components/shared/json-ld';
import { careerHero as careerHeroFallback, careerMetadata } from '@/content/career';
import { buildMetadata, getPageSection } from '@/lib/api';

export function generateMetadata(): Promise<Metadata> {
    return buildMetadata('/career', {
        title: { absolute: careerMetadata.title },
        description: careerMetadata.description,
        alternates: { canonical: '/career' },
        openGraph: { title: careerMetadata.title, description: careerMetadata.description, url: '/career' }
    });
}

export default async function CareerPage() {
    const careerHero = await getPageSection('career', 'careerHero', careerHeroFallback);
    return (
        <>
            {/* Live title runs on one line at 1440 (1021px box); PageHero caps titles at 1000px. */}
            <PageHero title={careerHero.title} image={careerHero.image} animateTitle className='lg:[&_h1]:max-w-none' />
            <RecruitingTicker />
            <JoinTeamSection />
            <CtaBanner />
            <PageJsonLd path='/career' breadcrumb={[{ name: 'Career', path: '/career' }]} />
        </>
    );
}
