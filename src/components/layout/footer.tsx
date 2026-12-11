import type { ReactNode } from 'react';

import Link from 'next/link';

import { ArrowRight, Clock, Mail, MapPin, Phone } from 'lucide-react';

import { BrandLogo } from '@/components/layout/brand-logo';
import { ChromeContainer } from '@/components/layout/chrome-container';
import { NavLink } from '@/components/layout/nav-link';
import { BrandGlyph, SOCIAL_LABELS, SOCIAL_ORDER, SocialIcon } from '@/components/layout/social-icon';
import { Button } from '@/components/ui/button';
import { getNavigation, getSiteConfig } from '@/lib/api';
import type { NavItem } from '@/types';

const subject = (name: string) => `/courses?${new URLSearchParams({ category: name })}#directory`;

/** Footer link columns (fixed here so every real page and the main subject areas are reachable). */
const QUICK_LINKS: ReadonlyArray<NavItem> = [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about-us' },
    { label: 'Courses', href: '/courses' },
    { label: 'Services', href: '/services' },
    { label: 'Contact Us', href: '/contact' }
];
const PROGRAMMES: ReadonlyArray<NavItem> = [
    { label: 'Medical Foundation', href: '/medical-foundation' },
    { label: 'NCUK Foundation', href: '/international-foundation-year' },
    { label: 'Foundation Year application', href: '/international-foundation-year-application' },
    { label: 'Business & Management', href: subject('Business & Management') },
    { label: 'Computing & Technology', href: subject('Computing & Technology') },
    { label: 'Health & Social Care', href: subject('Health & Social Care') }
];
const RESOURCES: ReadonlyArray<NavItem> = [
    { label: 'Blog', href: '/blog' },
    { label: 'Career', href: '/career' },
    { label: 'Student Reviews', href: '/reviews' },
    { label: 'Gallery', href: '/gallery' }
];

/** Policy pages get their own column instead of sitting in Site Resources. */
const POLICY_HREFS = ['/privacy-policy', '/cookies-policy', '/legal-disclaimer'];

const focusRing = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white';
const linkClasses = `text-[15px] leading-6 transition-colors duration-150 ${focusRing}`;

/** Icon row in the brand column: the icon names the channel, the value carries the content. */
function InfoRow({ icon, children }: { icon: ReactNode; children: ReactNode }) {
    return (
        <li className='flex max-w-[34ch] gap-3 text-[15px] leading-6 text-on-dark-muted'>
            <span className='mt-0.5 shrink-0 text-white'>{icon}</span>
            <div className='min-w-0'>{children}</div>
        </li>
    );
}

const inlineLink = `text-on-dark-muted transition-colors duration-150 hover:text-white ${focusRing}`;

/** Agency credit link, tagged so the agency can see visits that come from this footer. */
const DEVELOPER_NAME = 'Octopi Digital LLC';
const DEVELOPER_URL =
    'https://www.octopi-digital.com/?utm_source=londonlanguageclub.co.uk&utm_medium=referral&utm_campaign=footer_credit';

function DeveloperCredit({ text }: { text: string }) {
    const at = text.indexOf(DEVELOPER_NAME);
    const link = (
        <a
            href={DEVELOPER_URL}
            target='_blank'
            rel='noopener'
            className={`font-medium text-white underline-offset-4 hover:underline ${focusRing}`}>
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
            <h2 className='text-[12px] font-semibold tracking-[0.14em] text-white uppercase'>{title}</h2>
            <ul className='mt-5 flex flex-col gap-3'>
                {items.map((item) => (
                    <li key={item.label}>
                        <NavLink
                            href={item.href}
                            className={linkClasses}
                            activeClassName='font-semibold text-white'
                            inactiveClassName='text-on-dark-muted hover:text-white'>
                            {item.label}
                        </NavLink>
                    </li>
                ))}
            </ul>
        </nav>
    );
}

/**
 * Footer: a white call-to-action card on top, then a brand column (logo, about, contact rows, socials) beside four
 * link columns, closed by the legal line.
 */
export async function Footer() {
    const [site, { footer: footerContent }] = await Promise.all([getSiteConfig(), getNavigation()]);
    const [explore, resourcesColumn] = footerContent.columns;
    const allResources = resourcesColumn?.items ?? [];
    const isPolicy = (item: NavItem) => POLICY_HREFS.includes(item.href);
    const policies = allResources.filter(isPolicy);
    const [hours, days] = site.businessHours;

    return (
        <footer className='bg-navy-dark text-white'>
            <ChromeContainer className='pt-12 pb-8 lg:pt-16'>
                {/* Call to action */}
                <div className='flex flex-col gap-6 rounded-lg bg-surface p-7 md:flex-row md:items-center md:justify-between md:p-9'>
                    <div className='max-w-[60ch]'>
                        <h2 className='text-[24px] leading-tight font-semibold text-navy md:text-[28px]'>
                            Ready to plan your studies in the UK?
                        </h2>
                        <p className='mt-2 text-[16px] leading-7 text-ink-muted'>
                            Talk to an adviser about courses, foundation years and university applications.
                        </p>
                    </div>
                    <div className='flex shrink-0 flex-col gap-3 sm:flex-row'>
                        <Button asChild size='cta' variant='primary'>
                            <Link href='/contact'>
                                Book an appointment
                                <ArrowRight className='size-4' aria-hidden='true' />
                            </Link>
                        </Button>
                        <Button asChild size='cta' variant='outline'>
                            <a href={site.whatsapp.href} target='_blank' rel='noopener noreferrer'>
                                <BrandGlyph glyph='whatsapp' className='size-[18px]' />
                                WhatsApp us
                            </a>
                        </Button>
                    </div>
                </div>

                <div className='mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10'>
                    {/* Brand column */}
                    <div className='lg:col-span-4'>
                        <Link href='/' className={`block w-fit ${focusRing}`} aria-label='London Language Club - Home'>
                            <BrandLogo variant='white' className='h-20 w-auto' sizes='160px' />
                        </Link>
                        <p className='mt-5 max-w-[46ch] text-[15px] leading-7 text-on-dark-muted'>
                            {footerContent.about}{' '}
                            <Link
                                href={footerContent.readMore.href}
                                className={`font-medium text-white underline underline-offset-4 ${focusRing}`}>
                                {footerContent.readMore.label.replace(/\s*→\s*$/, '')}
                            </Link>
                        </p>
                        <p className='mt-4 text-[13px] text-on-dark-muted'>{site.companyRegistration}</p>
                        <ul
                            className='mt-6 flex flex-wrap items-center gap-2.5'
                            aria-label={footerContent.socialHeading}>
                            {SOCIAL_ORDER.map((platform) => (
                                <li key={platform}>
                                    <a
                                        href={site.socials[platform]}
                                        target='_blank'
                                        rel='noopener noreferrer'
                                        aria-label={SOCIAL_LABELS[platform]}
                                        className={`flex size-11 items-center justify-center rounded-full border border-white/25 text-white transition-colors duration-150 hover:bg-navy ${focusRing}`}>
                                        <SocialIcon platform={platform} className='size-[18px]' />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Link columns + contact */}
                    <div className='grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-[1fr_1fr_1fr_1.5fr] lg:col-span-8 lg:pl-8'>
                        <LinkColumn title={explore?.title ?? 'Quick Links'} items={QUICK_LINKS} />
                        <LinkColumn title='Programmes' items={PROGRAMMES} />
                        <LinkColumn title={resourcesColumn?.title ?? 'Site Resources'} items={RESOURCES} />
                        <div className='col-span-2 sm:col-span-1'>
                            <h2 className='text-[12px] font-semibold tracking-[0.14em] text-white uppercase'>
                                Contact
                            </h2>
                            <ul className='mt-5 flex flex-col gap-4'>
                                <InfoRow icon={<MapPin className='size-5' aria-hidden='true' />}>
                                    <address className='not-italic'>{site.address}</address>
                                </InfoRow>
                                <li className='grid grid-cols-[20px_1fr] gap-x-3 gap-y-1 text-[15px] leading-6 tabular-nums'>
                                    <Phone className='mt-0.5 size-5 text-white' aria-hidden='true' />
                                    <a href={site.phone.href} className={`w-fit ${inlineLink}`}>
                                        {site.phone.display}
                                    </a>
                                    <BrandGlyph glyph='whatsapp' className='mt-0.5 size-5 text-white' />
                                    <a
                                        href={site.whatsapp.href}
                                        target='_blank'
                                        rel='noopener noreferrer'
                                        aria-label={`WhatsApp ${site.whatsapp.display}`}
                                        className={`w-fit ${inlineLink}`}>
                                        {site.whatsapp.display}
                                    </a>
                                </li>
                                <InfoRow icon={<Mail className='size-5' aria-hidden='true' />}>
                                    <a href={`mailto:${site.email}`} className={`break-all ${inlineLink}`}>
                                        {site.email}
                                    </a>
                                </InfoRow>
                                <InfoRow icon={<Clock className='size-5' aria-hidden='true' />}>
                                    <p>{days}</p>
                                    <p className='text-white'>{hours}</p>
                                </InfoRow>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Legal line: copyright, policies, developer credit */}
                <div className='mt-12 flex flex-col gap-4 border-t border-white/15 pt-6 text-[13px] text-on-dark-muted lg:flex-row lg:items-center lg:justify-between'>
                    <p>{footerContent.copyright}</p>
                    {policies.length ? (
                        <nav aria-label='Policies'>
                            <ul className='flex flex-wrap items-center gap-x-6 gap-y-2'>
                                {policies.map((item) => (
                                    <li key={item.label}>
                                        <NavLink
                                            href={item.href}
                                            className={`text-[13px] transition-colors duration-150 ${focusRing}`}
                                            activeClassName='font-semibold text-white'
                                            inactiveClassName='text-on-dark-muted hover:text-white'>
                                            {item.label}
                                        </NavLink>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    ) : null}
                    <DeveloperCredit text={site.developer} />
                </div>
            </ChromeContainer>
        </footer>
    );
}
