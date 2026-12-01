'use client';

import type { ComponentProps } from 'react';

import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import { CheckIcon } from 'lucide-react';

import { cn } from '@/lib/utils';

function Checkbox({ className, ...props }: ComponentProps<typeof CheckboxPrimitive.Root>) {
    return (
        <CheckboxPrimitive.Root
            data-slot='checkbox'
            className={cn(
                'peer size-4 shrink-0 rounded-sm border border-line bg-surface transition-colors duration-150 outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-coral data-[state=checked]:border-navy data-[state=checked]:bg-navy data-[state=checked]:text-white',
                className
            )}
            {...props}>
            <CheckboxPrimitive.Indicator data-slot='checkbox-indicator' className='flex items-center justify-center'>
                <CheckIcon className='size-3.5' aria-hidden='true' />
            </CheckboxPrimitive.Indicator>
        </CheckboxPrimitive.Root>
    );
}

export { Checkbox };
