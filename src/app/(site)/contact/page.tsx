import type { Metadata } from 'next';

import { ContactSection } from '@/components/pages/contact';
import { CtaBanner, PageHero } from '@/components/shared';
import { PageJsonLd } from '@/components/shared/json-ld';
import { contactHero as contactHeroFallback, contactMetadata } from '@/content/contact';
import { buildMetadata, contactJsonLd, getPageSection } from '@/lib/api';

export function generateMetadata(): Promise<Metadata> {
    return buildMetadata('/contact', {
        title: contactMetadata.title,
        description: contactMetadata.description,
        alternates: { canonical: '/contact' },
        openGraph: { title: contactMetadata.title, description: contactMetadata.description, url: '/contact' }
    });
}

export default async function ContactPage() {
    const contactHero = await getPageSection('contact', 'contactHero', contactHeroFallback);
    return (
        <>
            {/* Live Contact banner is taller (500px) and sets its title in Poppins. */}
            <PageHero
                title={contactHero.title}
                image={contactHero.image}
                animateTitle
                className='lg:h-[500px] [&_h1]:font-poppins'
            />
            <ContactSection />
            <CtaBanner />
            <PageJsonLd
                path='/contact'
                fallback={contactJsonLd()}
                breadcrumb={[{ name: 'Contact', path: '/contact' }]}
            />
        </>
    );
}
