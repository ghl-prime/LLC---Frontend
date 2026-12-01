import type { Metadata } from 'next';

import {
    AboutSection,
    HeroSection,
    IntroBanner,
    KeyServicesSection,
    LifeAtLlcSection,
    StatsBanner,
    StudyFlexiblySection,
    SubjectAreasSection,
    TestimonialsSection,
    VideoShortsSection,
    WhyChooseBanner
} from '@/components/pages/home';
import { CtaBanner, LanguagesSection } from '@/components/shared';
import { homeMetadata } from '@/content/home';

export const metadata: Metadata = {
    title: { absolute: homeMetadata.title },
    description: homeMetadata.description,
    alternates: { canonical: '/' }
};

export default function HomePage() {
    return (
        <>
            <HeroSection />
            <IntroBanner />
            <AboutSection />
            <StatsBanner />
            <StudyFlexiblySection />
            <KeyServicesSection />
            <SubjectAreasSection />
            <LanguagesSection />
            <WhyChooseBanner />
            <VideoShortsSection />
            <LifeAtLlcSection />
            <TestimonialsSection />
            <CtaBanner containerSize='wide' />
        </>
    );
}
