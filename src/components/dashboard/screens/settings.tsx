'use client';

import { useEffect, useState } from 'react';

import { Plus, Save, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { ApiError, api, errorMessage } from '@/lib/admin-api/client';
import type { SiteSettings } from '@/lib/admin-api/types';
import { useQuery } from '@/lib/admin-api/use-query';

import { Field, Section, StringListField, TextAreaField, TextField } from '../fields';
import { ImageField } from '../media/media-picker';
import { ErrorState, PageHeader, Spinner } from '../ui';

interface Form {
    name: string;
    shortName: string;
    title: string;
    description: string;
    url: string;
    locale: string;
    founded: string;
    themeColor: string;
    email: string;
    address: string;
    phones: { display: string; href: string }[];
    waDisplay: string;
    waNumber: string;
    waHref: string;
    companyRegistration: string;
    developer: string;
    businessHours: string[];
    socials: { network: string; url: string }[];
    youtubeShorts: string;
    grRating: string;
    grCount: string;
    grUrl: string;
    grName: string;
    grLabel: string;
    grAvatar: string;
    ogSrc: string;
    ogAlt: string;
}

const fromSettings = (s: SiteSettings): Form => ({
    name: s.name ?? '',
    shortName: s.shortName ?? '',
    title: s.title ?? '',
    description: s.description ?? '',
    url: s.url ?? '',
    locale: s.locale ?? '',
    founded: s.founded?.toString() ?? '',
    themeColor: s.themeColor ?? '',
    email: s.email ?? '',
    address: s.address ?? '',
    phones: s.phones?.length ? s.phones : s.phone ? [s.phone] : [],
    waDisplay: s.whatsapp?.display ?? '',
    waNumber: s.whatsapp?.number ?? '',
    waHref: s.whatsapp?.href ?? '',
    companyRegistration: s.companyRegistration ?? '',
    developer: s.developer ?? '',
    businessHours: s.businessHours ?? [],
    socials: Object.entries(s.socials ?? {}).map(([network, url]) => ({ network, url })),
    youtubeShorts: s.youtubeShorts ?? '',
    grRating: s.googleReviews?.rating ?? '',
    grCount: s.googleReviews?.count ?? '',
    grUrl: s.googleReviews?.url ?? '',
    grName: s.googleReviews?.name ?? '',
    grLabel: s.googleReviews?.writeReviewLabel ?? '',
    grAvatar: s.googleReviews?.avatar?.src ?? '',
    ogSrc: s.defaultOgImage?.src ?? '',
    ogAlt: s.defaultOgImage?.alt ?? ''
});

const toPayload = (f: Form): Record<string, unknown> => {
    const out: Record<string, unknown> = {
        name: f.name.trim(),
        shortName: f.shortName.trim(),
        title: f.title.trim(),
        description: f.description.trim(),
        address: f.address.trim(),
        companyRegistration: f.companyRegistration.trim(),
        developer: f.developer.trim(),
        businessHours: f.businessHours.map((h) => h.trim()).filter(Boolean)
    };
    const optional = (key: string, value: string, transform: (v: string) => unknown = (v) => v) => {
        if (value.trim()) out[key] = transform(value.trim());
    };
    optional('url', f.url);
    optional('locale', f.locale);
    optional('founded', f.founded, Number);
    optional('themeColor', f.themeColor);
    optional('email', f.email);
    optional('youtubeShorts', f.youtubeShorts);
    const phones = f.phones.filter((p) => p.display.trim() && p.href.trim());
    out.phones = phones;
    if (phones[0]) out.phone = phones[0];
    if (f.waDisplay.trim() && f.waNumber.trim() && f.waHref.trim()) {
        out.whatsapp = { display: f.waDisplay.trim(), number: f.waNumber.trim(), href: f.waHref.trim() };
    }
    out.socials = Object.fromEntries(
        f.socials
            .filter((s) => s.network.trim() && s.url.trim())
            .map((s) => [s.network.trim().toLowerCase(), s.url.trim()])
    );
    if (f.grRating.trim() && f.grCount.trim() && f.grUrl.trim()) {
        out.googleReviews = {
            rating: f.grRating.trim(),
            count: f.grCount.trim(),
            url: f.grUrl.trim(),
            ...(f.grName.trim() ? { name: f.grName.trim() } : {}),
            ...(f.grLabel.trim() ? { writeReviewLabel: f.grLabel.trim() } : {}),
            ...(f.grAvatar.trim() ? { avatar: { src: f.grAvatar.trim(), alt: f.grName.trim() } } : {})
        };
    }
    if (f.ogSrc.trim()) out.defaultOgImage = { src: f.ogSrc.trim(), alt: f.ogAlt };
    return out;
};

export default function SettingsScreen() {
    const settings = useQuery<SiteSettings>('/admin/settings');
    const [form, setForm] = useState<Form | null>(null);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (settings.data) setForm(fromSettings(settings.data));
    }, [settings.data]);

    if (settings.error) return <ErrorState message={settings.error.message} onRetry={settings.refetch} />;
    if (!form) {
        return (
            <div className='flex justify-center py-20'>
                <Spinner className='size-8' />
            </div>
        );
    }
    const set = <K extends keyof Form>(key: K, value: Form[K]) => setForm((f) => (f ? { ...f, [key]: value } : f));
    const input = (key: keyof Form, label: string, extra?: { hint?: string; type?: string; error?: string }) => (
        <TextField
            label={label}
            type={extra?.type}
            hint={extra?.hint}
            value={form[key] as string}
            error={extra?.error ?? errors[key]}
            onChange={(e) => set(key, e.target.value as never)}
        />
    );

    const save = async () => {
        setSaving(true);
        setErrors({});
        try {
            const result = await api.patch<SiteSettings>('/admin/settings', toPayload(form));
            settings.setData(() => result.data);
            toast.success('Settings saved. The website updates within a minute.');
        } catch (e) {
            if (e instanceof ApiError) setErrors(e.fieldErrors);
            toast.error(errorMessage(e));
        } finally {
            setSaving(false);
        }
    };

    return (
        <>
            <PageHeader
                title='Site Settings'
                subtitle='Contact details, socials, Google reviews summary and defaults used across the website.'
                actions={
                    <Button size='dash' variant='navy' disabled={saving} onClick={() => void save()}>
                        {saving ? <Spinner className='size-4 text-white' /> : <Save className='size-4' />}
                        Save settings
                    </Button>
                }
            />
            <div className='grid gap-6 xl:grid-cols-2'>
                <Section title='Site' description='Name and default search metadata.'>
                    {input('name', 'Site name')}
                    {input('shortName', 'Short name')}
                    {input('title', 'Default page title')}
                    <TextAreaField
                        label='Default description'
                        rows={3}
                        value={form.description}
                        error={errors.description}
                        onChange={(e) => set('description', e.target.value)}
                    />
                    {input('url', 'Website URL', { hint: 'https://londonlanguageclub.co.uk' })}
                    <div className='grid gap-4 sm:grid-cols-3'>
                        {input('locale', 'Locale', { hint: 'en_GB' })}
                        {input('founded', 'Founded (year)', { type: 'number' })}
                        {input('themeColor', 'Theme colour', { hint: '#20326A' })}
                    </div>
                    <ImageField
                        label='Default social sharing image'
                        value={form.ogSrc}
                        alt={form.ogAlt}
                        onChange={(v) => set('ogSrc', v)}
                        onAltChange={(v) => set('ogAlt', v)}
                        error={errors['defaultOgImage.src']}
                    />
                </Section>

                <Section title='Contact details'>
                    {input('email', 'Email', { type: 'email' })}
                    <TextAreaField
                        label='Address'
                        rows={2}
                        value={form.address}
                        error={errors.address}
                        onChange={(e) => set('address', e.target.value)}
                    />
                    <Field label='Phone numbers' hint='The first number is the main one.' error={errors.phones}>
                        <div className='flex flex-col gap-2'>
                            {form.phones.map((p, i) => (
                                <div key={i} className='grid gap-2 sm:grid-cols-[1fr_1fr_auto]'>
                                    <TextField
                                        aria-label={`Phone ${i + 1} display`}
                                        placeholder='020 1234 5678'
                                        value={p.display}
                                        onChange={(e) =>
                                            set(
                                                'phones',
                                                form.phones.map((x, j) =>
                                                    j === i ? { ...x, display: e.target.value } : x
                                                )
                                            )
                                        }
                                    />
                                    <TextField
                                        aria-label={`Phone ${i + 1} link`}
                                        placeholder='tel:+442012345678'
                                        value={p.href}
                                        onChange={(e) =>
                                            set(
                                                'phones',
                                                form.phones.map((x, j) =>
                                                    j === i ? { ...x, href: e.target.value } : x
                                                )
                                            )
                                        }
                                    />
                                    <Button
                                        size='dashIcon'
                                        variant='ghost'
                                        aria-label='Remove phone'
                                        onClick={() =>
                                            set(
                                                'phones',
                                                form.phones.filter((_, j) => j !== i)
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
                                onClick={() => set('phones', [...form.phones, { display: '', href: 'tel:' }])}>
                                <Plus className='size-4' /> Add phone
                            </Button>
                        </div>
                    </Field>
                    <div className='grid gap-4 sm:grid-cols-3'>
                        {input('waDisplay', 'WhatsApp (display)')}
                        {input('waNumber', 'WhatsApp number', { hint: 'Digits only, with country code' })}
                        {input('waHref', 'WhatsApp link', { hint: 'https://wa.me/...' })}
                    </div>
                    <StringListField
                        label='Business hours'
                        value={form.businessHours}
                        onChange={(v) => set('businessHours', v)}
                        addLabel='Add line'
                    />
                    {input('companyRegistration', 'Company registration line (footer)')}
                    {input('developer', 'Developer credit (footer)')}
                </Section>

                <Section title='Social links'>
                    <Field error={errors.socials}>
                        <div className='flex flex-col gap-2'>
                            {form.socials.map((s, i) => (
                                <div key={i} className='grid gap-2 sm:grid-cols-[9rem_1fr_auto]'>
                                    <TextField
                                        aria-label='Network'
                                        placeholder='facebook'
                                        value={s.network}
                                        onChange={(e) =>
                                            set(
                                                'socials',
                                                form.socials.map((x, j) =>
                                                    j === i ? { ...x, network: e.target.value } : x
                                                )
                                            )
                                        }
                                    />
                                    <TextField
                                        aria-label='URL'
                                        placeholder='https://...'
                                        value={s.url}
                                        onChange={(e) =>
                                            set(
                                                'socials',
                                                form.socials.map((x, j) =>
                                                    j === i ? { ...x, url: e.target.value } : x
                                                )
                                            )
                                        }
                                    />
                                    <Button
                                        size='dashIcon'
                                        variant='ghost'
                                        aria-label='Remove'
                                        onClick={() =>
                                            set(
                                                'socials',
                                                form.socials.filter((_, j) => j !== i)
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
                                onClick={() => set('socials', [...form.socials, { network: '', url: '' }])}>
                                <Plus className='size-4' /> Add network
                            </Button>
                        </div>
                    </Field>
                    {input('youtubeShorts', 'YouTube channel / shorts link')}
                </Section>

                <Section title='Google reviews summary' description='Shown in the Home page reviews card.'>
                    <div className='grid gap-4 sm:grid-cols-2'>
                        {input('grRating', 'Rating', { hint: 'e.g. 4.9' })}
                        {input('grCount', 'Review count', { hint: 'e.g. 250+ reviews' })}
                    </div>
                    {input('grName', 'Business name')}
                    {input('grUrl', 'Google reviews link', { error: errors['googleReviews.url'] })}
                    {input('grLabel', '"Write a review" button label')}
                    <ImageField label='Profile picture' value={form.grAvatar} onChange={(v) => set('grAvatar', v)} />
                </Section>
            </div>
        </>
    );
}
