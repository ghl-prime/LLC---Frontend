/** Self-contained Framer Motion layer reproducing the live (Elementor) site's motion. No page imports. */

/** Root `LazyMotion` + `MotionConfig reducedMotion="user"` provider — mount once in the root layout. */
export { MotionProvider } from './motion-provider';
/** Scroll-into-view entrance (fadeInUp/Left/Right/Down, zoomIn…) with Elementor timings. */
export { Reveal, type RevealProps, type RevealTag } from './reveal';
/** Counts a formatted value (`1,000+`, `98%`) up from 0 when in view. */
export { CountUp } from './count-up';
/** Progress bar that fills to its value when in view. */
export { ProgressFill } from './progress-fill';
/** Seamless, hover-pausable linear ticker. */
export { Marquee } from './marquee';
/** Elementor animation names, speed presets, easing curves and the left/up/right card-row helper. */
export {
    CSS_EASE,
    CSS_EASE_IN_OUT,
    ENTRANCE_DURATION,
    type EntranceAnimation,
    type EntranceSpeed,
    entranceKeyframes,
    rowEntrance
} from './entrance';
