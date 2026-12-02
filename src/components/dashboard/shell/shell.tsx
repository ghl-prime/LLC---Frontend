'use client';

import { type ReactNode, createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

import * as DialogPrimitive from '@radix-ui/react-dialog';
import { ChevronsUpDown, KeyRound, LogOut, Menu as MenuIcon, User, UserCog, X } from 'lucide-react';

import { BrandLogo } from '@/components/layout/brand-logo';
import { useAuth } from '@/lib/admin-api/auth';
import { api } from '@/lib/admin-api/client';
import type { Stats } from '@/lib/admin-api/types';
import { ROLE_LABEL } from '@/lib/admin-api/types';
import { useQuery } from '@/lib/admin-api/use-query';
import { cn } from '@/lib/utils';

import { CountBadge, Spinner } from '../ui';
import { NAV, type NavEntry, findNav } from './nav';

interface ShellData {
    stats: Stats | null;
    reloadStats: () => void;
    aiBlogWriter: boolean;
}

const ShellDataContext = createContext<ShellData>({ stats: null, reloadStats: () => undefined, aiBlogWriter: false });

/** Overview numbers (also the sidebar badges) and feature flags, shared by every dashboard screen. */
export const useShellData = () => useContext(ShellDataContext);

function SidebarContent({ onNavigate }: Readonly<{ onNavigate?: () => void }>) {
    const pathname = usePathname();
    const { user, can, logout } = useAuth();
    const { stats, aiBlogWriter } = useShellData();
    const [menuOpen, setMenuOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!menuOpen) return;
        const close = (event: MouseEvent) => {
            if (!menuRef.current?.contains(event.target as Node)) setMenuOpen(false);
        };
        const esc = (event: KeyboardEvent) => event.key === 'Escape' && setMenuOpen(false);
        document.addEventListener('mousedown', close);
        document.addEventListener('keydown', esc);
        return () => {
            document.removeEventListener('mousedown', close);
            document.removeEventListener('keydown', esc);
        };
    }, [menuOpen]);

    const badges: Record<NonNullable<NavEntry['badge']>, number> = {
        forms: stats?.inbox?.forms.new ?? 0,
        messages: stats?.inbox?.contacts.new ?? 0,
        career: stats?.inbox?.careerEnquiries.new ?? 0
    };
    const items = NAV.filter((n) => can(n.minRole) && (!n.feature || aiBlogWriter));
    const isActive = (n: NavEntry) =>
        n.exact ? pathname === n.href : pathname === n.href || pathname.startsWith(`${n.href}/`);

    return (
        <div className='flex h-full flex-col'>
            <div className='flex h-16 shrink-0 items-center gap-3 border-b border-dash-line px-5'>
                <Link
                    href='/dashboard'
                    onClick={onNavigate}
                    aria-label='LLC dashboard home'
                    className='flex shrink-0 items-center'>
                    <BrandLogo className='h-10' priority />
                </Link>
                <span className='h-6 w-px bg-dash-line' aria-hidden='true' />
                <span className='rounded-md bg-navy-soft px-2 py-1 text-[11px] leading-none font-semibold tracking-wider text-navy uppercase'>
                    Admin
                </span>
            </div>
            <div className='h-3' aria-hidden='true' />

            <nav aria-label='Dashboard' className='flex-1 scrollbar-thin overflow-y-auto px-3 pb-3'>
                <ul className='flex flex-col gap-1'>
                    {items.map((item) => {
                        const active = isActive(item);
                        const count = item.badge ? badges[item.badge] : 0;
                        return (
                            <li key={item.href}>
                                <Link
                                    href={item.href}
                                    onClick={onNavigate}
                                    aria-current={active ? 'page' : undefined}
                                    className={cn(
                                        'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                                        active ? 'bg-navy text-white shadow-card' : 'text-navy hover:bg-navy-soft'
                                    )}>
                                    <item.icon className='size-[18px] shrink-0' aria-hidden='true' />
                                    <span className='flex-1 truncate'>{item.label}</span>
                                    <CountBadge count={count} className={active ? 'bg-white text-navy' : undefined} />
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            <div ref={menuRef} className='relative border-t border-dash-line p-3'>
                {menuOpen ? (
                    <div
                        role='menu'
                        className='absolute right-3 bottom-[calc(100%-4px)] left-3 z-10 rounded-xl border border-dash-line bg-surface p-1.5 shadow-float'>
                        {[
                            { href: '/dashboard/account', label: 'Profile', icon: User },
                            { href: '/dashboard/account#password', label: 'Change password', icon: KeyRound }
                        ].map((link) => (
                            <Link
                                key={link.label}
                                href={link.href}
                                role='menuitem'
                                onClick={() => {
                                    setMenuOpen(false);
                                    onNavigate?.();
                                }}
                                className='flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-ink hover:bg-navy-soft'>
                                <link.icon className='size-4 text-navy' aria-hidden='true' />
                                {link.label}
                            </Link>
                        ))}
                        <button
                            type='button'
                            role='menuitem'
                            onClick={() => void logout()}
                            className='flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-crimson hover:bg-crimson-soft'>
                            <LogOut className='size-4' aria-hidden='true' />
                            Log out
                        </button>
                    </div>
                ) : null}
                <button
                    type='button'
                    aria-haspopup='menu'
                    aria-expanded={menuOpen}
                    onClick={() => setMenuOpen((open) => !open)}
                    className='flex w-full items-center gap-3 rounded-xl bg-dash-bg px-3 py-2.5 text-left hover:bg-navy-soft'>
                    <span className='flex size-8 shrink-0 items-center justify-center rounded-full bg-navy text-white'>
                        <UserCog className='size-4' aria-hidden='true' />
                    </span>
                    <span className='min-w-0 flex-1'>
                        <span className='block truncate text-sm font-medium text-ink'>{user?.name || 'Admin'}</span>
                        <span className='block truncate text-xs text-ink-muted'>
                            {user?.email} · {user ? ROLE_LABEL[user.role] : ''}
                        </span>
                    </span>
                    <ChevronsUpDown className='size-4 shrink-0 text-ink-muted' aria-hidden='true' />
                </button>
            </div>
        </div>
    );
}

/** Auth guard + sidebar/header chrome for every /dashboard route. */
export function DashboardShell({ children }: Readonly<{ children: ReactNode }>) {
    const { status, can } = useAuth();
    const router = useRouter();
    const pathname = usePathname();
    const [drawer, setDrawer] = useState(false);
    const [aiBlogWriter, setAi] = useState(false);
    const authed = status === 'authenticated';
    const inboxes = can('admin');

    const stats = useQuery<Stats>(authed ? '/admin/stats' : null);
    const reloadStats = stats.refetch;

    useEffect(() => {
        if (status === 'unauthenticated') router.replace(`/login?next=${encodeURIComponent(pathname)}`);
    }, [status, router, pathname]);

    useEffect(() => {
        if (!authed) return;
        api.get<{ enabled: boolean }>('/admin/blog/ai/status')
            .then((r) => setAi(r.data.enabled))
            .catch(() => setAi(false));
    }, [authed]);

    // Keep the sidebar badges fresh without a reload.
    useEffect(() => {
        if (!authed || !inboxes) return;
        const id = setInterval(reloadStats, 60_000);
        return () => clearInterval(id);
    }, [authed, inboxes, reloadStats]);

    useEffect(() => setDrawer(false), [pathname]);

    const value = useMemo<ShellData>(
        () => ({ stats: stats.data, reloadStats, aiBlogWriter }),
        [stats.data, reloadStats, aiBlogWriter]
    );

    if (status !== 'authenticated') {
        return (
            <div className='flex min-h-screen items-center justify-center bg-dash-bg'>
                <Spinner className='size-8' />
            </div>
        );
    }

    const current = findNav(pathname);
    const navEntry = NAV.find((n) => (n.exact ? pathname === n.href : pathname.startsWith(n.href)) && n.minRole);
    const forbidden = navEntry ? !can(navEntry.minRole) : false;

    return (
        <ShellDataContext.Provider value={value}>
            <div className='min-h-screen bg-dash-bg lg:pl-64'>
                <aside className='fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-dash-line bg-surface lg:block'>
                    <SidebarContent />
                </aside>

                <DialogPrimitive.Root open={drawer} onOpenChange={setDrawer}>
                    <DialogPrimitive.Portal>
                        <DialogPrimitive.Overlay className='fixed inset-0 z-40 bg-navy-dark/50 data-[state=open]:animate-in data-[state=open]:fade-in-0 lg:hidden' />
                        <DialogPrimitive.Content className='fixed inset-y-0 left-0 z-50 w-72 max-w-[85vw] bg-surface shadow-float data-[state=closed]:animate-out data-[state=closed]:slide-out-to-left data-[state=open]:animate-in data-[state=open]:slide-in-from-left lg:hidden'>
                            <DialogPrimitive.Title className='sr-only'>Dashboard menu</DialogPrimitive.Title>
                            <DialogPrimitive.Description className='sr-only'>
                                Navigate the admin dashboard
                            </DialogPrimitive.Description>
                            <SidebarContent onNavigate={() => setDrawer(false)} />
                            <DialogPrimitive.Close
                                aria-label='Close menu'
                                className='absolute top-4 right-3 flex size-9 items-center justify-center rounded-full text-navy hover:bg-navy-soft'>
                                <X className='size-5' aria-hidden='true' />
                            </DialogPrimitive.Close>
                        </DialogPrimitive.Content>
                    </DialogPrimitive.Portal>
                </DialogPrimitive.Root>

                <header className='sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-dash-line bg-surface px-4 shadow-xs sm:px-6'>
                    <button
                        type='button'
                        onClick={() => setDrawer(true)}
                        aria-label='Open menu'
                        className='flex size-10 items-center justify-center rounded-lg text-navy hover:bg-navy-soft lg:hidden'>
                        <MenuIcon className='size-6' aria-hidden='true' />
                    </button>
                    <div className='min-w-0'>
                        <p className='truncate font-heading text-lg leading-5 font-semibold text-ink'>
                            {current.label}
                        </p>
                        <p className='truncate text-xs text-ink-muted'>{current.subtitle}</p>
                    </div>
                </header>

                <main id='dashboard-main' className='mx-auto w-full max-w-[1400px] px-4 py-6 sm:px-6'>
                    {forbidden ? (
                        <div role='alert' className='rounded-xl border border-dash-line bg-surface p-10 text-center'>
                            <p className='font-heading text-lg font-semibold text-ink'>
                                You do not have access to this screen
                            </p>
                            <p className='mt-1 type-small text-ink-muted'>
                                Ask a super admin to change your role if you need it.
                            </p>
                        </div>
                    ) : (
                        children
                    )}
                </main>
            </div>
        </ShellDataContext.Provider>
    );
}
