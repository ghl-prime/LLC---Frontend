'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

import {
    Bold,
    Code,
    ImagePlus,
    Italic,
    Link2,
    List,
    ListOrdered,
    Minus,
    Quote,
    Redo2,
    Underline,
    Undo2,
    Unlink
} from 'lucide-react';

import { assetUrl } from '@/lib/admin-api/client';
import { cn } from '@/lib/utils';

import { MediaPicker } from './media/media-picker';

const BLOCKS = [
    { value: 'p', label: 'Paragraph' },
    { value: 'h2', label: 'Heading 2' },
    { value: 'h3', label: 'Heading 3' },
    { value: 'h4', label: 'Heading 4' },
    { value: 'blockquote', label: 'Quote' }
];

const PROSE = [
    'min-h-[360px] px-5 py-4 text-base leading-relaxed text-ink outline-none',
    '[&_p]:mb-3 [&_h2]:mt-6 [&_h2]:mb-3 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-navy',
    '[&_h3]:mt-5 [&_h3]:mb-2 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-navy',
    '[&_h4]:mt-4 [&_h4]:mb-2 [&_h4]:text-lg [&_h4]:font-semibold [&_h4]:text-navy',
    '[&_ul]:mb-3 [&_ul]:list-disc [&_ul]:ps-8 [&_ol]:mb-3 [&_ol]:list-decimal [&_ol]:ps-8',
    '[&_a]:text-link [&_a]:underline',
    '[&_blockquote]:my-3 [&_blockquote]:rounded-r-lg [&_blockquote]:border-s-4 [&_blockquote]:border-coral [&_blockquote]:bg-coral-soft [&_blockquote]:px-4 [&_blockquote]:py-2 [&_blockquote]:italic',
    '[&_img]:my-3 [&_img]:h-auto [&_img]:max-w-full [&_img]:rounded-xl',
    '[&_hr]:my-6 [&_table]:w-full [&_td]:border [&_td]:p-2 [&_th]:border [&_th]:p-2'
].join(' ');

const wordsIn = (html: string) =>
    html
        .replace(/<[^>]+>/g, ' ')
        .replace(/&nbsp;/g, ' ')
        .split(/\s+/)
        .filter(Boolean).length;

function ToolButton({
    label,
    onClick,
    children,
    active
}: Readonly<{ label: string; onClick: () => void; children: React.ReactNode; active?: boolean }>) {
    return (
        <button
            type='button'
            title={label}
            aria-label={label}
            aria-pressed={active}
            // keep the selection inside the editor
            onMouseDown={(event) => event.preventDefault()}
            onClick={onClick}
            className={cn(
                'flex size-8 items-center justify-center rounded-md text-ink-muted transition-colors hover:bg-navy-soft hover:text-navy',
                active && 'bg-navy-soft text-navy'
            )}>
            {children}
        </button>
    );
}

/**
 * Dependency-free rich text editor for post and page bodies: a contentEditable area driven by the browser's editing
 * commands plus an HTML source view. The API sanitises the saved HTML, so unsupported markup is dropped there.
 * Image URLs inserted from the media library keep the API origin so previews and the live site both resolve them.
 */
export function RichTextEditor({
    value,
    onChange,
    placeholder = 'Start writing...'
}: Readonly<{ value: string; onChange: (html: string) => void; placeholder?: string }>) {
    const ref = useRef<HTMLDivElement>(null);
    const lastEmitted = useRef<string | null>(null);
    const savedRange = useRef<Range | null>(null);
    const [source, setSource] = useState(false);
    const [picker, setPicker] = useState(false);

    // Push external value changes (loading a post) into the editable area, but not our own keystrokes.
    useEffect(() => {
        if (source || !ref.current) return;
        if (value !== lastEmitted.current) {
            ref.current.innerHTML = value;
            lastEmitted.current = value;
        }
    }, [value, source]);

    const emit = useCallback(() => {
        if (!ref.current) return;
        const html = ref.current.innerHTML;
        lastEmitted.current = html;
        onChange(html);
    }, [onChange]);

    const exec = (command: string, arg?: string) => {
        ref.current?.focus();
        document.execCommand(command, false, arg);
        emit();
    };

    const rememberSelection = () => {
        const selection = window.getSelection();
        if (selection?.rangeCount && ref.current?.contains(selection.anchorNode)) {
            savedRange.current = selection.getRangeAt(0).cloneRange();
        }
    };
    const restoreSelection = () => {
        ref.current?.focus();
        const selection = window.getSelection();
        if (selection && savedRange.current) {
            selection.removeAllRanges();
            selection.addRange(savedRange.current);
        }
    };

    const addLink = () => {
        rememberSelection();
        const url = window.prompt('Link address (https://...)');
        if (!url) return;
        restoreSelection();
        exec('createLink', url);
    };

    return (
        <div className='overflow-hidden rounded-xl border border-dash-line bg-surface'>
            <div className='flex flex-wrap items-center gap-1 border-b border-dash-line bg-dash-bg px-2 py-1.5'>
                <select
                    aria-label='Text style'
                    disabled={source}
                    defaultValue='p'
                    onChange={(event) => exec('formatBlock', event.target.value)}
                    className='h-8 rounded-md border border-line bg-surface px-2 text-sm disabled:opacity-50'>
                    {BLOCKS.map((b) => (
                        <option key={b.value} value={b.value}>
                            {b.label}
                        </option>
                    ))}
                </select>
                <span className='mx-1 h-5 w-px bg-dash-line' />
                {!source ? (
                    <>
                        <ToolButton label='Bold (Ctrl+B)' onClick={() => exec('bold')}>
                            <Bold className='size-4' />
                        </ToolButton>
                        <ToolButton label='Italic (Ctrl+I)' onClick={() => exec('italic')}>
                            <Italic className='size-4' />
                        </ToolButton>
                        <ToolButton label='Underline (Ctrl+U)' onClick={() => exec('underline')}>
                            <Underline className='size-4' />
                        </ToolButton>
                        <span className='mx-1 h-5 w-px bg-dash-line' />
                        <ToolButton label='Bulleted list' onClick={() => exec('insertUnorderedList')}>
                            <List className='size-4' />
                        </ToolButton>
                        <ToolButton label='Numbered list' onClick={() => exec('insertOrderedList')}>
                            <ListOrdered className='size-4' />
                        </ToolButton>
                        <ToolButton label='Quote' onClick={() => exec('formatBlock', 'blockquote')}>
                            <Quote className='size-4' />
                        </ToolButton>
                        <ToolButton label='Divider' onClick={() => exec('insertHorizontalRule')}>
                            <Minus className='size-4' />
                        </ToolButton>
                        <span className='mx-1 h-5 w-px bg-dash-line' />
                        <ToolButton label='Add link' onClick={addLink}>
                            <Link2 className='size-4' />
                        </ToolButton>
                        <ToolButton label='Remove link' onClick={() => exec('unlink')}>
                            <Unlink className='size-4' />
                        </ToolButton>
                        <ToolButton
                            label='Insert image from library'
                            onClick={() => {
                                rememberSelection();
                                setPicker(true);
                            }}>
                            <ImagePlus className='size-4' />
                        </ToolButton>
                        <span className='mx-1 h-5 w-px bg-dash-line' />
                        <ToolButton label='Undo' onClick={() => exec('undo')}>
                            <Undo2 className='size-4' />
                        </ToolButton>
                        <ToolButton label='Redo' onClick={() => exec('redo')}>
                            <Redo2 className='size-4' />
                        </ToolButton>
                    </>
                ) : null}
                <ToolButton
                    label={source ? 'Back to visual editor' : 'Edit HTML source'}
                    active={source}
                    onClick={() => setSource((s) => !s)}>
                    <Code className='size-4' />
                </ToolButton>
                <span className='ml-auto pr-1 text-xs text-ink-muted'>{wordsIn(value)} words</span>
            </div>

            {source ? (
                <textarea
                    value={value}
                    onChange={(event) => {
                        lastEmitted.current = null;
                        onChange(event.target.value);
                    }}
                    spellCheck={false}
                    aria-label='HTML source'
                    className='block min-h-[360px] w-full resize-y px-4 py-3 font-mono text-sm outline-none'
                />
            ) : (
                <div
                    ref={ref}
                    contentEditable
                    suppressContentEditableWarning
                    role='textbox'
                    aria-multiline='true'
                    aria-label='Post content'
                    data-placeholder={placeholder}
                    onInput={emit}
                    onBlur={emit}
                    className={cn(
                        PROSE,
                        'empty:before:text-ink-muted/60 empty:before:content-[attr(data-placeholder)]'
                    )}
                />
            )}

            <MediaPicker
                open={picker}
                onClose={() => setPicker(false)}
                onSelect={(file) => {
                    restoreSelection();
                    exec('insertImage', assetUrl(file.url));
                }}
            />
        </div>
    );
}
