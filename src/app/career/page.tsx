import type { Metadata } from 'next';

import { JoinTeamSection, RecruitingTicker } from '@/components/pages/career';
import { CtaBanner, PageHero } from '@/components/shared';
import { careerHero, careerMetadata } from '@/content/career';

export const metadata: Metadata = {
    title: { absolute: careerMetadata.title },
    description: careerMetadata.description,
    alternates: { canonical: '/career' },
    openGraph: { title: careerMetadata.title, description: careerMetadata.description, url: '/career' }
};

export default function CareerPage() {
    return (
        <>
            {/* Live title runs on one line at 1440 (1021px box); PageHero caps titles at 1000px. */}
            <PageHero title={careerHero.title} image={careerHero.image} animateTitle className='lg:[&_h1]:max-w-none' />
            <RecruitingTicker />
            <JoinTeamSection />
            <CtaBanner />
        </>
    );
}
