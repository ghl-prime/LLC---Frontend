import type { Metadata } from 'next';

import { ContactHero, ContactSection } from '@/components/pages/contact';
import { CtaBanner } from '@/components/shared';
import { PageJsonLd } from '@/components/shared/json-ld';
import {
    contactHero as contactHeroFallback,
    contactIntro as contactIntroFallback,
    contactMetadata
} from '@/content/contact';
import { buildMetadata, contactJsonLd, getPageSection, getSiteConfig } from '@/lib/api';

export function generateMetadata(): Promise<Metadata> {
    return buildMetadata('/contact', {
        title: contactMetadata.title,
        description: contactMetadata.description,
        alternates: { canonical: '/contact' },
        openGraph: { title: contactMetadata.title, description: contactMetadata.description, url: '/contact' }
    });
}

export default async function ContactPage() {
    const [site, contactHero, contactIntro] = await Promise.all([
        getSiteConfig(),
        getPageSection('contact', 'contactHero', contactHeroFallback),
        getPageSection('contact', 'contactIntro', contactIntroFallback)
    ]);
    return (
        <>
            <ContactHero
                title={contactHero.title}
                image={contactHero.image}
                lead={contactIntro.lead}
                phone={site.phone}
                whatsappHref={site.whatsapp.href}
                whatsappLabel={contactIntro.whatsappLabel}
            />
            <ContactSection intro={contactIntro} />
            <CtaBanner />
            <PageJsonLd
                path='/contact'
                fallback={contactJsonLd()}
                breadcrumb={[{ name: 'Contact', path: '/contact' }]}
            />
        </>
    );
}
