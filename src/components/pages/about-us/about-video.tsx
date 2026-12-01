import type { AboutVideo as AboutVideoData } from '@/content/about-us';
import { cn } from '@/lib/utils';

/** Live-page video: a plain native player (square 1080×1080 ad, no poster, metadata preloaded, no download). */
export function AboutVideo({ video, className }: { video: AboutVideoData; className?: string }) {
    return (
        <video
            src={video.src}
            controls
            preload='metadata'
            playsInline
            controlsList='nodownload'
            aria-label={video.label}
            className={cn('block aspect-square w-full bg-black object-cover', className)}
        />
    );
}
