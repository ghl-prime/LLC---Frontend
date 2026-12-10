import type { ReactNode } from 'react';

import Link from 'next/link';

import { ArrowUp, Clock, Mail, MapPin, Phone, Star } from 'lucide-react';

import { BrandLogo } from '@/components/layout/brand-logo';
import { ChromeContainer } from '@/components/layout/chrome-container';
import { NavLink } from '@/components/layout/nav-link';
import { BrandGlyph, SOCIAL_LABELS, SOCIAL_ORDER, SocialIcon } from '@/components/layout/social-icon';
import { OpenStatus } from '@/components/pages/contact/open-status';
import { mainNav } from '@/content/navigation';
import { getNavigation, getSiteConfig } from '@/lib/api';
import type { NavItem } from '@/types';

/** Programme pages, taken from the header navigation so the footer never drifts from it. */
const PROGRAMME_HREFS = ['/courses', '/medical-foundation', '/international-foundation-year', '/services'];
const programmes = PROGRAMME_HREFS.map((href) => mainNav.find((item) => item.href === href)).filter(
    (item): item is NavItem => Boolean(item)
);

/** One faint brand colour per word of the watermark (navy, coral, blue). */
const WATERMARK_COLORS = ['text-navy/[0.32]', 'text-coral/[0.45]', 'text-sky-600/[0.38]'];

const socialTile =
    'flex size-10 items-center justify-center rounded-[5px] border border-line bg-white text-navy transition-colors duration-150 hover:border-coral hover:bg-coral hover:text-white';
const linkClasses = 'text-[15px] leading-6 transition-colors duration-150';

function ContactCard({
    icon,
    label,
    href,
    external,
    children
}: {
    icon: ReactNode;
    label: string;
    href?: string;
    external?: boolean;
    children: ReactNode;
}) {
    const body = (
        <>
            <span className='flex size-11 shrink-0 items-center justify-center rounded-[5px] bg-navy/[0.07] text-navy transition-colors duration-150 group-hover:bg-coral group-hover:text-white'>
                {icon}
            </span>
            <span className='flex min-w-0 flex-col gap-1'>
                <span className='text-[13px] text-ink-muted'>{label}</span>
                <span className='text-[15px] leading-[22px] font-medium break-words text-navy'>{children}</span>
            </span>
        </>
    );
    const card =
        'group flex items-center gap-4 rounded-[5px] border border-line bg-white px-5 py-4 transition-colors duration-150';
    if (!href) return <address className={`${card} not-italic`}>{body}</address>;
    return (
        <a
            href={href}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className={`${card} hover:border-navy/25 hover:shadow-[0_12px_30px_-18px_rgba(32,50,106,0.35)]`}>
            {body}
        </a>
    );
}

function LinkColumn({ title, items }: { title: string; items: ReadonlyArray<NavItem> }) {
    return (
        <nav aria-label={title} className='flex flex-col'>
            <h2 className='mb-5 text-sm font-semibold text-navy'>{title}</h2>
            <ul className='flex flex-col gap-3'>
                {items.map((item) => (
                    <li key={item.label}>
                        {'external' in item && item.external ? (
                            <a
                                href={item.href}
                                target='_blank'
                                rel='noopener noreferrer'
                                className={`${linkClasses} text-ink-muted hover:text-navy`}>
                                {item.label}
                            </a>
                        ) : (
                            <NavLink
                                href={item.href}
                                className={linkClasses}
                                activeClassName='text-coral'
                                inactiveClassName='text-ink-muted hover:text-navy'>
                                {item.label}
                            </NavLink>
                        )}
                    </li>
                ))}
            </ul>
        </nav>
    );
}

/**
 * Light footer: brand + socials beside four contact cards, a panel of link columns with opening hours, the legal
 * line, and the club name set as a large faint watermark along the bottom edge.
 */
export async function Footer() {
    const [site, { footer: footerContent }] = await Promise.all([getSiteConfig(), getNavigation()]);
    const [explore, resources] = footerContent.columns;
    const [hours, days] = site.businessHours;

    return (
        <footer className='relative isolate overflow-hidden bg-surface-strong text-ink'>
            <div
                aria-hidden='true'
                className='pointer-events-none absolute -top-40 left-1/2 -z-10 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-white/70 blur-3xl'
            />
            <ChromeContainer className='pt-16 lg:pt-20'>
                {/* Brand + contact */}
                <div className='grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16'>
                    <div className='flex flex-col'>
                        <Link href='/' className='w-fit' aria-label='London Language Club — Home'>
                            <BrandLogo className='h-24' sizes='192px' />
                        </Link>
                        <p className='mt-6 max-w-[440px] text-[15px] leading-7 text-ink-muted'>
                            {footerContent.about}{' '}
                            <Link
                                href={footerContent.readMore.href}
                                className='font-medium text-navy underline decoration-coral decoration-2 underline-offset-4 transition-colors duration-150 hover:text-coral'>
                                {footerContent.readMore.label.replace(/\s*→\s*$/, '')}
                            </Link>
                        </p>

                        <p className='mt-8 mb-3 text-sm font-semibold text-navy'>{footerContent.socialHeading}</p>
                        <ul className='flex flex-wrap items-center gap-2'>
                            {SOCIAL_ORDER.map((platform) => (
                                <li key={platform}>
                                    <a
                                        href={site.socials[platform]}
                                        target='_blank'
                                        rel='noopener noreferrer'
                                        aria-label={SOCIAL_LABELS[platform]}
                                        className={socialTile}>
                                        <SocialIcon platform={platform} className='size-[18px]' />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className='grid content-start gap-3 sm:grid-cols-2 sm:grid-rows-[110px_110px_auto]'>
                        <ContactCard
                            icon={<Phone className='size-[18px]' aria-hidden='true' />}
                            label='Call us'
                            href={site.phone.href}>
                            <span className='tabular-nums'>{site.phone.display}</span>
                        </ContactCard>
                        <ContactCard
                            icon={<BrandGlyph glyph='whatsapp' className='size-[18px]' />}
                            label='WhatsApp'
                            href={site.whatsapp.href}
                            external>
                            <span className='tabular-nums'>{site.whatsapp.display}</span>
                        </ContactCard>
                        <ContactCard
                            icon={<Mail className='size-[18px]' aria-hidden='true' />}
                            label='Email us'
                            href={`mailto:${site.email}`}>
                            <span className='break-all'>{site.email}</span>
                        </ContactCard>
                        <ContactCard icon={<MapPin className='size-[18px]' aria-hidden='true' />} label='Visit us'>
                            {site.address}
                        </ContactCard>
                        <a
                            href={site.googleReviews.url}
                            target='_blank'
                            rel='noopener noreferrer'
                            className='group flex items-center gap-3 rounded-[5px] border border-line bg-white px-5 py-3.5 transition-colors duration-150 hover:border-navy/25 sm:col-span-2'>
                            <span className='flex size-8 items-center justify-center rounded-[5px] bg-navy/[0.07] text-navy'>
                                <BrandGlyph glyph='google' className='size-[18px]' />
                            </span>
                            <span className='text-lg font-semibold text-navy tabular-nums'>
                                {site.googleReviews.rating}
                            </span>
                            <span className='flex' aria-hidden='true'>
                                {Array.from({ length: 5 }, (_, index) => (
                                    <Star key={index} className='size-3.5 fill-amber-400 stroke-0' />
                                ))}
                            </span>
                            <span className='text-sm text-ink-muted'>{site.googleReviews.count}</span>
                            <span className='ml-auto hidden text-sm font-medium text-navy underline decoration-coral decoration-2 underline-offset-4 group-hover:text-coral sm:inline'>
                                Read our reviews
                            </span>
                        </a>
                    </div>
                </div>

                {/* Link panel */}
                <div className='mt-12 grid grid-cols-2 gap-x-6 gap-y-10 rounded-[5px] border border-line bg-white p-7 sm:p-9 lg:grid-cols-4'>
                    {explore ? <LinkColumn title={explore.title} items={explore.items} /> : null}
                    <LinkColumn title='Programmes' items={programmes} />
                    {resources ? <LinkColumn title={resources.title} items={resources.items} /> : null}
                    <div className='col-span-2 flex flex-col lg:col-span-1'>
                        <h2 className='mb-5 text-sm font-semibold text-navy'>Opening hours</h2>
                        <p className='flex items-start gap-2.5 text-[15px] leading-6 text-ink'>
                            <Clock className='mt-1 size-4 shrink-0 text-coral' aria-hidden='true' />
                            <span>
                                {hours}
                                {days ? <span className='block text-ink-muted'>{days}</span> : null}
                            </span>
                        </p>
                        {hours ? (
                            <div className='mt-4'>
                                <OpenStatus hours={hours} />
                            </div>
                        ) : null}
                        <Link
                            href='/contact'
                            className='btn-premium mt-6 inline-flex h-11 w-fit items-center rounded-[5px] bg-coral px-5 text-sm font-semibold text-white'>
                            Book an appointment
                        </Link>
                    </div>
                </div>

                {/* Legal line */}
                <div className='mt-10 flex flex-col gap-3 border-t border-navy/10 pt-6 text-[13px] text-ink-muted lg:flex-row lg:items-center lg:justify-between'>
                    <p>{footerContent.copyright}</p>
                    <p>{site.companyRegistration}</p>
                    <div className='flex items-center justify-between gap-6'>
                        <p>{site.developer}</p>
                        <a
                            href='#'
                            className='inline-flex items-center gap-1.5 font-medium text-navy transition-colors duration-150 hover:text-coral'>
                            Back to top
                            <ArrowUp className='size-3.5' aria-hidden='true' />
                        </a>
                    </div>
                </div>
            </ChromeContainer>

            {/* Watermark */}
            <p
                aria-hidden='true'
                className='pointer-events-none mt-4 mb-6 text-center font-poppins text-[clamp(1.5rem,5.5vw,6rem)] leading-none font-bold tracking-tight whitespace-nowrap select-none'>
                {site.name.split(' ').map((word, index) => (
                    <span key={word} className={WATERMARK_COLORS[index % WATERMARK_COLORS.length]}>
                        {index > 0 ? ' ' : ''}
                        {word}
                    </span>
                ))}
            </p>
        </footer>
    );
}
