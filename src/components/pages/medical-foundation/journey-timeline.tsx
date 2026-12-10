'use client';

import { useRef } from 'react';

import { m, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { ClipboardList, FileCheck2, type LucideIcon, MailCheck, MessagesSquare, PlaneTakeoff } from 'lucide-react';

import { EASE_OUT } from '@/components/motion';
import { cn } from '@/lib/utils';

const STEP_ICONS: ReadonlyArray<LucideIcon> = [ClipboardList, MessagesSquare, FileCheck2, MailCheck, PlaneTakeoff];

/**
 * Vertical application timeline: a centre spine (left rail on mobile) that fills coral as the reader scrolls, with
 * numbered nodes and step cards alternating either side. Each card slides in from its own side.
 */
export function JourneyTimeline({ steps }: { steps: ReadonlyArray<{ title: string; description: string }> }) {
    const ref = useRef<HTMLOListElement>(null);
    const reduce = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] });
    const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

    return (
        <ol ref={ref} data-motion='off' className='relative mx-auto mt-16 flex max-w-[1040px] flex-col gap-8 md:gap-6'>
            <span aria-hidden='true' className='absolute top-2 bottom-2 left-6 w-0.5 bg-line md:left-1/2 md:-ml-px' />
            <m.span
                aria-hidden='true'
                style={{ scaleY: reduce ? 1 : fill }}
                className='absolute top-2 bottom-2 left-6 w-0.5 origin-top bg-coral md:left-1/2 md:-ml-px'
            />
            {steps.map((step, index) => {
                const Icon = STEP_ICONS[index % STEP_ICONS.length];
                const right = index % 2 === 1;
                return (
                    <li key={step.title} className='relative grid pl-[4.5rem] md:grid-cols-2 md:pl-0'>
                        <span className='absolute top-6 left-6 z-10 flex size-12 -translate-x-1/2 items-center justify-center rounded-full border-4 border-white bg-navy font-poppins text-[15px] font-semibold text-white tabular-nums shadow-[0_0_0_1px_var(--color-line)] md:left-1/2'>
                            {index + 1}
                        </span>
                        <m.div
                            initial={reduce ? false : { opacity: 0, x: right ? 40 : -40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.5 }}
                            transition={{ duration: 0.6, ease: EASE_OUT }}
                            className={cn(
                                'group rounded-[16px] border border-line bg-white p-6 transition-[border-color,box-shadow] duration-300 hover:border-navy/30 hover:shadow-[0_24px_50px_-30px_rgb(32_50_106/0.45)] sm:p-7',
                                right ? 'md:col-start-2 md:ml-14' : 'md:mr-14'
                            )}>
                            <div className='flex items-center justify-between gap-4'>
                                <span className='font-poppins text-xs font-semibold tracking-[0.1em] text-coral uppercase'>
                                    Step {String(index + 1).padStart(2, '0')}
                                </span>
                                <span className='flex size-11 items-center justify-center rounded-[12px] bg-navy-soft text-navy transition-colors duration-300 group-hover:bg-navy group-hover:text-white'>
                                    <Icon className='size-5' aria-hidden='true' />
                                </span>
                            </div>
                            <h3 className='mt-3 font-poppins text-xl font-semibold text-navy'>{step.title}</h3>
                            <p className='mt-2 text-[15px] leading-relaxed text-ink-muted'>{step.description}</p>
                        </m.div>
                    </li>
                );
            })}
        </ol>
    );
}
