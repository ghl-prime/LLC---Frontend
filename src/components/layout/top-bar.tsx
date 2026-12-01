import Link from 'next/link';

import { Mail, Phone } from 'lucide-react';

import { ChromeContainer } from '@/components/layout/chrome-container';
import { SOCIAL_LABELS, SocialIcon, TOP_BAR_SOCIALS, WhatsAppSquareIcon } from '@/components/layout/social-icon';
import { topBarCta } from '@/content/navigation';
import { siteConfig } from '@/lib/site-config';

const itemClasses =
    'type-label inline-flex items-center gap-2.5 text-white transition-opacity duration-150 hover:opacity-80';
const divider = <span className='hidden h-[19px] w-px bg-white sm:block' aria-hidden='true' />;

/** Navy utility bar (52px): call · WhatsApp · email on the left, appointment pill + socials on the right. */
export function TopBar() {
    return (
        <div className='bg-navy text-white'>
            <ChromeContainer className='flex min-h-[52px] flex-wrap items-center justify-between gap-x-6 gap-y-2 py-2.5'>
                <div className='flex flex-wrap items-center gap-x-5 gap-y-1'>
                    <a href={siteConfig.phone.href} className={itemClasses}>
                        <Phone className='size-3.5 fill-current stroke-0' aria-hidden='true' />
                        <span className='tabular-nums'>{siteConfig.phone.display}</span>
                    </a>
                    {divider}
                    <a
                        href={siteConfig.whatsapp.href}
                        target='_blank'
                        rel='noopener noreferrer'
                        className={itemClasses}>
                        <WhatsAppSquareIcon className='size-3.5' />
                        <span className='tabular-nums'>{siteConfig.whatsapp.display}</span>
                    </a>
                    {divider}
                    <a href={`mailto:${siteConfig.email}`} className={itemClasses}>
                        <Mail className='size-3.5 fill-current stroke-navy' aria-hidden='true' />
                        <span>{siteConfig.email}</span>
                    </a>
                </div>
                <div className='flex items-center gap-7'>
                    <Link
                        href={topBarCta.href}
                        className='inline-flex h-[30px] items-center rounded-full bg-coral px-3 type-pill text-white transition-colors duration-150 hover:bg-white hover:text-navy'>
                        {topBarCta.label}
                    </Link>
                    <ul className='flex items-center gap-[21px]'>
                        {TOP_BAR_SOCIALS.map((platform) => (
                            <li key={platform}>
                                <a
                                    href={siteConfig.socials[platform]}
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
