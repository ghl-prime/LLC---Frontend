'use client';

import {
    type ComponentProps,
    type KeyboardEvent,
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState
} from 'react';

import useEmblaCarousel, { type UseEmblaCarouselType } from 'embla-carousel-react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import { cn } from '@/lib/utils';

type CarouselApi = UseEmblaCarouselType[1];
type CarouselOptions = Parameters<typeof useEmblaCarousel>[0];
type CarouselPlugin = Parameters<typeof useEmblaCarousel>[1];

interface CarouselProps {
    opts?: CarouselOptions;
    plugins?: CarouselPlugin;
    orientation?: 'horizontal' | 'vertical';
    setApi?: (api: CarouselApi) => void;
}

interface CarouselContextValue extends CarouselProps {
    carouselRef: ReturnType<typeof useEmblaCarousel>[0];
    api: CarouselApi;
    scrollPrev: () => void;
    scrollNext: () => void;
    scrollTo: (index: number) => void;
    canScrollPrev: boolean;
    canScrollNext: boolean;
    selectedIndex: number;
    snapCount: number;
}

const CarouselContext = createContext<CarouselContextValue | null>(null);

function useCarousel(): CarouselContextValue {
    const context = useContext(CarouselContext);
    if (!context) {
        throw new Error('useCarousel must be used within a <Carousel />');
    }
    return context;
}

function Carousel({
    orientation = 'horizontal',
    opts,
    setApi,
    plugins,
    className,
    children,
    ...props
}: ComponentProps<'div'> & CarouselProps) {
    const [carouselRef, api] = useEmblaCarousel({ ...opts, axis: orientation === 'horizontal' ? 'x' : 'y' }, plugins);
    const [canScrollPrev, setCanScrollPrev] = useState(false);
    const [canScrollNext, setCanScrollNext] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [snapCount, setSnapCount] = useState(0);

    const onSelect = useCallback((emblaApi: CarouselApi) => {
        if (!emblaApi) return;
        setCanScrollPrev(emblaApi.canScrollPrev());
        setCanScrollNext(emblaApi.canScrollNext());
        setSelectedIndex(emblaApi.selectedScrollSnap());
        setSnapCount(emblaApi.scrollSnapList().length);
    }, []);

    const scrollPrev = useCallback(() => api?.scrollPrev(), [api]);
    const scrollNext = useCallback(() => api?.scrollNext(), [api]);
    const scrollTo = useCallback((index: number) => api?.scrollTo(index), [api]);

    const handleKeyDown = useCallback(
        (event: KeyboardEvent<HTMLDivElement>) => {
            if (event.key === 'ArrowLeft') {
                event.preventDefault();
                scrollPrev();
            } else if (event.key === 'ArrowRight') {
                event.preventDefault();
                scrollNext();
            }
        },
        [scrollPrev, scrollNext]
    );

    useEffect(() => {
        if (api && setApi) setApi(api);
    }, [api, setApi]);

    useEffect(() => {
        if (!api) return;
        // Embla is an external system; sync its initial state into React once it is ready.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        onSelect(api);
        api.on('reInit', onSelect);
        api.on('select', onSelect);
        return () => {
            api.off('reInit', onSelect);
            api.off('select', onSelect);
        };
    }, [api, onSelect]);

    const value = useMemo<CarouselContextValue>(
        () => ({
            carouselRef,
            api,
            opts,
            orientation,
            scrollPrev,
            scrollNext,
            scrollTo,
            canScrollPrev,
            canScrollNext,
            selectedIndex,
            snapCount
        }),
        [
            carouselRef,
            api,
            opts,
            orientation,
            scrollPrev,
            scrollNext,
            scrollTo,
            canScrollPrev,
            canScrollNext,
            selectedIndex,
            snapCount
        ]
    );

    return (
        <CarouselContext.Provider value={value}>
            <div
                onKeyDownCapture={handleKeyDown}
                className={cn('relative', className)}
                role='region'
                aria-roledescription='carousel'
                data-slot='carousel'
                {...props}>
                {children}
            </div>
        </CarouselContext.Provider>
    );
}

function CarouselContent({
    className,
    viewportClassName,
    ...props
}: ComponentProps<'div'> & { viewportClassName?: string }) {
    const { carouselRef, orientation } = useCarousel();
    return (
        <div ref={carouselRef} className={cn('overflow-hidden', viewportClassName)} data-slot='carousel-content'>
            <div
                className={cn('flex', orientation === 'horizontal' ? '-ml-4' : '-mt-4 flex-col', className)}
                {...props}
            />
        </div>
    );
}

function CarouselItem({ className, ...props }: ComponentProps<'div'>) {
    const { orientation } = useCarousel();
    return (
        <div
            role='group'
            aria-roledescription='slide'
            data-slot='carousel-item'
            className={cn(
                'min-w-0 shrink-0 grow-0 basis-full',
                orientation === 'horizontal' ? 'pl-4' : 'pt-4',
                className
            )}
            {...props}
        />
    );
}

const arrowClasses =
    'inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-navy transition-colors duration-150 hover:bg-surface-strong disabled:cursor-default disabled:opacity-40 disabled:hover:bg-surface';

function CarouselPrevious({
    className,
    label = 'Previous slide',
    ...props
}: ComponentProps<'button'> & { label?: string }) {
    const { scrollPrev, canScrollPrev } = useCarousel();
    return (
        <button
            type='button'
            data-slot='carousel-previous'
            className={cn(arrowClasses, className)}
            disabled={!canScrollPrev}
            onClick={scrollPrev}
            {...props}>
            <ChevronLeft className='size-5' aria-hidden='true' />
            <span className='sr-only'>{label}</span>
        </button>
    );
}

function CarouselNext({ className, label = 'Next slide', ...props }: ComponentProps<'button'> & { label?: string }) {
    const { scrollNext, canScrollNext } = useCarousel();
    return (
        <button
            type='button'
            data-slot='carousel-next'
            className={cn(arrowClasses, className)}
            disabled={!canScrollNext}
            onClick={scrollNext}
            {...props}>
            <ChevronRight className='size-5' aria-hidden='true' />
            <span className='sr-only'>{label}</span>
        </button>
    );
}

/** Pagination dots (not part of stock shadcn) - one per scroll snap, hidden when nothing can scroll. */
function CarouselDots({ className, ...props }: ComponentProps<'div'>) {
    const { snapCount, selectedIndex, scrollTo } = useCarousel();
    if (snapCount <= 1) return null;
    return (
        <div data-slot='carousel-dots' className={cn('flex items-center justify-center gap-1', className)} {...props}>
            {Array.from({ length: snapCount }, (_, index) => {
                const active = index === selectedIndex;
                return (
                    <button
                        key={index}
                        type='button'
                        aria-label={`Go to slide ${index + 1}`}
                        aria-current={active ? 'true' : undefined}
                        onClick={() => scrollTo(index)}
                        className='inline-flex size-4 items-center justify-center'>
                        <span
                            className={cn(
                                'rounded-full transition-all duration-200',
                                active ? 'size-2.5 bg-navy' : 'size-2 bg-line hover:bg-ink-muted/40'
                            )}
                        />
                    </button>
                );
            })}
        </div>
    );
}

export { Carousel, CarouselContent, CarouselDots, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi };
export { useCarousel as useCarouselControls };
