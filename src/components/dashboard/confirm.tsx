'use client';

import { type ReactNode, createContext, useCallback, useContext, useRef, useState } from 'react';

import * as DialogPrimitive from '@radix-ui/react-dialog';

import { Button } from '@/components/ui/button';

interface ConfirmOptions {
    title: string;
    description?: ReactNode;
    confirmLabel?: string;
    /** Destructive actions get the crimson button. */
    danger?: boolean;
}

type ConfirmFn = (options: ConfirmOptions) => Promise<boolean>;

const ConfirmContext = createContext<ConfirmFn | null>(null);

/** `const confirm = useConfirm(); if (await confirm({ title: 'Delete?', danger: true })) ...` */
export function useConfirm(): ConfirmFn {
    const confirm = useContext(ConfirmContext);
    if (!confirm) throw new Error('useConfirm must be used inside <ConfirmProvider>');
    return confirm;
}

export function ConfirmProvider({ children }: Readonly<{ children: ReactNode }>) {
    const [options, setOptions] = useState<ConfirmOptions | null>(null);
    const resolver = useRef<((value: boolean) => void) | null>(null);

    const confirm = useCallback<ConfirmFn>(
        (next) =>
            new Promise<boolean>((resolve) => {
                resolver.current = resolve;
                setOptions(next);
            }),
        []
    );
    const close = (value: boolean) => {
        resolver.current?.(value);
        resolver.current = null;
        setOptions(null);
    };

    return (
        <ConfirmContext.Provider value={confirm}>
            {children}
            <DialogPrimitive.Root open={options !== null} onOpenChange={(open) => !open && close(false)}>
                <DialogPrimitive.Portal>
                    <DialogPrimitive.Overlay className='fixed inset-0 z-[70] bg-navy-dark/60 data-[state=open]:animate-in data-[state=open]:fade-in-0' />
                    <DialogPrimitive.Content className='fixed top-1/2 left-1/2 z-[70] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-xl bg-surface p-6 shadow-float data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95'>
                        <DialogPrimitive.Title className='font-heading text-lg font-semibold text-ink'>
                            {options?.title}
                        </DialogPrimitive.Title>
                        <DialogPrimitive.Description asChild>
                            <div className='mt-2 type-small text-ink-muted'>{options?.description ?? ' '}</div>
                        </DialogPrimitive.Description>
                        <div className='mt-6 flex flex-wrap justify-end gap-2'>
                            <Button size='dash' variant='outline' onClick={() => close(false)}>
                                Cancel
                            </Button>
                            <Button
                                size='dash'
                                variant={options?.danger ? 'danger' : 'navy'}
                                onClick={() => close(true)}>
                                {options?.confirmLabel ?? (options?.danger ? 'Delete' : 'Confirm')}
                            </Button>
                        </div>
                    </DialogPrimitive.Content>
                </DialogPrimitive.Portal>
            </DialogPrimitive.Root>
        </ConfirmContext.Provider>
    );
}
