'use client';

import { usePathname } from 'next/navigation';

import { Container, type ContainerProps } from '@/components/layout/container';

/**
 * Container for the shared chrome (TopBar, Header, Footer). The export renders the chrome at 1200px on Home and
 * 1040px on every other page so it lines up with each page's content column — this keeps that behaviour.
 */
export function ChromeContainer(props: Omit<ContainerProps, 'size'>) {
    const pathname = usePathname();
    return <Container size={pathname === '/' ? 'wide' : 'site'} {...props} />;
}
