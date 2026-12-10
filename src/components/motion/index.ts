/** Self-contained Framer Motion layer (subtle, premium entrances + counters). No page imports. */

/** Root `LazyMotion` + `MotionConfig reducedMotion="user"` provider - mount once in the root layout. */
export { MotionProvider } from './motion-provider';
/** Scroll-into-view entrance (fadeInUp/Left/Right/Down, fadeIn, zoomIn, imageReveal), once, short travel. */
export { Reveal, type RevealProps, type RevealTag } from './reveal';
/** Counts a formatted value (`1,000+`, `98%`) up from 0 when in view; SSR keeps the final value. */
export { CountUp, formatValue, parseValue } from './count-up';
/** Progress bar that fills from 0 when in view, its `NN%` label counting in sync. */
export { ProgressFill } from './progress-fill';
/** Seamless, hover-pausable linear ticker. */
export { Marquee } from './marquee';
/** Presets, easing, viewport trigger and the `stagger(index, columns)` delay helper. */
export {
    EASE_OUT,
    ENTRANCE_DISTANCE,
    ENTRANCE_DURATION,
    ENTRANCE_VIEWPORT,
    STAGGER_STEP,
    type EntranceAnimation,
    type EntranceSpeed,
    entranceKeyframes,
    stagger
} from './entrance';
/** Ease-out cubic rAF tween shared by the counters. */
export { easeOutCubic, tween } from './tween';
/** Lenis smooth scrolling on GSAP's ticker - mount once in the site chrome. */
export { SmoothScroll } from './smooth-scroll';
/** Site-wide GSAP scroll reveals (titles, text, buttons, cards, images) + magnetic buttons - mount once. */
export { ScrollAnimations } from './scroll-animations';
