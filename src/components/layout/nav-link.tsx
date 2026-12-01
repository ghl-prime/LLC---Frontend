'use client';

import type { ComponentProps } from 'react';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { cn } from '@/lib/utils';

export function isActivePath(pathname: string, href: string): boolean {
    if (href === '/') return pathname === '/';
    if (href === '/courses' && pathname.startsWith('/course/')) return true;
    return pathname === href || pathname.startsWith(`${href}/`);
}

interface NavLinkProps extends Omit<ComponentProps<typeof Link>, 'className'> {
    href: string;
    className?: string;
    activeClassName: string;
    inactiveClassName: string;
}

/** `next/link` that styles itself (and sets `aria-current`) from the current URL. */
export function NavLink({ href, className, activeClassName, inactiveClassName, ...props }: NavLinkProps) {
    const pathname = usePathname();
    const active = isActivePath(pathname, href);
    return (
        <Link
            href={href}
            aria-current={active ? 'page' : undefined}
            className={cn(className, active ? activeClassName : inactiveClassName)}
            {...props}
        />
    );
}
