import type { ComponentProps } from 'react';

import { cn } from '@/lib/utils';

export const fieldClasses =
    'w-full rounded-control border border-line bg-surface px-4 py-2 type-small text-ink placeholder:text-ink-muted/70 transition-colors duration-150 focus:border-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-navy aria-invalid:border-coral aria-invalid:focus-visible:ring-coral disabled:cursor-not-allowed disabled:opacity-50';

function Input({ className, type, ...props }: ComponentProps<'input'>) {
    return <input type={type} data-slot='input' className={cn(fieldClasses, className)} {...props} />;
}

export { Input };
