'use client';

import { useEffect, useId, useRef, useState } from 'react';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { ChevronDown, Images, Info, MessageCircle, Star } from 'lucide-react';

import { isActivePath } from '@/components/layout/nav-link';
import { cn } from '@/lib/utils';

interface NavDropdownProps {
    label: string;
    href: string;
    items: ReadonlyArray<{ label: string; href: string; description: string }>;
    className: string;
}

const ICONS: Record<string, typeof Images> = {
    '/about-us': Info,
    '/reviews': Star, '/gallery': Images, '/contact': MessageCircle };
const CLOSE_DELAY = 140;

/**
 * Small dropdown under a top-level link (e.g. About → Gallery, Contact Us). The label stays a link; hover opens it
 * for mouse users, the chevron button opens it for keyboard and touch. Escape, an outside click or navigating closes it.
 */
export function NavDropdown({ label, href, items, className }: NavDropdownProps) {
    const pathname = usePathname();
    const menuId = useId();
    const wrapRef = useRef<HTMLDivElement | null>(null);
    const buttonRef = useRef<HTMLButtonElement | null>(null);
    const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const [open, setOpen] = useState(false);

    const [seenPath, setSeenPath] = useState(pathname);
    if (seenPath !== pathname) {
        setSeenPath(pathname);
        setOpen(false);
    }

    const show = () => {
        if (timer.current) clearTimeout(timer.current);
        setOpen(true);
    };
    const hide = () => {
        if (timer.current) clearTimeout(timer.current);
        timer.current = setTimeout(() => setOpen(false), CLOSE_DELAY);
    };

    useEffect(() => {
        if (!open) return;
        const onKey = (event: KeyboardEvent) => {
            if (event.key !== 'Escape') return;
            setOpen(false);
            buttonRef.current?.focus();
        };
        const onPointer = (event: PointerEvent) => {
            if (!wrapRef.current?.contains(event.target as Node)) setOpen(false);
        };
        document.addEventListener('keydown', onKey);
        document.addEventListener('pointerdown', onPointer);
        return () => {
            document.removeEventListener('keydown', onKey);
            document.removeEventListener('pointerdown', onPointer);
        };
    }, [open]);

    useEffect(
        () => () => {
            if (timer.current) clearTimeout(timer.current);
        },
        []
    );

    const active = isActivePath(pathname, href) || items.some((item) => isActivePath(pathname, item.href));

    return (
        <div
            ref={wrapRef}
            className='relative flex items-center self-stretch'
            onPointerEnter={(event) => event.pointerType === 'mouse' && show()}
            onPointerLeave={(event) => event.pointerType === 'mouse' && hide()}>
            <Link
                href={href}
                aria-current={isActivePath(pathname, href) ? 'page' : undefined}
                className={cn(className, active || open ? 'text-primary' : 'text-text hover:text-primary')}>
                {label}
            </Link>
            <button
                ref={buttonRef}
                type='button'
                aria-expanded={open}
                aria-controls={menuId}
                aria-label={`${open ? 'Close' : 'Open'} ${label} menu`}
                onClick={() => setOpen((value) => !value)}
                className='ml-0.5 flex size-6 items-center justify-center rounded-[4px] text-ink-muted transition-colors duration-150 hover:text-primary focus-visible:ring-2 focus-visible:ring-coral focus-visible:outline-none'>
                <ChevronDown
                    className={cn('size-4 transition-transform duration-200', open && 'rotate-180 text-primary')}
                    aria-hidden='true'
                />
            </button>

            <div
                id={menuId}
                aria-hidden={!open}
                inert={!open}
                className={cn(
                    'absolute top-full left-1/2 z-50 w-64 -translate-x-1/2 transition-[opacity,translate,visibility] duration-200 ease-[cubic-bezier(0.2,0,0,1)] motion-reduce:transition-none',
                    open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-1.5 opacity-0'
                )}>
                <ul className='rounded-[5px] border border-line bg-surface p-1.5 shadow-[0_20px_44px_-20px_rgba(32,50,106,0.4)]'>
                    {items.map((item) => {
                        const Glyph = ICONS[item.href] ?? Images;
                        const current = isActivePath(pathname, item.href);
                        return (
                            <li key={item.href}>
                                <Link
                                    href={item.href}
                                    onClick={() => setOpen(false)}
                                    aria-current={current ? 'page' : undefined}
                                    className={cn(
                                        'group flex items-center gap-3 rounded-[5px] px-3 py-2.5 transition-colors duration-150 hover:bg-surface-soft focus-visible:ring-2 focus-visible:ring-coral focus-visible:outline-none',
                                        current && 'bg-surface-soft'
                                    )}>
                                    <span className='flex size-9 shrink-0 items-center justify-center rounded-[5px] bg-navy-soft text-navy transition-colors duration-150 group-hover:bg-navy group-hover:text-white'>
                                        <Glyph className='size-4' aria-hidden='true' />
                                    </span>
                                    <span className='min-w-0'>
                                        <span className='block text-sm font-semibold text-navy'>{item.label}</span>
                                        <span className='block text-xs text-ink-muted'>{item.description}</span>
                                    </span>
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </div>
    );
}
