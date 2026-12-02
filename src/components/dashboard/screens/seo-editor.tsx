'use client';

import { useEffect, useMemo, useState } from 'react';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { ExternalLink, Plus, RefreshCw, Save, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { ApiError, api, errorMessage } from '@/lib/admin-api/client';
import type { PageSeo } from '@/lib/admin-api/types';
import { useQuery } from '@/lib/admin-api/use-query';

import { useConfirm } from '../confirm';
import { CheckField, Field, SelectField, SwitchField, TextAreaField, TextField } from '../fields';
import { ImageField } from '../media/media-picker';
import { BackLink, Card, ErrorState, PageHeader, Spinner, Tabs } from '../ui';
import { SCHEMA_TEMPLATES } from './seo-schema-templates';

const FREQUENCIES = ['always', 'hourly', 'daily', 'weekly', 'monthly', 'yearly', 'never'];
const TABS = [
    { value: 'basic', label: 'Basic' },
    { value: 'og', label: 'Open Graph' },
    { value: 'twitter', label: 'Twitter / X' },
    { value: 'schema', label: 'Schema / JSON-LD' },
    { value: 'hreflang', label: 'Hreflang' },
    { value: 'sitemap', label: 'Sitemap' },
    { value: 'advanced', label: 'Advanced' }
] as const;
type Tab = (typeof TABS)[number]['value'];

interface Form {
    pageSlug: string;
    locale: string;
    pageTitle: string;
    metaTitle: string;
    metaDescription: string;
    metaKeywords: string;
    canonicalUrl: string;
    robotsIndex: boolean;
    robotsFollow: boolean;
    isActive: boolean;
    ogTitle: string;
    ogDescription: string;
    ogImageUrl: string;
    ogImageAlt: string;
    ogType: string;
    twitterCard: 'summary' | 'summary_large_image';
    twitterTitle: string;
    twitterDescription: string;
    twitterImageUrl: string;
    /** One JSON text per block so half-typed JSON is not lost. */
    jsonLd: string[];
    hreflang: { locale: string; href: string }[];
    sitemapEnabled: boolean;
    sitemapPriority: string;
    sitemapChangeFrequency: string;
}

const EMPTY: Form = {
    pageSlug: '',
    locale: 'en',
    pageTitle: '',
    metaTitle: '',
    metaDescription: '',
    metaKeywords: '',
    canonicalUrl: '',
    robotsIndex: true,
    robotsFollow: true,
    isActive: true,
    ogTitle: '',
    ogDescription: '',
    ogImageUrl: '',
    ogImageAlt: '',
    ogType: 'website',
    twitterCard: 'summary_large_image',
    twitterTitle: '',
    twitterDescription: '',
    twitterImageUrl: '',
    jsonLd: [],
    hreflang: [],
    sitemapEnabled: true,
    sitemapPriority: '0.5',
    sitemapChangeFrequency: 'monthly'
};

const fromRow = (r: PageSeo): Form => ({
    ...EMPTY,
    pageSlug: r.pageSlug,
    locale: r.locale || 'en',
    pageTitle: r.pageTitle ?? '',
    metaTitle: r.metaTitle,
    metaDescription: r.metaDescription ?? '',
    metaKeywords: r.metaKeywords ?? '',
    canonicalUrl: r.canonicalUrl ?? '',
    robotsIndex: r.robotsIndex !== false,
    robotsFollow: r.robotsFollow !== false,
    isActive: r.isActive !== false,
    ogTitle: r.ogTitle ?? '',
    ogDescription: r.ogDescription ?? '',
    ogImageUrl: r.ogImageUrl ?? '',
    ogImageAlt: r.ogImageAlt ?? '',
    ogType: r.ogType ?? 'website',
    twitterCard: r.twitterCard ?? 'summary_large_image',
    twitterTitle: r.twitterTitle ?? '',
    twitterDescription: r.twitterDescription ?? '',
    twitterImageUrl: r.twitterImageUrl ?? '',
    jsonLd: (r.jsonLd ?? []).map((block) => JSON.stringify(block, null, 2)),
    hreflang: r.hreflang ?? [],
    sitemapEnabled: r.sitemapEnabled !== false,
    sitemapPriority: String(r.sitemapPriority ?? 0.5),
    sitemapChangeFrequency: r.sitemapChangeFrequency ?? 'monthly'
});

const parseJson = (text: string): { ok: true; value: Record<string, unknown> } | { ok: false; error: string } => {
    try {
        const value = JSON.parse(text) as unknown;
        if (typeof value !== 'object' || value === null || Array.isArray(value))
            return { ok: false, error: 'Must be a JSON object' };
        return { ok: true, value: value as Record<string, unknown> };
    } catch (e) {
        return { ok: false, error: e instanceof Error ? e.message : 'Invalid JSON' };
    }
};

export default function SeoEditor({ id }: Readonly<{ id: string }>) {
    const isNew = id === 'new';
    const router = useRouter();
    const confirm = useConfirm();
    const row = useQuery<PageSeo>(isNew ? null : `/admin/seo/${id}`);
    const [form, setForm] = useState<Form>(EMPTY);
    const [tab, setTab] = useState<Tab>('basic');
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (row.data) setForm(fromRow(row.data));
    }, [row.data]);

    const set = <K extends keyof Form>(key: K, value: Form[K]) => setForm((f) => ({ ...f, [key]: value }));
    const jsonErrors = useMemo(
        () => form.jsonLd.map((text) => (parseJson(text).ok ? '' : (parseJson(text) as { error: string }).error)),
        [form.jsonLd]
    );

    const save = async () => {
        const next: Record<string, string> = {};
        if (!form.pageSlug.trim()) next.pageSlug = 'Enter the page path, e.g. /about-us';
        if (!form.metaTitle.trim()) next.metaTitle = 'Enter a meta title';
        if (jsonErrors.some(Boolean)) next.jsonLd = 'Fix the invalid JSON-LD block(s) in the Schema tab';
        setErrors(next);
        if (Object.keys(next).length) {
            toast.error(Object.values(next)[0]);
            if (next.jsonLd) setTab('schema');
            else setTab('basic');
            return;
        }
        const body = {
            pageSlug: form.pageSlug.trim(),
            locale: form.locale.trim() || 'en',
            pageTitle: form.pageTitle.trim(),
            metaTitle: form.metaTitle.trim(),
            metaDescription: form.metaDescription.trim(),
            metaKeywords: form.metaKeywords.trim(),
            canonicalUrl: form.canonicalUrl.trim(),
            robotsIndex: form.robotsIndex,
            robotsFollow: form.robotsFollow,
            isActive: form.isActive,
            ogTitle: form.ogTitle.trim(),
            ogDescription: form.ogDescription.trim(),
            ...(form.ogImageUrl.trim() ? { ogImageUrl: form.ogImageUrl.trim() } : {}),
            ogImageAlt: form.ogImageAlt.trim(),
            ogType: form.ogType.trim() || 'website',
            twitterCard: form.twitterCard,
            twitterTitle: form.twitterTitle.trim(),
            twitterDescription: form.twitterDescription.trim(),
            ...(form.twitterImageUrl.trim() ? { twitterImageUrl: form.twitterImageUrl.trim() } : {}),
            jsonLd: form.jsonLd.map((text) => (parseJson(text) as { value: Record<string, unknown> }).value),
            hreflang: form.hreflang.filter((h) => h.locale.trim() && h.href.trim()),
            sitemapEnabled: form.sitemapEnabled,
            sitemapPriority: Math.min(1, Math.max(0, Number(form.sitemapPriority) || 0)),
            sitemapChangeFrequency: form.sitemapChangeFrequency
        };
        setSaving(true);
        try {
            const result = isNew
                ? await api.post<PageSeo>('/admin/seo', body)
                : await api.patch<PageSeo>(`/admin/seo/${id}`, body);
            toast.success(isNew ? 'SEO entry created' : 'SEO entry saved');
            if (isNew) router.replace(`/dashboard/seo/${result.data._id}`);
            else {
                setForm(fromRow(result.data));
                row.setData(() => result.data);
            }
        } catch (error) {
            if (error instanceof ApiError) setErrors(error.fieldErrors);
            toast.error(errorMessage(error));
        } finally {
            setSaving(false);
        }
    };

    const revalidate = async () => {
        try {
            await api.post(`/admin/seo/${id}/revalidate`);
            toast.success('Revalidation requested. The live page refreshes shortly.');
        } catch (error) {
            toast.error(errorMessage(error));
        }
    };

    const remove = async () => {
        if (!(await confirm({ title: `Delete the SEO entry for ${form.pageSlug}?`, danger: true }))) return;
        try {
            await api.delete(`/admin/seo/${id}`);
            toast.success('SEO entry deleted');
            router.replace('/dashboard/seo');
        } catch (error) {
            toast.error(errorMessage(error));
        }
    };

    if (!isNew && row.error) return <ErrorState message={row.error.message} onRetry={row.refetch} />;
    if (!isNew && !row.data) {
        return (
            <div className='flex justify-center py-20'>
                <Spinner className='size-8' />
            </div>
        );
    }

    return (
        <>
            <BackLink href='/dashboard/seo'>Back to SEO</BackLink>
            <PageHeader
                title={isNew ? 'New SEO entry' : form.metaTitle || 'Edit SEO entry'}
                subtitle={
                    form.pageSlug ? (
                        <span>
                            <code className='rounded bg-surface-soft px-1.5 py-0.5 font-mono text-xs'>
                                {form.pageSlug}
                            </code>{' '}
                            · {form.locale}
                        </span>
                    ) : (
                        'One row per page path and locale.'
                    )
                }
                actions={
                    <>
                        {!isNew ? (
                            <>
                                <Button asChild size='dash' variant='outline'>
                                    <a href={form.pageSlug} target='_blank' rel='noreferrer'>
                                        <ExternalLink className='size-4' /> Open live
                                    </a>
                                </Button>
                                <Button size='dash' variant='outline' onClick={() => void revalidate()}>
                                    <RefreshCw className='size-4' /> Revalidate
                                </Button>
                                <Button size='dash' variant='dangerSoft' onClick={() => void remove()}>
                                    <Trash2 className='size-4' /> Delete
                                </Button>
                            </>
                        ) : null}
                        <Button size='dash' variant='navy' disabled={saving} onClick={() => void save()}>
                            {saving ? <Spinner className='size-4 text-white' /> : <Save className='size-4' />}
                            {isNew ? 'Create entry' : 'Save'}
                        </Button>
                    </>
                }
            />
            <Tabs<Tab>
                value={tab}
                onChange={setTab}
                items={TABS.map((t) => ({ value: t.value, label: t.label }))}
                className='mb-4'
            />

            <Card className='p-5'>
                {tab === 'basic' ? (
                    <div className='grid gap-4 md:grid-cols-2'>
                        <TextField
                            label='Page path'
                            required
                            value={form.pageSlug}
                            error={errors.pageSlug}
                            hint='Route on the website, e.g. /about-us or /course/ba-hons-fashion'
                            onChange={(e) => set('pageSlug', e.target.value)}
                        />
                        <TextField
                            label='Locale'
                            value={form.locale}
                            error={errors.locale}
                            hint='BCP-47 tag such as en or en-GB'
                            onChange={(e) => set('locale', e.target.value)}
                        />
                        <TextField
                            label='Page title'
                            value={form.pageTitle}
                            error={errors.pageTitle}
                            hint='Internal label for the dashboard'
                            onChange={(e) => set('pageTitle', e.target.value)}
                        />
                        <TextField
                            label='Canonical URL'
                            value={form.canonicalUrl}
                            error={errors.canonicalUrl}
                            onChange={(e) => set('canonicalUrl', e.target.value)}
                        />
                        <TextField
                            label={`Meta title (${form.metaTitle.length}/70)`}
                            required
                            value={form.metaTitle}
                            error={errors.metaTitle}
                            wrapperClassName='md:col-span-1'
                            onChange={(e) => set('metaTitle', e.target.value)}
                        />
                        <TextField
                            label='Meta keywords'
                            value={form.metaKeywords}
                            error={errors.metaKeywords}
                            hint='Comma-separated. Google ignores these.'
                            onChange={(e) => set('metaKeywords', e.target.value)}
                        />
                        <TextAreaField
                            label={`Meta description (${form.metaDescription.length}/320)`}
                            rows={3}
                            value={form.metaDescription}
                            error={errors.metaDescription}
                            wrapperClassName='md:col-span-2'
                            hint='Shown in search results. Keep under 160 characters for best display.'
                            onChange={(e) => set('metaDescription', e.target.value)}
                        />
                        <div className='md:col-span-2'>
                            <CheckField
                                label='Allow indexing (robotsIndex)'
                                description='Off adds "noindex" to the robots meta.'
                                checked={form.robotsIndex}
                                onChange={(v) => set('robotsIndex', v)}
                            />
                            <CheckField
                                label='Allow following links (robotsFollow)'
                                description='Off adds "nofollow" to the robots meta.'
                                checked={form.robotsFollow}
                                onChange={(v) => set('robotsFollow', v)}
                            />
                            <CheckField
                                label='Active'
                                description='Inactive rows are kept but not served to the website.'
                                checked={form.isActive}
                                onChange={(v) => set('isActive', v)}
                            />
                        </div>
                    </div>
                ) : null}

                {tab === 'og' ? (
                    <div className='grid gap-4 md:grid-cols-2'>
                        <TextField
                            label='OG title'
                            value={form.ogTitle}
                            error={errors.ogTitle}
                            onChange={(e) => set('ogTitle', e.target.value)}
                        />
                        <TextField
                            label='OG type'
                            value={form.ogType}
                            error={errors.ogType}
                            hint='website, article, ...'
                            onChange={(e) => set('ogType', e.target.value)}
                        />
                        <TextAreaField
                            label='OG description'
                            rows={3}
                            value={form.ogDescription}
                            error={errors.ogDescription}
                            wrapperClassName='md:col-span-2'
                            onChange={(e) => set('ogDescription', e.target.value)}
                        />
                        <div className='md:col-span-2'>
                            <ImageField
                                label='OG image'
                                value={form.ogImageUrl}
                                error={errors.ogImageUrl}
                                hint='1200 x 630 px works best.'
                                onChange={(v) => set('ogImageUrl', v)}
                            />
                        </div>
                        <TextField
                            label='OG image alt'
                            value={form.ogImageAlt}
                            error={errors.ogImageAlt}
                            onChange={(e) => set('ogImageAlt', e.target.value)}
                        />
                    </div>
                ) : null}

                {tab === 'twitter' ? (
                    <div className='grid gap-4 md:grid-cols-2'>
                        <SelectField
                            label='Card type'
                            value={form.twitterCard}
                            options={[
                                { value: 'summary_large_image', label: 'Summary with large image' },
                                { value: 'summary', label: 'Summary' }
                            ]}
                            onChange={(e) => set('twitterCard', e.target.value as Form['twitterCard'])}
                        />
                        <TextField
                            label='Twitter title'
                            value={form.twitterTitle}
                            error={errors.twitterTitle}
                            onChange={(e) => set('twitterTitle', e.target.value)}
                        />
                        <TextAreaField
                            label='Twitter description'
                            rows={3}
                            value={form.twitterDescription}
                            error={errors.twitterDescription}
                            wrapperClassName='md:col-span-2'
                            onChange={(e) => set('twitterDescription', e.target.value)}
                        />
                        <div className='md:col-span-2'>
                            <ImageField
                                label='Twitter image'
                                value={form.twitterImageUrl}
                                error={errors.twitterImageUrl}
                                onChange={(v) => set('twitterImageUrl', v)}
                            />
                        </div>
                    </div>
                ) : null}

                {tab === 'schema' ? (
                    <div className='flex flex-col gap-4'>
                        <p className='type-small text-ink-muted'>
                            Each block becomes its own JSON-LD script on the page. Start from a template, then edit.
                        </p>
                        <div className='flex flex-wrap gap-2'>
                            {Object.keys(SCHEMA_TEMPLATES).map((name) => (
                                <Button
                                    key={name}
                                    size='dash'
                                    variant='outline'
                                    onClick={() =>
                                        set('jsonLd', [
                                            ...form.jsonLd,
                                            JSON.stringify(
                                                (
                                                    SCHEMA_TEMPLATES[name] as (
                                                        f: Partial<PageSeo>
                                                    ) => Record<string, unknown>
                                                )({
                                                    pageSlug: form.pageSlug,
                                                    pageTitle: form.pageTitle,
                                                    metaTitle: form.metaTitle,
                                                    metaDescription: form.metaDescription,
                                                    canonicalUrl: form.canonicalUrl,
                                                    ogImageUrl: form.ogImageUrl
                                                }),
                                                null,
                                                2
                                            )
                                        ])
                                    }>
                                    <Plus className='size-4' /> {name}
                                </Button>
                            ))}
                        </div>
                        {form.jsonLd.map((text, index) => (
                            <Field
                                key={index}
                                label={`Block ${index + 1}`}
                                error={jsonErrors[index] ? `Invalid JSON: ${jsonErrors[index]}` : undefined}>
                                <textarea
                                    value={text}
                                    spellCheck={false}
                                    rows={10}
                                    aria-invalid={jsonErrors[index] ? true : undefined}
                                    onChange={(e) =>
                                        set(
                                            'jsonLd',
                                            form.jsonLd.map((t, i) => (i === index ? e.target.value : t))
                                        )
                                    }
                                    className='w-full rounded-control border border-line bg-surface px-3 py-2 font-mono text-xs focus:border-navy focus:outline-none aria-invalid:border-crimson'
                                />
                                <Button
                                    size='dash'
                                    variant='ghost'
                                    className='self-start'
                                    onClick={() =>
                                        set(
                                            'jsonLd',
                                            form.jsonLd.filter((_, i) => i !== index)
                                        )
                                    }>
                                    <Trash2 className='size-4' /> Remove block
                                </Button>
                            </Field>
                        ))}
                        {form.jsonLd.length === 0 ? (
                            <p className='type-small text-ink-muted'>No schema blocks yet.</p>
                        ) : null}
                    </div>
                ) : null}

                {tab === 'hreflang' ? (
                    <div className='flex flex-col gap-3'>
                        <p className='type-small text-ink-muted'>Alternate-language versions of this page.</p>
                        {form.hreflang.map((h, i) => (
                            <div key={i} className='grid gap-2 sm:grid-cols-[10rem_1fr_auto]'>
                                <TextField
                                    aria-label='Locale'
                                    placeholder='en-GB'
                                    value={h.locale}
                                    onChange={(e) =>
                                        set(
                                            'hreflang',
                                            form.hreflang.map((x, j) =>
                                                j === i ? { ...x, locale: e.target.value } : x
                                            )
                                        )
                                    }
                                />
                                <TextField
                                    aria-label='URL'
                                    placeholder='https://...'
                                    value={h.href}
                                    onChange={(e) =>
                                        set(
                                            'hreflang',
                                            form.hreflang.map((x, j) => (j === i ? { ...x, href: e.target.value } : x))
                                        )
                                    }
                                />
                                <Button
                                    size='dashIcon'
                                    variant='ghost'
                                    aria-label='Remove'
                                    onClick={() =>
                                        set(
                                            'hreflang',
                                            form.hreflang.filter((_, j) => j !== i)
                                        )
                                    }>
                                    <Trash2 className='size-4' />
                                </Button>
                            </div>
                        ))}
                        <Button
                            size='dash'
                            variant='outline'
                            className='self-start'
                            onClick={() => set('hreflang', [...form.hreflang, { locale: '', href: '' }])}>
                            <Plus className='size-4' /> Add alternate
                        </Button>
                    </div>
                ) : null}

                {tab === 'sitemap' ? (
                    <div className='grid max-w-xl gap-4'>
                        <SwitchField
                            label='Include in sitemap.xml'
                            checked={form.sitemapEnabled}
                            onChange={(v) => set('sitemapEnabled', v)}
                        />
                        <TextField
                            label='Priority'
                            type='number'
                            step='0.1'
                            min={0}
                            max={1}
                            value={form.sitemapPriority}
                            error={errors.sitemapPriority}
                            hint='0.0 to 1.0'
                            onChange={(e) => set('sitemapPriority', e.target.value)}
                        />
                        <SelectField
                            label='Change frequency'
                            value={form.sitemapChangeFrequency}
                            options={FREQUENCIES.map((f) => ({ value: f, label: f }))}
                            onChange={(e) => set('sitemapChangeFrequency', e.target.value)}
                        />
                    </div>
                ) : null}

                {tab === 'advanced' ? (
                    <div className='grid max-w-xl gap-3'>
                        <p className='type-small text-ink-muted'>
                            Robots and active flags are on the Basic tab. Removing the row makes the page fall back to
                            the default metadata derived from its content.
                        </p>
                        {row.data?.updatedAt ? (
                            <p className='type-small text-ink'>
                                Last updated: {new Date(row.data.updatedAt).toLocaleString('en-GB')}
                            </p>
                        ) : null}
                        <Button asChild size='dash' variant='outline' className='self-start'>
                            <Link href='/dashboard/seo'>Back to the list</Link>
                        </Button>
                    </div>
                ) : null}
            </Card>
        </>
    );
}
