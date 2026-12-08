import { Mail, Phone } from 'lucide-react';

import { ChromeContainer } from '@/components/layout/chrome-container';
import { BrandGlyph, SOCIAL_LABELS, SocialIcon, TOP_BAR_SOCIALS } from '@/components/layout/social-icon';
import { getSiteConfig } from '@/lib/api';

const itemClasses =
    'group type-label inline-flex items-center gap-2 text-white/90 transition-colors duration-150 hover:text-white';
const badgeClasses = 'flex items-center justify-center transition-colors duration-150 group-hover:text-coral';
const divider = <span className='hidden h-4 w-px bg-white/25 sm:block' aria-hidden='true' />;

/** Navy utility bar (52px): call · WhatsApp · email on the left, socials on the right. */
export async function TopBar() {
    const site = await getSiteConfig();
    return (
        <div className='hidden bg-navy text-white md:block'>
            <ChromeContainer className='flex min-h-[52px] flex-wrap items-center justify-between gap-x-6 gap-y-2 py-2.5'>
                <div className='flex flex-wrap items-center gap-x-5 gap-y-1'>
                    <a href={site.phone.href} className={itemClasses}>
                        <span className={badgeClasses}>
                            <Phone className='size-3.5' strokeWidth={2.2} aria-hidden='true' />
                        </span>
                        <span className='tabular-nums'>{site.phone.display}</span>
                    </a>
                    {divider}
                    <a href={site.whatsapp.href} target='_blank' rel='noopener noreferrer' className={itemClasses}>
                        <span className={badgeClasses}>
                            <BrandGlyph glyph='whatsapp' className='size-3.5' />
                        </span>
                        <span className='tabular-nums'>{site.whatsapp.display}</span>
                    </a>
                    {divider}
                    <a href={`mailto:${site.email}`} className={itemClasses}>
                        <span className={badgeClasses}>
                            <Mail className='size-3.5' strokeWidth={2.2} aria-hidden='true' />
                        </span>
                        <span>{site.email}</span>
                    </a>
                </div>
                <div className='flex items-center'>
                    <ul className='flex items-center gap-[21px]'>
                        {TOP_BAR_SOCIALS.map((platform) => (
                            <li key={platform}>
                                <a
                                    href={site.socials[platform]}
                                    target='_blank'
                                    rel='noopener noreferrer'
                                    aria-label={SOCIAL_LABELS[platform]}
                                    className='block text-white transition-opacity duration-150 hover:opacity-80'>
                                    <SocialIcon platform={platform} className='size-4' />
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </ChromeContainer>
        </div>
    );
}
