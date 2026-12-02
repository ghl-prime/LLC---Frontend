import Link from 'next/link';

import { BrandLogo } from '@/components/layout/brand-logo';
import { ChromeContainer } from '@/components/layout/chrome-container';
import { MobileNav } from '@/components/layout/mobile-nav';
import { NavLink } from '@/components/layout/nav-link';
import { getNavigation, getSiteConfig } from '@/lib/api';

const navItemClasses = 'type-nav whitespace-nowrap transition-colors duration-150';

/** White sticky header (92px) with soft shadow — logo, Poppins 16/600 menu, rounded "Join With Us" CTA. */
export async function Header() {
    const [site, { mainNav, mobileExtraNav, headerCta, topBarCta }] = await Promise.all([
        getSiteConfig(),
        getNavigation()
    ]);
    return (
        <header className='sticky top-0 z-40 bg-surface shadow-header'>
            <ChromeContainer className='flex h-[72px] items-center justify-between gap-6 lg:h-[92px]'>
                <Link href='/' className='flex shrink-0 items-center' aria-label='London Language Club — Home'>
                    <BrandLogo className='h-[52px] lg:h-[62px]' priority sizes='110px' />
                </Link>

                <nav aria-label='Main' className='hidden items-center gap-7 xl:flex'>
                    {mainNav.map((item) =>
                        item.external ? (
                            <a
                                key={item.href}
                                href={item.href}
                                className={`${navItemClasses} text-text hover:text-coral`}>
                                {item.label}
                            </a>
                        ) : (
                            <NavLink
                                key={item.href}
                                href={item.href}
                                className={navItemClasses}
                                activeClassName='text-coral'
                                inactiveClassName='text-text hover:text-coral'>
                                {item.label}
                            </NavLink>
                        )
                    )}
                </nav>

                <div className='flex items-center gap-2'>
                    <Link
                        href={headerCta.href}
                        className='inline-flex h-[42px] items-center rounded-xl bg-coral px-4 type-pill text-white transition-colors duration-150 hover:bg-navy'>
                        {headerCta.label}
                    </Link>
                    <MobileNav
                        items={[...mainNav, ...mobileExtraNav]}
                        cta={topBarCta}
                        phones={site.phones}
                        email={site.email}
                    />
                </div>
            </ChromeContainer>
        </header>
    );
}
