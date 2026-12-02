import type { ReactNode } from 'react';

import { BrandLogo } from '@/components/layout/brand-logo';

/** Centered card used by login / forgot / reset password. */
export function AuthCard({
    title,
    description,
    children,
    footer
}: Readonly<{ title: string; description?: string; children: ReactNode; footer?: ReactNode }>) {
    return (
        <div className='flex min-h-screen items-center justify-center bg-dash-bg px-4 py-10'>
            <div className='w-full max-w-md'>
                <div className='mb-6 flex flex-col items-center gap-1 text-center'>
                    <BrandLogo className='h-16' priority />
                    <p className='text-xs font-medium text-navy'>Admin Dashboard</p>
                </div>
                <div className='rounded-2xl border border-dash-line bg-surface p-6 shadow-raised sm:p-8'>
                    <h1 className='font-heading text-2xl font-semibold text-ink'>{title}</h1>
                    {description ? (
                        <p className='mt-1 mb-5 type-small text-ink-muted'>{description}</p>
                    ) : (
                        <div className='mb-5' />
                    )}
                    {children}
                </div>
                {footer ? <div className='mt-4 text-center type-small text-ink-muted'>{footer}</div> : null}
            </div>
        </div>
    );
}
