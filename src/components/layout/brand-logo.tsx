import Image from 'next/image';

import { cn } from '@/lib/utils';

const LOGOS = {
    /** Full-colour logo for light backgrounds (header, crest cards). */
    color: { src: '/images/brand/logo-b08042.png', width: 247, height: 149 },
    /** White-wordmark logo for the navy footer - transparent, rendered with no background box. */
    white: { src: '/images/brand/llc-logo-white-e6408b.webp', width: 914, height: 480 }
} as const;

interface BrandLogoProps {
    variant?: keyof typeof LOGOS;
    /** Height utility - width follows the intrinsic aspect ratio. */
    className?: string;
    priority?: boolean;
    sizes?: string;
}

export function BrandLogo({ variant = 'color', className, priority = false, sizes = '200px' }: BrandLogoProps) {
    const logo = LOGOS[variant];
    return (
        <Image
            src={logo.src}
            alt='London Language Club'
            width={logo.width}
            height={logo.height}
            priority={priority}
            sizes={sizes}
            className={cn('w-auto object-contain', className)}
        />
    );
}
