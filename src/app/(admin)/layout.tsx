import type { ReactNode } from 'react';

import type { Metadata } from 'next';

import { AdminProviders } from './providers';

export const metadata: Metadata = {
    title: { default: 'Admin Dashboard', template: '%s | LLC Admin' },
    robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } }
};

export default function AdminLayout({ children }: Readonly<{ children: ReactNode }>) {
    return <AdminProviders>{children}</AdminProviders>;
}
