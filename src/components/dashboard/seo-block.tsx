'use client';

import type { SeoFields } from '@/lib/admin-api/types';

import { CheckField, Section, TextAreaField, TextField } from './fields';
import { ImageField } from './media/media-picker';

/** Per-document SEO overrides (courses, blog posts, categories) with live length hints and a search preview. */
export function SeoBlock({
    value,
    onChange,
    fallbackTitle,
    path,
    errors = {}
}: Readonly<{
    value: SeoFields;
    onChange: (value: SeoFields) => void;
    fallbackTitle: string;
    path: string;
    errors?: Record<string, string>;
}>) {
    const set = (patch: SeoFields) => onChange({ ...value, ...patch });
    const title = value.metaTitle || fallbackTitle;
    return (
        <Section
            title='SEO'
            description='Overrides for search engines and social sharing. Leave blank to use the defaults.'>
            <div className='rounded-lg border border-dash-line bg-dash-bg p-3'>
                <p className='truncate text-base text-link'>{title || 'Page title'}</p>
                <p className='truncate text-xs text-success'>{path}</p>
                <p className='line-clamp-2 text-xs text-ink-muted'>
                    {value.metaDescription || 'Meta description preview'}
                </p>
            </div>
            <TextField
                label={`Meta title (${(value.metaTitle ?? '').length}/70)`}
                value={value.metaTitle ?? ''}
                error={errors['seo.metaTitle']}
                onChange={(event) => set({ metaTitle: event.target.value })}
            />
            <TextAreaField
                label={`Meta description (${(value.metaDescription ?? '').length}/160)`}
                rows={3}
                value={value.metaDescription ?? ''}
                error={errors['seo.metaDescription']}
                hint='Shown in search results. Keep it under 160 characters.'
                onChange={(event) => set({ metaDescription: event.target.value })}
            />
            <TextField
                label='Canonical URL'
                value={value.canonicalUrl ?? ''}
                error={errors['seo.canonicalUrl']}
                onChange={(event) => set({ canonicalUrl: event.target.value })}
            />
            <ImageField
                label='Social sharing image'
                value={value.ogImageUrl ?? ''}
                error={errors['seo.ogImageUrl']}
                onChange={(src) => set({ ogImageUrl: src })}
            />
            <CheckField
                label='Allow search engines to index this page'
                description='Off adds a noindex tag and removes the page from the sitemap.'
                checked={value.robotsIndex !== false}
                onChange={(checked) => set({ robotsIndex: checked })}
            />
        </Section>
    );
}

/** Drops empty strings so the strict API schema accepts the object. */
export const cleanSeo = (seo: SeoFields): SeoFields => {
    const out: SeoFields = { robotsIndex: seo.robotsIndex !== false };
    if (seo.metaTitle?.trim()) out.metaTitle = seo.metaTitle.trim();
    if (seo.metaDescription?.trim()) out.metaDescription = seo.metaDescription.trim();
    if (seo.canonicalUrl?.trim()) out.canonicalUrl = seo.canonicalUrl.trim();
    if (seo.ogImageUrl?.trim()) out.ogImageUrl = seo.ogImageUrl.trim();
    return out;
};

export const slugify = (value: string): string =>
    value
        .normalize('NFKD')
        .replace(/[̀-ͯ]/g, '')
        .toLowerCase()
        .replace(/&/g, ' and ')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, 100);
