import type { Metadata } from 'next';

import {
    AboutSection,
    ComparisonSection,
    CourseCategoriesSection,
    HeroSection,
    KeyServicesSection,
    LatestArticlesSection,
    LifeAtLlcSection,
    PopularCoursesSection,
    StatsBanner,
    StudentJourneySection,
    SubjectAreasSection,
    TestimonialsSection,
    VideoShortsSection,
    WhyChooseBanner
} from '@/components/pages/home';
import { CtaBanner, FaqSection, LanguagesSection } from '@/components/shared';
import { PageJsonLd } from '@/components/shared/json-ld';
import { homeFaq as homeFaqFallback, homeMetadata } from '@/content/home';
import { buildMetadata, getPageSection, organizationJsonLd } from '@/lib/api';

export function generateMetadata(): Promise<Metadata> {
    return buildMetadata('/', {
        title: { absolute: homeMetadata.title },
        description: homeMetadata.description,
        alternates: { canonical: '/' }
    });
}

export default async function HomePage() {
    const homeFaq = await getPageSection('home', 'homeFaq', homeFaqFallback);
    return (
        <>
            <HeroSection />
            <CourseCategoriesSection />
            <PopularCoursesSection />
            <StatsBanner />
            <AboutSection />
            <KeyServicesSection />
            <SubjectAreasSection />
            <StudentJourneySection />
            <LanguagesSection />
            <ComparisonSection />
            <WhyChooseBanner />
            <VideoShortsSection />
            <LifeAtLlcSection />
            <TestimonialsSection />
            <LatestArticlesSection />
            <FaqSection
                eyebrow={homeFaq.eyebrow}
                title={homeFaq.title}
                description={homeFaq.description}
                items={homeFaq.items}
            />
            <CtaBanner containerSize='wide' />
            <PageJsonLd path='/' fallback={organizationJsonLd()} />
        </>
    );
}
