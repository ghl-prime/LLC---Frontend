'use client';

import { useState } from 'react';

import Link from 'next/link';

import { Mail, Menu, Phone } from 'lucide-react';

import { BrandLogo } from '@/components/layout/brand-logo';
import { NavLink } from '@/components/layout/nav-link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import type { SiteConfig } from '@/lib/site-config';
import type { LinkAction, NavItem } from '@/types';

interface MobileNavProps {
    items: ReadonlyArray<NavItem>;
    cta: LinkAction;
    phones: SiteConfig['phones'];
    email: string;
}

/** Below `lg` the header navigation collapses into this Sheet (missing entirely in the export). */
export function MobileNav({ items, cta, phones, email }: MobileNavProps) {
    const [open, setOpen] = useState(false);

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
                <button
                    type='button'
                    className='inline-flex size-10 items-center justify-center rounded-control text-navy transition-colors duration-150 hover:bg-surface-strong xl:hidden'
                    aria-label='Open menu'>
                    <Menu className='size-6' aria-hidden='true' />
                </button>
            </SheetTrigger>
            <SheetContent side='right' className='overflow-y-auto'>
                <div className='border-b border-line px-6 pt-5 pb-4'>
                    <SheetTitle className='sr-only'>Menu</SheetTitle>
                    <SheetDescription className='sr-only'>Site navigation</SheetDescription>
                    <BrandLogo className='h-11' sizes='80px' />
                </div>

                <nav aria-label='Mobile' className='flex flex-col px-3'>
                    {items.map((item) => (
                        <SheetClose asChild key={item.href}>
                            <NavLink
                                href={item.href}
                                className='rounded-control px-3 py-3 type-h5 transition-colors duration-150 hover:bg-surface-soft'
                                activeClassName='text-primary'
                                inactiveClassName='text-ink'>
                                {item.label}
                            </NavLink>
                        </SheetClose>
                    ))}
                </nav>

                <div className='mt-auto flex flex-col gap-3 border-t border-line px-6 py-6'>
                    <SheetClose asChild>
                        <Button asChild size='lg' className='w-full'>
                            <Link href={cta.href}>{cta.label}</Link>
                        </Button>
                    </SheetClose>
                    {phones.map((phone) => (
                        <a
                            key={phone.href}
                            href={phone.href}
                            className='inline-flex items-center gap-2 type-small text-ink-muted hover:text-navy'>
                            <Phone className='size-3.5' aria-hidden='true' />
                            <span className='tabular-nums'>{phone.display}</span>
                        </a>
                    ))}
                    <a
                        href={`mailto:${email}`}
                        className='inline-flex items-center gap-2 type-small text-ink-muted hover:text-navy'>
                        <Mail className='size-3.5' aria-hidden='true' />
                        <span>{email}</span>
                    </a>
                </div>
            </SheetContent>
        </Sheet>
    );
}
