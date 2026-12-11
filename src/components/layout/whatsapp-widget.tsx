import { BrandGlyph } from '@/components/layout/social-icon';
import { getNavigation, getSiteConfig } from '@/lib/api';

/** Floating WhatsApp chat (live site: green label pill + 54px round WhatsApp button, bottom-right). */
export async function WhatsAppWidget() {
    const [site, { whatsAppLabel: label }] = await Promise.all([getSiteConfig(), getNavigation()]);

    return (
        <a
            href={site.whatsapp.href}
            target='_blank'
            rel='noopener noreferrer'
            aria-label={`${label} - chat with us on WhatsApp`}
            className='group fixed right-[15px] bottom-[15px] z-30 flex items-center gap-2.5'>
            <span className='hidden rounded-lg bg-whatsapp px-4 py-0.5 type-body text-white shadow-raised sm:block'>
                {label}
            </span>
            <span className='flex size-[54px] items-center justify-center rounded-full bg-whatsapp text-white shadow-float transition-transform duration-150 group-hover:scale-105'>
                <BrandGlyph glyph='whatsapp' className='size-8' />
            </span>
        </a>
    );
}
