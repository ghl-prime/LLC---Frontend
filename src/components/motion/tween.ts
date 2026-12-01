/** Ease-out cubic — fast start, soft landing (used by counters and progress bars so they stay in sync). */
export const easeOutCubic = (progress: number) => 1 - Math.pow(1 - progress, 3);

/**
 * Minimal rAF tween from 0 → 1 over `duration` ms, calling `onUpdate` with the eased progress.
 * Returns a cancel function. Framework-free so counters don't pull in the full `animate()` bundle.
 */
export function tween(duration: number, onUpdate: (eased: number) => void, delay = 0): () => void {
    let frame = 0;
    let start: number | null = null;
    const tick = (now: number) => {
        start ??= now + delay;
        const progress = Math.min(Math.max((now - start) / duration, 0), 1);
        onUpdate(easeOutCubic(progress));
        if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
}
