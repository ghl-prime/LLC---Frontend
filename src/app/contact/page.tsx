import type { Metadata } from 'next';

import { ContactSection } from '@/components/pages/contact';
import { CtaBanner, PageHero } from '@/components/shared';
import { contactHero, contactMetadata } from '@/content/contact';

export const metadata: Metadata = {
    title: contactMetadata.title,
    description: contactMetadata.description,
    alternates: { canonical: '/contact' },
    openGraph: { title: contactMetadata.title, description: contactMetadata.description, url: '/contact' }
};

export default function ContactPage() {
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
        </>
    );
}
