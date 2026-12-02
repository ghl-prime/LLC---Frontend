'use client';

import { useState } from 'react';

import { ArrowDown, ArrowUp, ImageIcon, Plus, Trash2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { fieldClasses } from '@/components/ui/input';
import { assetUrl } from '@/lib/admin-api/client';
import { cn } from '@/lib/utils';

import { MediaPicker } from './media/media-picker';

export type Json = string | number | boolean | null | Json[] | { [key: string]: Json };

const IMAGE_KEY = /(^src$|image|img|avatar|poster|logo|photo|background)/i;

const blankLike = (sample: Json | undefined): Json => {
    if (Array.isArray(sample)) return [];
    if (sample !== null && typeof sample === 'object') {
        return Object.fromEntries(Object.entries(sample).map(([k, v]) => [k, blankLike(v)]));
    }
    if (typeof sample === 'number') return 0;
    if (typeof sample === 'boolean') return false;
    return '';
};

function ImageString({
    value,
    onChange,
    label
}: Readonly<{ value: string; onChange: (v: string) => void; label: string }>) {
    const [open, setOpen] = useState(false);
    return (
        <div className='flex items-center gap-2'>
            {value ? (
                // eslint-disable-next-line @next/next/no-img-element -- preview
                <img
                    src={assetUrl(value)}
                    alt=''
                    className='size-10 shrink-0 rounded-md bg-surface-soft object-cover'
                />
            ) : null}
            <input
                aria-label={label}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className={cn(fieldClasses, 'h-9')}
            />
            <Button
                size='dashIcon'
                variant='outline'
                aria-label={`Choose image for ${label}`}
                onClick={() => setOpen(true)}>
                <ImageIcon className='size-4' />
            </Button>
            <MediaPicker open={open} onClose={() => setOpen(false)} onSelect={(f) => onChange(f.url)} />
        </div>
    );
}

/**
 * Form view of arbitrary JSON (page sections): strings become inputs/text areas, numbers and booleans their own
 * controls, arrays get add/remove/reorder, objects nest. Image-like keys offer the media library.
 */
export function JsonNode({
    name,
    value,
    onChange,
    depth = 0
}: Readonly<{ name: string; value: Json; onChange: (value: Json) => void; depth?: number }>) {
    if (typeof value === 'string') {
        return (
            <div className='flex flex-col gap-1'>
                <label className='text-xs font-medium text-ink-muted'>{name}</label>
                {IMAGE_KEY.test(name) && !value.includes('\n') ? (
                    <ImageString value={value} onChange={onChange} label={name} />
                ) : value.length > 90 || value.includes('\n') ? (
                    <textarea
                        aria-label={name}
                        rows={Math.min(12, Math.max(3, Math.ceil(value.length / 90)))}
                        value={value}
                        onChange={(e) => onChange(e.target.value)}
                        className={cn(fieldClasses, 'resize-y')}
                    />
                ) : (
                    <input
                        aria-label={name}
                        value={value}
                        onChange={(e) => onChange(e.target.value)}
                        className={cn(fieldClasses, 'h-9')}
                    />
                )}
            </div>
        );
    }
    if (typeof value === 'number') {
        return (
            <div className='flex flex-col gap-1'>
                <label className='text-xs font-medium text-ink-muted'>{name}</label>
                <input
                    aria-label={name}
                    type='number'
                    value={value}
                    onChange={(e) => onChange(Number(e.target.value))}
                    className={cn(fieldClasses, 'h-9')}
                />
            </div>
        );
    }
    if (typeof value === 'boolean') {
        return (
            <label className='flex items-center gap-2 text-sm text-ink'>
                <input
                    type='checkbox'
                    checked={value}
                    onChange={(e) => onChange(e.target.checked)}
                    className='size-4 accent-navy'
                />
                {name}
            </label>
        );
    }
    if (value === null) {
        return (
            <div className='flex flex-col gap-1'>
                <label className='text-xs font-medium text-ink-muted'>{name} (empty)</label>
                <input
                    aria-label={name}
                    value=''
                    placeholder='Not set'
                    onChange={(e) => onChange(e.target.value)}
                    className={cn(fieldClasses, 'h-9')}
                />
            </div>
        );
    }
    if (Array.isArray(value)) {
        const move = (i: number, dir: -1 | 1) => {
            const next = [...value];
            const t = i + dir;
            if (t < 0 || t >= next.length) return;
            [next[i], next[t]] = [next[t] as Json, next[i] as Json];
            onChange(next);
        };
        return (
            <fieldset className={cn('rounded-lg border border-dash-line p-3', depth % 2 ? 'bg-surface' : 'bg-dash-bg')}>
                <legend className='px-1 text-xs font-semibold text-navy'>
                    {name} <span className='font-normal text-ink-muted'>({value.length})</span>
                </legend>
                <div className='flex flex-col gap-3'>
                    {value.map((item, i) => (
                        <div key={i} className='flex gap-2'>
                            <div className='min-w-0 flex-1'>
                                <JsonNode
                                    name={`${name} ${i + 1}`}
                                    value={item}
                                    depth={depth + 1}
                                    onChange={(v) => onChange(value.map((x, j) => (j === i ? v : x)))}
                                />
                            </div>
                            <div className='flex shrink-0 flex-col'>
                                <button
                                    type='button'
                                    aria-label='Move up'
                                    onClick={() => move(i, -1)}
                                    className='flex size-7 items-center justify-center rounded text-ink-muted hover:bg-navy-soft'>
                                    <ArrowUp className='size-4' />
                                </button>
                                <button
                                    type='button'
                                    aria-label='Move down'
                                    onClick={() => move(i, 1)}
                                    className='flex size-7 items-center justify-center rounded text-ink-muted hover:bg-navy-soft'>
                                    <ArrowDown className='size-4' />
                                </button>
                                <button
                                    type='button'
                                    aria-label='Remove'
                                    onClick={() => onChange(value.filter((_, j) => j !== i))}
                                    className='flex size-7 items-center justify-center rounded text-ink-muted hover:bg-crimson-soft hover:text-crimson'>
                                    <Trash2 className='size-4' />
                                </button>
                            </div>
                        </div>
                    ))}
                    <Button
                        size='dash'
                        variant='outline'
                        className='self-start'
                        onClick={() => onChange([...value, blankLike(value[value.length - 1])])}>
                        <Plus className='size-4' /> Add item
                    </Button>
                </div>
            </fieldset>
        );
    }
    return (
        <fieldset className={cn('rounded-lg border border-dash-line p-3', depth % 2 ? 'bg-surface' : 'bg-dash-bg')}>
            {depth > 0 ? <legend className='px-1 text-xs font-semibold text-navy'>{name}</legend> : null}
            <div className='grid gap-3'>
                {Object.entries(value).map(([key, child]) => (
                    <JsonNode
                        key={key}
                        name={key}
                        value={child}
                        depth={depth + 1}
                        onChange={(v) => onChange({ ...value, [key]: v })}
                    />
                ))}
            </div>
        </fieldset>
    );
}
