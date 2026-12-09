import type { Metadata } from 'next';

import {
    AboutSection,
    CourseCategoriesSection,
    HeroSection,
    KeyServicesSection,
    LifeAtLlcSection,
    PopularCoursesSection,
    StatsBanner,
    StudyFlexiblySection,
    SubjectAreasSection,
    TestimonialsSection,
    VideoShortsSection,
    WhyChooseBanner
} from '@/components/pages/home';
import { CtaBanner, LanguagesSection } from '@/components/shared';
import { PageJsonLd } from '@/components/shared/json-ld';
import { homeMetadata } from '@/content/home';
import { buildMetadata, organizationJsonLd } from '@/lib/api';

export function generateMetadata(): Promise<Metadata> {
    return buildMetadata('/', {
        title: { absolute: homeMetadata.title },
        description: homeMetadata.description,
        alternates: { canonical: '/' }
    });
}

export default function HomePage() {
    return (
        <>
            <HeroSection />
            <CourseCategoriesSection />
            <PopularCoursesSection />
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
            <PageJsonLd path='/' fallback={organizationJsonLd()} />
        </>
    );
}
