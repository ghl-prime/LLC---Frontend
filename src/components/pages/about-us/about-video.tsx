import type { AboutVideo as AboutVideoData } from '@/content/about-us';
import { cn } from '@/lib/utils';

/** Live-page video: a plain native player (square 1080×1080 ad, no poster, metadata preloaded, no download). */
export function AboutVideo({ video, className }: { video: AboutVideoData; className?: string }) {
    return (
        <video
            // `#t=0.1` makes the browser paint the first frame instead of a black box (there is no poster).
            src={`${video.src}#t=0.1`}
            controls
            preload='metadata'
            playsInline
            controlsList='nodownload'
            aria-label={video.label}
            className={cn('block aspect-square w-full bg-black object-cover', className)}
        />
    );
}
