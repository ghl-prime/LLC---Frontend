import Link from 'next/link';

import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';

import { BrandLogo } from '@/components/layout/brand-logo';
import { ChromeContainer } from '@/components/layout/chrome-container';
import { NavLink } from '@/components/layout/nav-link';
import {
    BrandGlyph,
    SOCIAL_LABELS,
    SOCIAL_ORDER,
    SocialIcon,
    WhatsAppSquareIcon
} from '@/components/layout/social-icon';
import { getNavigation, getSiteConfig } from '@/lib/api';

const linkClasses = 'type-body leading-5 transition-colors duration-150';
const contactClasses =
    'type-body inline-flex items-start gap-2.5 text-footer-text transition-colors duration-150 hover:text-white';
const socialCircle =
    'flex size-9 items-center justify-center rounded-full border border-white/60 text-white transition-colors duration-150 hover:border-coral hover:bg-coral';

function ColumnHeading({ children }: { children: string }) {
    return (
        <h2 className='mb-9 inline-flex flex-col gap-3 type-footer-heading text-white'>
            {children}
            <span className='h-1 w-[124px] bg-white' aria-hidden='true' />
        </h2>
    );
}

/** Navy footer — brand column, Quick Links, Site Resources, Contact Us, full-width rule, legal line. */
export async function Footer() {
    const [site, { footer: footerContent }] = await Promise.all([getSiteConfig(), getNavigation()]);
    return (
        <footer className='bg-navy pt-[70px] pb-16 text-footer-text'>
            <ChromeContainer>
                <div className='grid grid-cols-1 gap-10 px-2.5 pb-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5'>
                    {/* Brand column — white logo directly on navy, no background box */}
                    <div className='flex flex-col'>
                        <Link href='/' className='mb-12 w-fit' aria-label='London Language Club — Home'>
                            <BrandLogo variant='white' className='h-20' sizes='160px' />
                        </Link>
                        <p className='line-clamp-3 max-w-[268px] type-small text-footer-text'>{footerContent.about}</p>
                        <Link
                            href={footerContent.readMore.href}
                            className='mt-0.5 inline-flex w-fit items-center gap-1.5 type-small font-medium text-footer-text hover:text-white'>
                            {footerContent.readMore.label.replace(/\s*→\s*$/, '')}
                            <ArrowRight className='size-4' aria-hidden='true' />
                        </Link>
                        <p className='mt-14 mb-3.5 type-small text-footer-text'>{footerContent.socialHeading}</p>
                        <ul className='flex items-center gap-[5px]'>
                            {SOCIAL_ORDER.map((platform) => (
                                <li key={platform}>
                                    <a
                                        href={site.socials[platform]}
                                        target='_blank'
                                        rel='noopener noreferrer'
                                        aria-label={SOCIAL_LABELS[platform]}
                                        className={socialCircle}>
                                        <SocialIcon platform={platform} className='size-[18px]' />
                                    </a>
                                </li>
                            ))}
                            <li>
                                <a
                                    href={site.googleReviews.url}
                                    target='_blank'
                                    rel='noopener noreferrer'
                                    aria-label='Google reviews'
                                    className={socialCircle}>
                                    <BrandGlyph glyph='google' className='size-[18px]' />
                                </a>
                            </li>
                        </ul>
                    </div>

                    {footerContent.columns.map((column) => (
                        <nav key={column.title} aria-label={column.title} className='flex flex-col'>
                            <ColumnHeading>{column.title}</ColumnHeading>
                            <ul className='flex flex-col gap-[26px]'>
                                {column.items.map((item) => (
                                    <li key={item.label}>
                                        {'external' in item && item.external ? (
                                            <a
                                                href={item.href}
                                                target='_blank'
                                                rel='noopener noreferrer'
                                                className={`${linkClasses} text-footer-text hover:text-white`}>
                                                {item.label}
                                            </a>
                                        ) : (
                                            <NavLink
                                                href={item.href}
                                                className={linkClasses}
                                                activeClassName='text-coral'
                                                inactiveClassName='text-footer-text hover:text-white'>
                                                {item.label}
                                            </NavLink>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    ))}

                    <div className='flex flex-col'>
                        <ColumnHeading>{footerContent.contactTitle}</ColumnHeading>
                        <ul className='flex flex-col gap-3.5'>
                            <li>
                                <a href={site.phone.href} className={contactClasses}>
                                    <Phone
                                        className='mt-1.5 size-3.5 shrink-0 fill-white stroke-0'
                                        aria-hidden='true'
                                    />
                                    <span className='tabular-nums'>{site.phone.display}</span>
                                </a>
                            </li>
                            <li>
                                <a
                                    href={site.whatsapp.href}
                                    target='_blank'
                                    rel='noopener noreferrer'
                                    className={contactClasses}>
                                    <WhatsAppSquareIcon className='mt-1.5 size-3.5 shrink-0 text-white' />
                                    <span className='tabular-nums'>{site.whatsapp.display}</span>
                                </a>
                            </li>
                            <li>
                                <a href={`mailto:${site.email}`} className={contactClasses}>
                                    <Mail
                                        className='mt-1.5 size-3.5 shrink-0 fill-white stroke-navy'
                                        aria-hidden='true'
                                    />
                                    <span className='break-all'>{site.email}</span>
                                </a>
                            </li>
                            <li>
                                <address className={`${contactClasses} not-italic`}>
                                    <MapPin
                                        className='mt-1.5 size-3.5 shrink-0 fill-white stroke-navy'
                                        aria-hidden='true'
                                    />
                                    <span>{site.address}</span>
                                </address>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className='h-0.5 w-full bg-white' />

                <div className='flex flex-col gap-2 px-[15px] pt-3 sm:flex-row sm:items-start sm:justify-between'>
                    <p className='type-small text-footer-text'>{footerContent.copyright}</p>
                    <div className='flex flex-col gap-2 sm:items-end'>
                        <p className='type-small text-footer-text'>{site.companyRegistration}</p>
                        <p className='type-small text-footer-text'>{site.developer}</p>
                    </div>
                </div>
            </ChromeContainer>
        </footer>
    );
}
