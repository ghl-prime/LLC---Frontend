import type { Metadata } from 'next';

import {
    AboutSection,
    ComparisonSection,
    CourseCategoriesSection,
    HeroSection,
    HomeScrollMotion,
    KeyServicesSection,
    LatestArticlesSection,
    LifeAtLlcSection,
    PopularCoursesSection,
    StatsBanner,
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
            <HomeScrollMotion />
            <HeroSection />
            <AboutSection />
            <StatsBanner />
            <KeyServicesSection />
            <ComparisonSection />
            {/*<CourseCategoriesSection /> */}
            <PopularCoursesSection />
            <SubjectAreasSection />
            <WhyChooseBanner />
            <TestimonialsSection />
            <LanguagesSection />
            <VideoShortsSection />
            <LifeAtLlcSection />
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
