import Link from 'next/link';

import { UserPlus } from 'lucide-react';

import { BrandLogo } from '@/components/layout/brand-logo';
import { ChromeContainer } from '@/components/layout/chrome-container';
import { HeaderShell } from '@/components/layout/header-shell';
import { MobileNav } from '@/components/layout/mobile-nav';
import { NavLink } from '@/components/layout/nav-link';
import { getNavigation, getSiteConfig } from '@/lib/api';

const navItemClasses = 'type-nav whitespace-nowrap transition-colors duration-150';

/** White sticky header (92px, 68px once scrolled) with soft shadow — logo, Poppins 16/600 menu, rounded "Join With Us" CTA. */
export async function Header() {
    const [site, { mainNav, mobileExtraNav, headerCta, topBarCta }] = await Promise.all([
        getSiteConfig(),
        getNavigation()
    ]);
    return (
        <HeaderShell>
            <ChromeContainer className='flex h-[72px] items-center justify-between gap-6 transition-[height] duration-200 group-data-[scrolled=true]:h-[60px] lg:h-[92px] lg:group-data-[scrolled=true]:h-[68px]'>
                <Link href='/' className='flex shrink-0 items-center' aria-label='London Language Club — Home'>
                    <BrandLogo
                        className={
                            'h-[52px] transition-[height] duration-200 group-data-[scrolled=true]:h-[42px] lg:h-[62px] lg:group-data-[scrolled=true]:h-[48px]'
                        }
                        priority
                        sizes='110px'
                    />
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
                        className='btn-premium inline-flex h-[42px] items-center gap-2 rounded-[5px] bg-coral px-4 type-pill text-white'>
                        <UserPlus className='size-4' aria-hidden='true' />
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
        </HeaderShell>
    );
}
