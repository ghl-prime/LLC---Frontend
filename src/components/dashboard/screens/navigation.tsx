'use client';

import { useEffect, useState } from 'react';

import { ArrowDown, ArrowUp, Plus, Save, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { useAuth } from '@/lib/admin-api/auth';
import { ApiError, api, errorMessage } from '@/lib/admin-api/client';
import type { NavItem, NavMenu } from '@/lib/admin-api/types';
import { useQuery } from '@/lib/admin-api/use-query';

import { useConfirm } from '../confirm';
import { Modal } from '../drawer';
import { CheckField, Field, TextAreaField, TextField } from '../fields';
import { Card, CardHeader, EmptyState, ErrorState, ListSkeleton, PageHeader, Spinner, Tabs } from '../ui';

interface MenuForm {
    label: string;
    items: NavItem[];
    columns: { title: string; items: NavItem[] }[];
    ctas: { key: string; label: string; href: string }[];
    extras: string;
}

const fromMenu = (m: NavMenu): MenuForm => ({
    label: m.label ?? '',
    items: m.items ?? [],
    columns: m.columns ?? [],
    ctas: m.ctas ?? [],
    extras: JSON.stringify(m.extras ?? {}, null, 2)
});

function ItemsEditor({
    items,
    onChange,
    label
}: Readonly<{ items: NavItem[]; onChange: (items: NavItem[]) => void; label: string }>) {
    const update = (i: number, patch: Partial<NavItem>) =>
        onChange(items.map((it, j) => (j === i ? { ...it, ...patch } : it)));
    const move = (i: number, dir: -1 | 1) => {
        const next = [...items];
        const t = i + dir;
        if (t < 0 || t >= next.length) return;
        [next[i], next[t]] = [next[t] as NavItem, next[i] as NavItem];
        onChange(next);
    };
    return (
        <div className='flex flex-col gap-2'>
            {items.map((item, i) => (
                <div
                    key={i}
                    className='grid gap-2 rounded-lg border border-dash-line p-2.5 md:grid-cols-[1fr_1.5fr_auto_auto]'>
                    <TextField
                        aria-label={`${label} ${i + 1} label`}
                        placeholder='Label'
                        value={item.label}
                        onChange={(e) => update(i, { label: e.target.value })}
                    />
                    <TextField
                        aria-label={`${label} ${i + 1} link`}
                        placeholder='/path, https://..., mailto:...'
                        value={item.href}
                        onChange={(e) => update(i, { href: e.target.value })}
                    />
                    <div className='flex items-center'>
                        <CheckField
                            label='External'
                            checked={!!item.external}
                            onChange={(v) => update(i, { external: v || undefined })}
                        />
                    </div>
                    <div className='flex items-center'>
                        <Button size='dashIcon' variant='ghost' aria-label='Move up' onClick={() => move(i, -1)}>
                            <ArrowUp className='size-4' />
                        </Button>
                        <Button size='dashIcon' variant='ghost' aria-label='Move down' onClick={() => move(i, 1)}>
                            <ArrowDown className='size-4' />
                        </Button>
                        <Button
                            size='dashIcon'
                            variant='ghost'
                            aria-label='Remove'
                            className='hover:bg-crimson-soft hover:text-crimson'
                            onClick={() => onChange(items.filter((_, j) => j !== i))}>
                            <Trash2 className='size-4' />
                        </Button>
                    </div>
                </div>
            ))}
            <Button
                size='dash'
                variant='outline'
                className='self-start'
                onClick={() => onChange([...items, { label: '', href: '/' }])}>
                <Plus className='size-4' /> Add link
            </Button>
        </div>
    );
}

export default function NavigationScreen() {
    const { can } = useAuth();
    const confirm = useConfirm();
    const { data, loading, error, refetch } = useQuery<NavMenu[]>('/admin/navigation');
    const [key, setKey] = useState('');
    const [form, setForm] = useState<MenuForm | null>(null);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [saving, setSaving] = useState(false);
    const [creating, setCreating] = useState<string | null>(null);

    useEffect(() => {
        if (!data?.length) return;
        const active = data.find((m) => m.key === key) ?? data[0];
        if (active) {
            setKey(active.key);
            setForm(fromMenu(active));
            setErrors({});
        }
    }, [data, key]);

    const save = async () => {
        if (!form) return;
        let extras: Record<string, unknown> = {};
        try {
            const parsed = JSON.parse(form.extras || '{}') as unknown;
            if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed))
                throw new Error('Must be an object');
            extras = parsed as Record<string, unknown>;
        } catch {
            setErrors({ extras: 'Extras must be a valid JSON object' });
            toast.error('Fix the extras JSON first');
            return;
        }
        setSaving(true);
        setErrors({});
        try {
            await api.put(`/admin/navigation/${key}`, {
                label: form.label,
                items: form.items.filter((i) => i.label.trim() && i.href.trim()),
                columns: form.columns
                    .map((c) => ({ title: c.title, items: c.items.filter((i) => i.label.trim() && i.href.trim()) }))
                    .filter((c) => c.title.trim()),
                ctas: form.ctas.filter((c) => c.key.trim() && c.label.trim() && c.href.trim()),
                extras
            });
            toast.success('Menu saved');
            refetch();
        } catch (e) {
            if (e instanceof ApiError) setErrors(e.fieldErrors);
            toast.error(errorMessage(e));
        } finally {
            setSaving(false);
        }
    };

    const createMenu = async () => {
        if (!creating?.trim()) return;
        try {
            const newKey = creating.trim().toLowerCase();
            await api.put(`/admin/navigation/${newKey}`, { label: newKey });
            toast.success('Menu created');
            setCreating(null);
            setKey(newKey);
            refetch();
        } catch (e) {
            toast.error(errorMessage(e));
        }
    };

    const remove = async () => {
        if (
            !(await confirm({
                title: `Delete the "${key}" menu?`,
                description: 'The website falls back to its built-in links for this menu.',
                danger: true
            }))
        )
            return;
        try {
            await api.delete(`/admin/navigation/${key}`);
            toast.success('Menu deleted');
            setKey('');
            refetch();
        } catch (e) {
            toast.error(errorMessage(e));
        }
    };

    return (
        <>
            <PageHeader
                title='Navigation'
                subtitle='Header, mobile and footer menus. Links keep the order you set here.'
                actions={
                    <>
                        <Button size='dash' variant='outline' onClick={() => setCreating('')}>
                            <Plus className='size-4' /> New menu
                        </Button>
                        {can('admin') && form ? (
                            <Button size='dash' variant='dangerSoft' onClick={() => void remove()}>
                                <Trash2 className='size-4' /> Delete menu
                            </Button>
                        ) : null}
                        <Button size='dash' variant='navy' disabled={saving || !form} onClick={() => void save()}>
                            {saving ? <Spinner className='size-4 text-white' /> : <Save className='size-4' />}
                            Save menu
                        </Button>
                    </>
                }
            />
            {error ? (
                <ErrorState message={error.message} onRetry={refetch} />
            ) : loading && !data ? (
                <ListSkeleton rows={4} />
            ) : !data?.length || !form ? (
                <EmptyState
                    title='No menus yet'
                    description='Create the first menu (header, mobile-extra or footer).'
                />
            ) : (
                <>
                    <Tabs
                        value={key}
                        onChange={setKey}
                        items={data.map((m) => ({ value: m.key, label: m.label || m.key }))}
                        className='mb-4'
                    />
                    <div className='flex flex-col gap-6'>
                        <Card>
                            <CardHeader title='Menu' description={`Key: ${key}`} />
                            <div className='grid gap-4 p-5'>
                                <TextField
                                    label='Label'
                                    value={form.label}
                                    error={errors.label}
                                    onChange={(e) => setForm({ ...form, label: e.target.value })}
                                />
                                <Field label='Links' error={errors.items}>
                                    <ItemsEditor
                                        label='Link'
                                        items={form.items}
                                        onChange={(items) => setForm({ ...form, items })}
                                    />
                                </Field>
                            </div>
                        </Card>

                        <Card>
                            <CardHeader
                                title='Columns'
                                description='Grouped link lists (used by the footer).'
                                actions={
                                    <Button
                                        size='dash'
                                        variant='outline'
                                        onClick={() =>
                                            setForm({ ...form, columns: [...form.columns, { title: '', items: [] }] })
                                        }>
                                        <Plus className='size-4' /> Add column
                                    </Button>
                                }
                            />
                            <div className='grid gap-4 p-5'>
                                {form.columns.length === 0 ? (
                                    <p className='type-small text-ink-muted'>No columns.</p>
                                ) : null}
                                {form.columns.map((col, ci) => (
                                    <div key={ci} className='rounded-xl border border-dash-line p-4'>
                                        <div className='mb-3 flex items-end gap-2'>
                                            <TextField
                                                wrapperClassName='flex-1'
                                                label={`Column ${ci + 1} title`}
                                                value={col.title}
                                                onChange={(e) =>
                                                    setForm({
                                                        ...form,
                                                        columns: form.columns.map((c, j) =>
                                                            j === ci ? { ...c, title: e.target.value } : c
                                                        )
                                                    })
                                                }
                                            />
                                            <Button
                                                size='dashIcon'
                                                variant='dangerSoft'
                                                aria-label='Remove column'
                                                onClick={() =>
                                                    setForm({
                                                        ...form,
                                                        columns: form.columns.filter((_, j) => j !== ci)
                                                    })
                                                }>
                                                <Trash2 className='size-4' />
                                            </Button>
                                        </div>
                                        <ItemsEditor
                                            label={`Column ${ci + 1} link`}
                                            items={col.items}
                                            onChange={(items) =>
                                                setForm({
                                                    ...form,
                                                    columns: form.columns.map((c, j) =>
                                                        j === ci ? { ...c, items } : c
                                                    )
                                                })
                                            }
                                        />
                                    </div>
                                ))}
                            </div>
                        </Card>

                        <Card>
                            <CardHeader
                                title='Call-to-action buttons'
                                actions={
                                    <Button
                                        size='dash'
                                        variant='outline'
                                        onClick={() =>
                                            setForm({
                                                ...form,
                                                ctas: [...form.ctas, { key: '', label: '', href: '/' }]
                                            })
                                        }>
                                        <Plus className='size-4' /> Add button
                                    </Button>
                                }
                            />
                            <div className='grid gap-2 p-5'>
                                {form.ctas.length === 0 ? (
                                    <p className='type-small text-ink-muted'>No buttons.</p>
                                ) : null}
                                {form.ctas.map((c, i) => (
                                    <div key={i} className='grid gap-2 md:grid-cols-[1fr_1fr_1.5fr_auto]'>
                                        {(['key', 'label', 'href'] as const).map((f) => (
                                            <TextField
                                                key={f}
                                                aria-label={`Button ${i + 1} ${f}`}
                                                placeholder={f}
                                                value={c[f]}
                                                onChange={(e) =>
                                                    setForm({
                                                        ...form,
                                                        ctas: form.ctas.map((x, j) =>
                                                            j === i ? { ...x, [f]: e.target.value } : x
                                                        )
                                                    })
                                                }
                                            />
                                        ))}
                                        <Button
                                            size='dashIcon'
                                            variant='ghost'
                                            aria-label='Remove button'
                                            onClick={() =>
                                                setForm({ ...form, ctas: form.ctas.filter((_, j) => j !== i) })
                                            }>
                                            <Trash2 className='size-4' />
                                        </Button>
                                    </div>
                                ))}
                            </div>
                        </Card>

                        <Card>
                            <CardHeader
                                title='Extras'
                                description='Free-form copy that belongs with the menu (footer text, copyright ...) as JSON.'
                            />
                            <div className='p-5'>
                                <TextAreaField
                                    aria-label='Extras JSON'
                                    rows={8}
                                    spellCheck={false}
                                    className='font-mono text-xs'
                                    value={form.extras}
                                    error={errors.extras}
                                    onChange={(e) => setForm({ ...form, extras: e.target.value })}
                                />
                            </div>
                        </Card>
                    </div>
                </>
            )}

            <Modal
                open={creating !== null}
                onClose={() => setCreating(null)}
                title='New menu'
                description='Use a key such as header, mobile-extra or footer.'
                footer={
                    <>
                        <Button size='dash' variant='outline' onClick={() => setCreating(null)}>
                            Cancel
                        </Button>
                        <Button size='dash' variant='navy' onClick={() => void createMenu()}>
                            Create
                        </Button>
                    </>
                }>
                <TextField
                    label='Menu key'
                    value={creating ?? ''}
                    autoFocus
                    onChange={(e) => setCreating(e.target.value)}
                />
            </Modal>
        </>
    );
}
