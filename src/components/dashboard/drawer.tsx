'use client';

import type { ReactNode } from 'react';

import * as DialogPrimitive from '@radix-ui/react-dialog';
import { X } from 'lucide-react';

import { cn } from '@/lib/utils';

/** Right-hand detail drawer (full width on phones). */
export function Drawer({
    open,
    onClose,
    title,
    description,
    children,
    footer,
    wide
}: Readonly<{
    open: boolean;
    onClose: () => void;
    title: ReactNode;
    description?: ReactNode;
    children: ReactNode;
    footer?: ReactNode;
    wide?: boolean;
}>) {
    return (
        <DialogPrimitive.Root open={open} onOpenChange={(next) => !next && onClose()}>
            <DialogPrimitive.Portal>
                <DialogPrimitive.Overlay className='fixed inset-0 z-[60] bg-navy-dark/50 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0' />
                <DialogPrimitive.Content
                    className={cn(
                        'fixed inset-y-0 right-0 z-[60] flex w-full flex-col bg-surface shadow-float duration-200 data-[state=closed]:animate-out data-[state=closed]:slide-out-to-right data-[state=open]:animate-in data-[state=open]:slide-in-from-right',
                        wide ? 'max-w-2xl' : 'max-w-lg'
                    )}>
                    <div className='flex items-start justify-between gap-3 border-b border-dash-line px-5 py-4'>
                        <div className='min-w-0'>
                            <DialogPrimitive.Title className='truncate font-heading text-lg font-semibold text-ink'>
                                {title}
                            </DialogPrimitive.Title>
                            <DialogPrimitive.Description asChild>
                                <div className='type-small text-ink-muted'>{description ?? ' '}</div>
                            </DialogPrimitive.Description>
                        </div>
                        <DialogPrimitive.Close
                            aria-label='Close'
                            className='flex size-9 shrink-0 items-center justify-center rounded-full text-ink-muted hover:bg-surface-soft'>
                            <X className='size-5' aria-hidden='true' />
                        </DialogPrimitive.Close>
                    </div>
                    <div className='flex-1 overflow-y-auto px-5 py-4'>{children}</div>
                    {footer ? (
                        <div className='flex flex-wrap justify-end gap-2 border-t border-dash-line px-5 py-3'>
                            {footer}
                        </div>
                    ) : null}
                </DialogPrimitive.Content>
            </DialogPrimitive.Portal>
        </DialogPrimitive.Root>
    );
}

/** Centered modal for small forms. */
export function Modal({
    open,
    onClose,
    title,
    description,
    children,
    footer,
    size = 'md'
}: Readonly<{
    open: boolean;
    onClose: () => void;
    title: ReactNode;
    description?: ReactNode;
    children: ReactNode;
    footer?: ReactNode;
    size?: 'md' | 'lg' | 'xl';
}>) {
    return (
        <DialogPrimitive.Root open={open} onOpenChange={(next) => !next && onClose()}>
            <DialogPrimitive.Portal>
                <DialogPrimitive.Overlay className='fixed inset-0 z-[60] bg-navy-dark/50 data-[state=open]:animate-in data-[state=open]:fade-in-0' />
                <DialogPrimitive.Content
                    className={cn(
                        'fixed top-1/2 left-1/2 z-[60] flex max-h-[90vh] w-[calc(100%-1.5rem)] -translate-x-1/2 -translate-y-1/2 flex-col rounded-xl bg-surface shadow-float data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95',
                        size === 'md' && 'max-w-lg',
                        size === 'lg' && 'max-w-2xl',
                        size === 'xl' && 'max-w-5xl'
                    )}>
                    <div className='flex items-start justify-between gap-3 border-b border-dash-line px-5 py-4'>
                        <div className='min-w-0'>
                            <DialogPrimitive.Title className='font-heading text-lg font-semibold text-ink'>
                                {title}
                            </DialogPrimitive.Title>
                            <DialogPrimitive.Description asChild>
                                <div className='type-small text-ink-muted'>{description ?? ' '}</div>
                            </DialogPrimitive.Description>
                        </div>
                        <DialogPrimitive.Close
                            aria-label='Close'
                            className='flex size-9 shrink-0 items-center justify-center rounded-full text-ink-muted hover:bg-surface-soft'>
                            <X className='size-5' aria-hidden='true' />
                        </DialogPrimitive.Close>
                    </div>
                    <div className='flex-1 overflow-y-auto px-5 py-4'>{children}</div>
                    {footer ? (
                        <div className='flex flex-wrap justify-end gap-2 border-t border-dash-line px-5 py-3'>
                            {footer}
                        </div>
                    ) : null}
                </DialogPrimitive.Content>
            </DialogPrimitive.Portal>
        </DialogPrimitive.Root>
    );
}
