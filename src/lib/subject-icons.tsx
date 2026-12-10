import { type ComponentProps, createElement } from 'react';

import {
    Brain,
    Briefcase,
    ConciergeBell,
    Cpu,
    GraduationCap,
    HardHat,
    HeartPulse,
    type LucideIcon,
    Music,
    Palette,
    Scale
} from 'lucide-react';

/** One icon per course subject (falls back to a mortarboard). */
const SUBJECT_ICONS: Record<string, LucideIcon> = {
    'Business & Management': Briefcase,
    'Computing & Technology': Cpu,
    'Health & Social Care': HeartPulse,
    'Hospitality & Tourism': ConciergeBell,
    'Fashion & Creative Arts': Palette,
    Psychology: Brain,
    'Music and Performing Arts': Music,
    Law: Scale,
    'Construction & Built Environment': HardHat,
    'Foundation & Pathways': GraduationCap
};

/** The subject's icon as an element (`<SubjectIcon subject='Law' className='size-4' />`). */
export function SubjectIcon({ subject, ...props }: { subject: string } & ComponentProps<LucideIcon>) {
    return createElement(SUBJECT_ICONS[subject] ?? GraduationCap, { 'aria-hidden': true, ...props });
}

/** Photos for subjects whose courses have none yet. */
export const SUBJECT_FALLBACK_IMAGES: Record<string, { src: string; alt: string }> = {
    'Music and Performing Arts': { src: '/images/home/subjects/music.webp', alt: 'Microphone on a lit stage' }
};
