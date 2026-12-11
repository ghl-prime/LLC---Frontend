import type { Metadata } from 'next';

import {
    AboutApproachSection,
    AboutCommitmentsSection,
    AboutGallerySection,
    AboutIntakesSection,
    AboutIntroSection,
    AboutNetworkSection,
    AboutVisitSection,
    WhoWeAreSection
} from '@/components/pages/about-us';
import { WhyChooseBanner } from '@/components/pages/home';
import { CtaBanner, FaqSection } from '@/components/shared';
import { PageJsonLd } from '@/components/shared/json-ld';
import { aboutFaq as aboutFaqFallback, aboutMetadata } from '@/content/about-us';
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
    const aboutFaq = await getPageSection('about-us', 'aboutFaq', aboutFaqFallback);
    return (
        <>
            <AboutIntroSection />
            <WhoWeAreSection />
            <WhyChooseBanner />
            <AboutGallerySection />
            <AboutNetworkSection />
            <AboutApproachSection />
            <AboutCommitmentsSection />
            <AboutIntakesSection />
            <AboutVisitSection />
            <FaqSection title={aboutFaq.title} items={aboutFaq.items} />
            <CtaBanner />
            <PageJsonLd path='/about-us' breadcrumb={[{ name: 'About Us', path: '/about-us' }]} />
        </>
    );
}
