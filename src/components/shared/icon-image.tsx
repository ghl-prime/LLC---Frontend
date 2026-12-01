import Image from 'next/image';

import { cn } from '@/lib/utils';

/** Renders one of the live site's SVG icon assets (SVGs are served as-is, not through the image optimiser). */
export function IconImage({ src, size, className }: { src: string; size: number; className?: string }) {
    return (
        <Image
            src={src}
            alt=''
            aria-hidden='true'
            width={size}
            height={size}
            unoptimized
            className={cn('shrink-0 object-contain', className)}
        />
    );
}
