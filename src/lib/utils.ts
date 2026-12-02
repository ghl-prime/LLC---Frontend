import { type ClassValue, clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

/**
 * tailwind-merge needs to know about the custom `type-*` typography utilities so that,
 * e.g., `cn('type-body', 'type-small')` keeps only the last one instead of both.
 */
const twMerge = extendTailwindMerge<'typography'>({
    extend: {
        classGroups: {
            typography: [
                {
                    type: [
                        'display',
                        'h1',
                        'h2',
                        'h3',
                        'h4',
                        'h5',
                        'lead',
                        'body',
                        'small',
                        'button',
                        'nav',
                        'label',
                        'mono',
                        'h2-sm',
                        'h2-alt',
                        'h4-alt',
                        'eyebrow',
                        'lead-lg',
                        'pill',
                        'footer-heading',
                        'body-alt',
                        'lead-md',
                        'review',
                        'hero',
                        'hero-sm',
                        'subtitle'
                    ]
                }
            ]
        }
    }
});

export function cn(...inputs: ClassValue[]): string {
    return twMerge(clsx(inputs));
}
