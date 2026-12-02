import Link from 'next/link';

import { ChevronRight } from 'lucide-react';

import { Container } from '@/components/layout/container';

export interface BreadcrumbItem {
    label: string;
    href?: string;
}

/** Visible breadcrumb trail (Home first); the last item is the current page. Pairs with the BreadcrumbList JSON-LD. */
export function Breadcrumbs({ items }: { items: ReadonlyArray<BreadcrumbItem> }) {
    const trail: ReadonlyArray<BreadcrumbItem> = [{ label: 'Home', href: '/' }, ...items];
    return (
        <nav aria-label='Breadcrumb' className='bg-surface-alt'>
            <Container>
                <ol className='flex flex-wrap items-center gap-x-1.5 gap-y-1 py-3 type-small text-ink-muted'>
                    {trail.map((item, index) => {
                        const last = index === trail.length - 1;
                        return (
                            <li key={`${item.label}-${index}`} className='flex min-w-0 items-center gap-1.5'>
                                {item.href && !last ? (
                                    <Link href={item.href} className='transition-colors duration-150 hover:text-coral'>
                                        {item.label}
                                    </Link>
                                ) : (
                                    <span aria-current={last ? 'page' : undefined} className='truncate text-ink'>
                                        {item.label}
                                    </span>
                                )}
                                {last ? null : <ChevronRight className='size-3.5 shrink-0' aria-hidden='true' />}
                            </li>
                        );
                    })}
                </ol>
            </Container>
        </nav>
    );
}
