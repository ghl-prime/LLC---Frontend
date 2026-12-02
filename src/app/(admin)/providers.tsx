'use client';

import type { ReactNode } from 'react';

import { Toaster } from 'sonner';

import { ConfirmProvider } from '@/components/dashboard/confirm';
import { AuthProvider } from '@/lib/admin-api/auth';

export function AdminProviders({ children }: Readonly<{ children: ReactNode }>) {
    return (
        <AuthProvider>
            <ConfirmProvider>
                {children}
                <Toaster
                    position='top-right'
                    richColors
                    closeButton
                    toastOptions={{ classNames: { toast: 'font-body', title: 'text-sm' } }}
                />
            </ConfirmProvider>
        </AuthProvider>
    );
}
