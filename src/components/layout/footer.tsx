import type { ReactNode } from 'react';

import Link from 'next/link';

import { Mail, MapPin, Phone } from 'lucide-react';

import { BrandLogo } from '@/components/layout/brand-logo';
import { ChromeContainer } from '@/components/layout/chrome-container';
import { NavLink } from '@/components/layout/nav-link';
import { BrandGlyph, SOCIAL_LABELS, SOCIAL_ORDER, SocialIcon } from '@/components/layout/social-icon';
import { Stars } from '@/components/pages/home/reviews-slider';
import { Button } from '@/components/ui/button';
import { mainNav } from '@/content/navigation';
import { getNavigation, getSiteConfig } from '@/lib/api';
import type { NavItem } from '@/types';

/** Programme pages, taken from the header navigation so the footer never drifts from it. */
const PROGRAMME_HREFS = ['/courses', '/medical-foundation', '/international-foundation-year', '/services'];
const programmes = PROGRAMME_HREFS.map((href) => mainNav.find((item) => item.href === href)).filter(
    (item): item is NavItem => Boolean(item)
);

/** Policy links shown in the bottom row next to the social icons. */
const BOTTOM_HREFS = ['/cookies-policy', '/legal-disclaimer'];

const focusRing ='focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy';
const linkClasses = `text-[15px] leading-6 transition-colors duration-150 ${focusRing}`;

/** Contact row: plain icon (it names the channel), label, value. Hover changes the background only. */
function ContactRow({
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
            <span className='shrink-0 text-navy'>{icon}</span>
            <span className='flex min-w-0 flex-col'>
                <span className='text-[13px] text-ink-muted'>{label}</span>
                <span className='text-[15px] leading-[22px] font-medium break-words text-navy'>{children}</span>
            </span>
        </>
    );
    const row = 'flex items-center gap-3 rounded-md border border-line px-4 py-3.5';
    if (!href) return <address className={`${row} not-italic`}>{body}</address>;
    return (
        <a
            href={href}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className={`${row} transition-colors duration-150 hover:bg-surface-soft ${focusRing}`}>
            {body}
        </a>
    );
}

/** Agency credit link, tagged so the agency can see visits that come from this footer. */
const DEVELOPER_NAME = 'Octopi Digital LLC';
const DEVELOPER_URL =
    'https://www.octopi-digital.com/?utm_source=londonlanguageclub.co.uk&utm_medium=referral&utm_campaign=footer_credit';

/** "Developed by Octopi Digital LLC" with the agency name linked (the rest of the text comes from site settings). */
function DeveloperCredit({ text }: { text: string }) {
    const at = text.indexOf(DEVELOPER_NAME);
    const link = (
        <a
            href={DEVELOPER_URL}
            target='_blank'
            rel='noopener'
            className={`font-medium text-navy underline-offset-4 hover:underline ${focusRing}`}>
            {DEVELOPER_NAME}
        </a>
    );
    if (at === -1) return <p>{text}</p>;
    return (
        <p>
            {text.slice(0, at)}
            {link}
            {text.slice(at + DEVELOPER_NAME.length)}
        </p>
    );
}

function LinkColumn({ title, items }: { title: string; items: ReadonlyArray<NavItem> }) {
    return (
        <nav aria-label={title}>
            <h2 className='text-[15px] font-semibold text-navy'>{title}</h2>
            <ul className='mt-3 flex flex-col gap-2'>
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
                                activeClassName='font-semibold text-navy'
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
 * Asymmetric split footer: a navy brand panel (logo, about, Google rating, hours, booking) beside a light panel with
 * contact rows, three link columns and socials, then the legal line.
 */
export async function Footer() {
    const [site, { footer: footerContent }] = await Promise.all([getSiteConfig(), getNavigation()]);
    const [explore, resourcesColumn] = footerContent.columns;
    // Cookie and legal pages sit in the bottom row beside the socials, not in the Site Resources column.
    const isBottomLink = (item: NavItem) => BOTTOM_HREFS.includes(item.href);
    const bottomLinks = resourcesColumn?.items.filter(isBottomLink) ?? [];
    const resources = resourcesColumn
        ? { ...resourcesColumn, items: resourcesColumn.items.filter((item) => !isBottomLink(item)) }
        : undefined;
    const [hours, days] = site.businessHours;
    const google = site.googleReviews;

    return (
        <footer className='bg-surface-soft text-ink'>
            <ChromeContainer className='pt-12 pb-7 lg:pt-16'>
                <div className='grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12'>
                    {/* Brand panel */}
                    <div className='flex flex-col justify-between gap-8 rounded-lg bg-navy p-7 text-white lg:col-span-4'>
                        <div>
                            <Link
                                href='/'
                                className='block w-fit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'
                                aria-label='London Language Club - Home'>
                                <BrandLogo variant='white' className='h-20 w-auto' sizes='160px' />
                            </Link>
                            <p className='mt-5 text-[15px] leading-7 text-on-dark-muted'>
                                {footerContent.about}{' '}
                                <Link
                                    href={footerContent.readMore.href}
                                    className='font-medium text-white underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'>
                                    {footerContent.readMore.label.replace(/\s*→\s*$/, '')}
                                </Link>
                            </p>
                            <a
                                href={google.url}
                                target='_blank'
                                rel='noopener noreferrer'
                                className='group mt-6 flex w-fit flex-wrap items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'>
                                <span className='flex size-6 items-center justify-center rounded-sm bg-white'>
                                    <BrandGlyph glyph='google' className='size-4 text-navy' />
                                </span>
                                <span className='font-semibold tabular-nums'>{google.rating}</span>
                                <Stars size='sm' rating={Number(google.rating)} />
                                <span className='text-[15px] text-on-dark-muted underline-offset-4 group-hover:underline'>
                                    {google.count}
                                </span>
                            </a>
                        </div>

                        <div className='border-t border-white/20 pt-5'>
                            <p className='flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-[15px]'>
                                <span className='text-on-dark-muted'>Opening hours</span>
                                <span className='font-medium'>
                                    {days ? `${days}, ` : ''}
                                    {hours}
                                </span>
                            </p>
                            <Button asChild size='cta' variant='primaryOnDark' className='mt-5 w-full'>
                                <Link href='/contact'>Book an appointment</Link>
                            </Button>
                        </div>
                    </div>

                    {/* Content panel */}
                    <div className='flex flex-col gap-8 rounded-lg border border-line bg-surface p-6 md:p-7 lg:col-span-8'>
                        <div className='grid grid-cols-1 gap-3 sm:grid-cols-2'>
                            <ContactRow icon={<Phone className='size-5' aria-hidden='true' />} label='Call us' href={site.phone.href}>
                                <span className='tabular-nums'>{site.phone.display}</span>
                            </ContactRow>
                            <ContactRow
                                icon={<BrandGlyph glyph='whatsapp' className='size-5' />}
                                label='WhatsApp'
                                href={site.whatsapp.href}
                                external>
                                <span className='tabular-nums'>{site.whatsapp.display}</span>
                            </ContactRow>
                            <ContactRow
                                icon={<Mail className='size-5' aria-hidden='true' />}
                                label='Email us'
                                href={`mailto:${site.email}`}>
                                <span className='break-all'>{site.email}</span>
                            </ContactRow>
                            <ContactRow icon={<MapPin className='size-5' aria-hidden='true' />} label='Visit us'>
                                {site.address}
                            </ContactRow>
                        </div>

                        <div className='grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3'>
                            {explore ? <LinkColumn title={explore.title} items={explore.items} /> : null}
                            <LinkColumn title='Programmes' items={programmes} />
                            {resources ? <LinkColumn title={resources.title} items={resources.items} /> : null}
                        </div>

                        <div className='mt-auto flex flex-col gap-4 border-t border-line pt-5 md:flex-row md:items-center md:justify-between'>
                            <div className='flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6'>
                                <p className='text-[15px] font-semibold text-navy'>{footerContent.socialHeading}</p>
                                {bottomLinks.length ? (
                                    <nav aria-label='Legal'>
                                        <ul className='flex flex-wrap items-center gap-x-5 gap-y-2'>
                                            {bottomLinks.map((item) => (
                                                <li key={item.href}>
                                                    <NavLink
                                                        href={item.href}
                                                        className={linkClasses}
                                                        activeClassName='font-semibold text-navy'
                                                        inactiveClassName='text-ink-muted hover:text-navy'>
                                                        {item.label}
                                                    </NavLink>
                                                </li>
                                            ))}
                                        </ul>
                                    </nav>
                                ) : null}
                            </div>
                            <ul className='flex flex-wrap items-center gap-2'>
                                {SOCIAL_ORDER.map((platform) => (
                                    <li key={platform}>
                                        <a
                                            href={site.socials[platform]}
                                            target='_blank'
                                            rel='noopener noreferrer'
                                            aria-label={SOCIAL_LABELS[platform]}
                                            className={`flex size-11 items-center justify-center rounded-md border border-line text-navy transition-colors duration-150 hover:bg-navy-soft ${focusRing}`}>
                                            <SocialIcon platform={platform} className='size-[18px]' />
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Legal line */}
                <div className='mt-6 flex flex-col gap-3 border-t border-line pt-5 text-[13px] text-ink-muted lg:flex-row lg:items-center lg:justify-between'>
                    <p>{footerContent.copyright}</p>
                    <p>{site.companyRegistration}</p>
                    <DeveloperCredit text={site.developer} />
                </div>
            </ChromeContainer>
        </footer>
    );
}
