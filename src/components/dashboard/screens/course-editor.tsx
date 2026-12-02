'use client';

import { useEffect, useMemo, useState } from 'react';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { ArrowDown, ArrowUp, ExternalLink, Plus, Save, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { ApiError, api, errorMessage } from '@/lib/admin-api/client';
import type { Course, CourseBlock, CourseCategory, CourseTab, Fact } from '@/lib/admin-api/types';
import { useQuery } from '@/lib/admin-api/use-query';

import { useConfirm } from '../confirm';
import { Field, Section, SelectField, StringListField, SwitchField, TextAreaField, TextField } from '../fields';
import { ImageField } from '../media/media-picker';
import { SeoBlock, cleanSeo, slugify } from '../seo-block';
import { BackLink, ErrorState, PageHeader, Spinner } from '../ui';

interface Form {
    title: string;
    slug: string;
    directoryTitle: string;
    category: string;
    level: string;
    duration: string;
    description: string;
    imageSrc: string;
    imageAlt: string;
    heroSrc: string;
    heroAlt: string;
    isPublished: boolean;
    inDirectory: boolean;
    directoryOrder: string;
    featured: boolean;
    featuredOrder: string;
    liveUrl: string;
    facts: Fact[];
    fees: Fact[];
    highlights: string[];
    curriculum: { title: string; description: string }[];
    tabs: CourseTab[];
    seo: NonNullable<Course['seo']>;
}

const EMPTY: Form = {
    title: '',
    slug: '',
    directoryTitle: '',
    category: '',
    level: '',
    duration: '',
    description: '',
    imageSrc: '',
    imageAlt: '',
    heroSrc: '',
    heroAlt: '',
    isPublished: true,
    inDirectory: true,
    directoryOrder: '',
    featured: false,
    featuredOrder: '',
    liveUrl: '',
    facts: [],
    fees: [],
    highlights: [],
    curriculum: [],
    tabs: [],
    seo: { robotsIndex: true }
};

const fromCourse = (c: Course): Form => ({
    title: c.title,
    slug: c.slug,
    directoryTitle: c.directoryTitle ?? '',
    category: c.category,
    level: c.level ?? '',
    duration: c.duration ?? '',
    description: c.description ?? '',
    imageSrc: c.image?.src ?? '',
    imageAlt: c.image?.alt ?? '',
    heroSrc: c.heroImage?.src ?? '',
    heroAlt: c.heroImage?.alt ?? '',
    isPublished: c.isPublished,
    inDirectory: c.directoryOrder !== null && c.directoryOrder !== undefined,
    directoryOrder: c.directoryOrder?.toString() ?? '',
    featured: c.featuredOrder !== null && c.featuredOrder !== undefined,
    featuredOrder: c.featuredOrder?.toString() ?? '',
    liveUrl: c.liveUrl ?? '',
    facts: c.facts ?? [],
    fees: c.fees ?? [],
    highlights: c.highlights ?? [],
    curriculum: (c.curriculum ?? []).map((m) => ({ title: m.title, description: m.description ?? '' })),
    tabs: c.tabs ?? [],
    seo: { robotsIndex: true, ...c.seo }
});

const toPayload = (f: Form) => {
    const optional = (value: string) => (value.trim() ? value.trim() : undefined);
    const num = (value: string) =>
        value.trim() === '' || Number.isNaN(Number(value)) ? 0 : Math.max(0, Math.round(Number(value)));
    return {
        title: f.title.trim(),
        slug: f.slug.trim(),
        directoryTitle: optional(f.directoryTitle),
        category: f.category,
        level: optional(f.level),
        duration: optional(f.duration),
        description: optional(f.description),
        image: f.imageSrc.trim() ? { src: f.imageSrc.trim(), alt: f.imageAlt } : null,
        heroImage: f.heroSrc.trim() ? { src: f.heroSrc.trim(), alt: f.heroAlt } : null,
        isPublished: f.isPublished,
        directoryOrder: f.inDirectory ? num(f.directoryOrder) : null,
        featuredOrder: f.featured ? num(f.featuredOrder) : null,
        liveUrl: optional(f.liveUrl),
        facts: f.facts.filter((x) => x.label.trim()),
        fees: f.fees.filter((x) => x.label.trim()),
        highlights: f.highlights.map((h) => h.trim()).filter(Boolean),
        curriculum: f.curriculum
            .filter((m) => m.title.trim())
            .map((m) => ({
                title: m.title.trim(),
                ...(m.description.trim() ? { description: m.description.trim() } : {})
            })),
        tabs: f.tabs.filter((t) => t.label.trim()),
        seo: cleanSeo(f.seo)
    };
};

function FactsEditor({
    label,
    hint,
    rows,
    onChange
}: Readonly<{ label: string; hint?: string; rows: Fact[]; onChange: (rows: Fact[]) => void }>) {
    return (
        <Field label={label} hint={hint}>
            <div className='flex flex-col gap-2'>
                {rows.map((row, index) => (
                    <div key={index} className='grid gap-2 sm:grid-cols-[1fr_2fr_auto]'>
                        <TextField
                            aria-label='Label'
                            placeholder='Label'
                            value={row.label}
                            onChange={(e) =>
                                onChange(rows.map((r, i) => (i === index ? { ...r, label: e.target.value } : r)))
                            }
                        />
                        <TextField
                            aria-label='Value'
                            placeholder='Value'
                            value={row.value}
                            onChange={(e) =>
                                onChange(rows.map((r, i) => (i === index ? { ...r, value: e.target.value } : r)))
                            }
                        />
                        <Button
                            size='dashIcon'
                            variant='ghost'
                            aria-label='Remove row'
                            onClick={() => onChange(rows.filter((_, i) => i !== index))}>
                            <Trash2 className='size-4' />
                        </Button>
                    </div>
                ))}
                <Button
                    size='dash'
                    variant='outline'
                    className='self-start'
                    onClick={() => onChange([...rows, { label: '', value: '' }])}>
                    <Plus className='size-4' /> Add row
                </Button>
            </div>
        </Field>
    );
}

const BLOCK_TYPES: { value: CourseBlock['type']; label: string }[] = [
    { value: 'heading', label: 'Heading' },
    { value: 'text', label: 'Text' },
    { value: 'accordion', label: 'Accordion' },
    { value: 'chip', label: 'Chip' }
];

const newBlock = (type: CourseBlock['type']): CourseBlock =>
    type === 'heading'
        ? { type, text: '' }
        : type === 'text'
          ? { type, content: '' }
          : type === 'accordion'
            ? { type, title: '', content: '' }
            : { type, text: '' };

function BlockEditor({
    block,
    onChange,
    onRemove
}: Readonly<{ block: CourseBlock; onChange: (b: CourseBlock) => void; onRemove: () => void }>) {
    return (
        <div className='rounded-lg border border-dash-line bg-dash-bg p-3'>
            <div className='mb-2 flex items-center gap-2'>
                <select
                    aria-label='Block type'
                    value={block.type}
                    onChange={(e) => onChange(newBlock(e.target.value as CourseBlock['type']))}
                    className='h-8 rounded-md border border-line bg-surface px-2 text-sm'>
                    {BLOCK_TYPES.map((t) => (
                        <option key={t.value} value={t.value}>
                            {t.label}
                        </option>
                    ))}
                </select>
                <Button
                    size='dashIcon'
                    variant='ghost'
                    className='ml-auto size-8'
                    aria-label='Remove block'
                    onClick={onRemove}>
                    <Trash2 className='size-4' />
                </Button>
            </div>
            {block.type === 'heading' || block.type === 'chip' ? (
                <TextField
                    aria-label='Text'
                    placeholder='Text'
                    value={block.text}
                    onChange={(e) => onChange({ ...block, text: e.target.value })}
                />
            ) : null}
            {block.type === 'text' ? (
                <TextAreaField
                    aria-label='Content'
                    rows={5}
                    value={block.content}
                    hint='Supports "- " bullet lists, **bold** and [links](https://...).'
                    onChange={(e) => onChange({ ...block, content: e.target.value })}
                />
            ) : null}
            {block.type === 'accordion' ? (
                <div className='flex flex-col gap-2'>
                    <TextField
                        aria-label='Accordion title'
                        placeholder='Title'
                        value={block.title}
                        onChange={(e) => onChange({ ...block, title: e.target.value })}
                    />
                    <TextAreaField
                        aria-label='Accordion content'
                        rows={4}
                        value={block.content}
                        onChange={(e) => onChange({ ...block, content: e.target.value })}
                    />
                </div>
            ) : null}
        </div>
    );
}

function TabsEditor({ tabs, onChange }: Readonly<{ tabs: CourseTab[]; onChange: (tabs: CourseTab[]) => void }>) {
    const setTab = (index: number, tab: CourseTab) => onChange(tabs.map((t, i) => (i === index ? tab : t)));
    const move = (index: number, dir: -1 | 1) => {
        const next = [...tabs];
        const target = index + dir;
        if (target < 0 || target >= next.length) return;
        [next[index], next[target]] = [next[target] as CourseTab, next[index] as CourseTab];
        onChange(next);
    };
    return (
        <div className='flex flex-col gap-4'>
            {tabs.map((tab, ti) => (
                <div key={ti} className='rounded-xl border border-dash-line p-4'>
                    <div className='mb-3 flex items-end gap-2'>
                        <TextField
                            wrapperClassName='flex-1'
                            label={`Tab ${ti + 1} label`}
                            value={tab.label}
                            onChange={(e) => setTab(ti, { ...tab, label: e.target.value })}
                        />
                        <Button size='dashIcon' variant='ghost' aria-label='Move tab up' onClick={() => move(ti, -1)}>
                            <ArrowUp className='size-4' />
                        </Button>
                        <Button size='dashIcon' variant='ghost' aria-label='Move tab down' onClick={() => move(ti, 1)}>
                            <ArrowDown className='size-4' />
                        </Button>
                        <Button
                            size='dashIcon'
                            variant='dangerSoft'
                            aria-label='Remove tab'
                            onClick={() => onChange(tabs.filter((_, i) => i !== ti))}>
                            <Trash2 className='size-4' />
                        </Button>
                    </div>
                    <div className='flex flex-col gap-3'>
                        {tab.sections.map((blocks, si) => (
                            <div key={si} className='rounded-lg border border-dashed border-dash-line p-3'>
                                <div className='mb-2 flex items-center justify-between'>
                                    <span className='text-xs font-medium text-ink-muted uppercase'>
                                        Section {si + 1}
                                    </span>
                                    <Button
                                        size='dash'
                                        variant='ghost'
                                        onClick={() =>
                                            setTab(ti, { ...tab, sections: tab.sections.filter((_, i) => i !== si) })
                                        }>
                                        Remove section
                                    </Button>
                                </div>
                                <div className='flex flex-col gap-2'>
                                    {blocks.map((block, bi) => (
                                        <BlockEditor
                                            key={bi}
                                            block={block}
                                            onChange={(b) =>
                                                setTab(ti, {
                                                    ...tab,
                                                    sections: tab.sections.map((s, i) =>
                                                        i === si ? s.map((x, j) => (j === bi ? b : x)) : s
                                                    )
                                                })
                                            }
                                            onRemove={() =>
                                                setTab(ti, {
                                                    ...tab,
                                                    sections: tab.sections.map((s, i) =>
                                                        i === si ? s.filter((_, j) => j !== bi) : s
                                                    )
                                                })
                                            }
                                        />
                                    ))}
                                    <Button
                                        size='dash'
                                        variant='outline'
                                        className='self-start'
                                        onClick={() =>
                                            setTab(ti, {
                                                ...tab,
                                                sections: tab.sections.map((s, i) =>
                                                    i === si ? [...s, newBlock('text')] : s
                                                )
                                            })
                                        }>
                                        <Plus className='size-4' /> Add block
                                    </Button>
                                </div>
                            </div>
                        ))}
                        <Button
                            size='dash'
                            variant='outline'
                            className='self-start'
                            onClick={() => setTab(ti, { ...tab, sections: [...tab.sections, [newBlock('text')]] })}>
                            <Plus className='size-4' /> Add section
                        </Button>
                    </div>
                </div>
            ))}
            <Button
                size='dash'
                variant='outline'
                className='self-start'
                onClick={() => onChange([...tabs, { label: '', sections: [[newBlock('text')]] }])}>
                <Plus className='size-4' /> Add tab
            </Button>
        </div>
    );
}

export default function CourseEditor({ id }: Readonly<{ id: string }>) {
    const isNew = id === 'new';
    const router = useRouter();
    const confirm = useConfirm();
    const course = useQuery<Course>(isNew ? null : `/admin/courses/${id}`);
    const categories = useQuery<CourseCategory[]>('/admin/course-categories');
    const levels = useQuery<{ levels: { level: string }[] }>('/admin/courses/meta');
    const [form, setForm] = useState<Form>(EMPTY);
    const [slugTouched, setSlugTouched] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (course.data) setForm(fromCourse(course.data));
    }, [course.data]);

    const set = <K extends keyof Form>(key: K, value: Form[K]) => setForm((f) => ({ ...f, [key]: value }));
    const categoryOptions = useMemo(() => {
        const names = (categories.data ?? []).map((c) => c.name);
        if (form.category && !names.includes(form.category)) names.push(form.category);
        return [{ value: '', label: 'Select a category' }, ...names.map((n) => ({ value: n, label: n }))];
    }, [categories.data, form.category]);

    const save = async () => {
        const next: Record<string, string> = {};
        if (!form.title.trim()) next.title = 'Enter a title';
        if (!form.slug.trim()) next.slug = 'Enter a slug';
        if (!form.category) next.category = 'Choose a category';
        setErrors(next);
        if (Object.keys(next).length) {
            toast.error('Please fix the highlighted fields');
            return;
        }
        setSaving(true);
        try {
            const result = isNew
                ? await api.post<Course>('/admin/courses', toPayload(form))
                : await api.patch<Course>(`/admin/courses/${id}`, toPayload(form));
            toast.success(isNew ? 'Course created' : 'Course saved');
            if (isNew) router.replace(`/dashboard/courses/${result.data._id}`);
            else {
                setForm(fromCourse(result.data));
                course.setData(() => result.data);
            }
        } catch (error) {
            if (error instanceof ApiError) setErrors(error.fieldErrors);
            toast.error(errorMessage(error));
        } finally {
            setSaving(false);
        }
    };

    const remove = async () => {
        if (!(await confirm({ title: `Delete "${form.title}"?`, description: 'This cannot be undone.', danger: true })))
            return;
        try {
            await api.delete(`/admin/courses/${id}`);
            toast.success('Course deleted');
            router.replace('/dashboard/courses');
        } catch (error) {
            toast.error(errorMessage(error));
        }
    };

    if (!isNew && course.error) return <ErrorState message={course.error.message} onRetry={course.refetch} />;
    if (!isNew && !course.data) {
        return (
            <div className='flex justify-center py-20'>
                <Spinner className='size-8' />
            </div>
        );
    }

    return (
        <>
            <BackLink href='/dashboard/courses'>Back to courses</BackLink>
            <PageHeader
                title={isNew ? 'New course' : form.title || 'Edit course'}
                subtitle={isNew ? 'Create a course page for the website.' : `/course/${form.slug}`}
                actions={
                    <>
                        {!isNew ? (
                            <>
                                <Button asChild size='dash' variant='outline'>
                                    <a href={`/course/${form.slug}`} target='_blank' rel='noreferrer'>
                                        <ExternalLink className='size-4' /> View live
                                    </a>
                                </Button>
                                <Button size='dash' variant='dangerSoft' onClick={() => void remove()}>
                                    <Trash2 className='size-4' /> Delete
                                </Button>
                            </>
                        ) : null}
                        <Button asChild size='dash' variant='outline'>
                            <Link href='/dashboard/courses'>Cancel</Link>
                        </Button>
                        <Button size='dash' variant='navy' disabled={saving} onClick={() => void save()}>
                            {saving ? <Spinner className='size-4 text-white' /> : <Save className='size-4' />}
                            {isNew ? 'Create course' : 'Save changes'}
                        </Button>
                    </>
                }
            />

            <div className='grid gap-6 xl:grid-cols-[1fr_22rem]'>
                <div className='flex min-w-0 flex-col gap-6'>
                    <Section title='Basics'>
                        <TextField
                            label='Title'
                            required
                            value={form.title}
                            error={errors.title}
                            onChange={(e) => {
                                set('title', e.target.value);
                                if (isNew && !slugTouched) set('slug', slugify(e.target.value));
                            }}
                        />
                        <div className='grid gap-4 sm:grid-cols-2'>
                            <TextField
                                label='Slug'
                                required
                                value={form.slug}
                                error={errors.slug}
                                hint={`Web address: /course/${form.slug || 'slug'}`}
                                onChange={(e) => {
                                    setSlugTouched(true);
                                    set('slug', e.target.value);
                                }}
                            />
                            <TextField
                                label='Directory title'
                                value={form.directoryTitle}
                                error={errors.directoryTitle}
                                hint='Shorter label for the Courses directory (optional).'
                                onChange={(e) => set('directoryTitle', e.target.value)}
                            />
                            <SelectField
                                label='Category'
                                required
                                value={form.category}
                                error={errors.category}
                                options={categoryOptions}
                                onChange={(e) => set('category', e.target.value)}
                            />
                            <TextField
                                label='Level'
                                list='course-levels'
                                value={form.level}
                                error={errors.level}
                                hint='e.g. Undergraduate - BSc (Hons)'
                                onChange={(e) => set('level', e.target.value)}
                            />
                            <datalist id='course-levels'>
                                {(levels.data?.levels ?? []).map((l) => (
                                    <option key={l.level} value={l.level} />
                                ))}
                            </datalist>
                            <TextField
                                label='Duration'
                                value={form.duration}
                                error={errors.duration}
                                onChange={(e) => set('duration', e.target.value)}
                            />
                            <TextField
                                label='Old website URL'
                                value={form.liveUrl}
                                error={errors.liveUrl}
                                hint='For redirect mapping (optional).'
                                onChange={(e) => set('liveUrl', e.target.value)}
                            />
                        </div>
                        <TextAreaField
                            label='Summary'
                            rows={4}
                            value={form.description}
                            error={errors.description}
                            hint='Shown on course cards and in search results.'
                            onChange={(e) => set('description', e.target.value)}
                        />
                    </Section>

                    <Section title='Images'>
                        <ImageField
                            label='Featured image'
                            value={form.imageSrc}
                            alt={form.imageAlt}
                            onChange={(v) => set('imageSrc', v)}
                            onAltChange={(v) => set('imageAlt', v)}
                            error={errors['image.src']}
                        />
                        <ImageField
                            label='Hero image'
                            value={form.heroSrc}
                            alt={form.heroAlt}
                            onChange={(v) => set('heroSrc', v)}
                            onAltChange={(v) => set('heroAlt', v)}
                            error={errors['heroImage.src']}
                        />
                    </Section>

                    <Section
                        title='Quick facts and fees'
                        description='Rows of the "Quick facts" table and the tuition fee cards.'>
                        <FactsEditor label='Quick facts' rows={form.facts} onChange={(v) => set('facts', v)} />
                        <FactsEditor label='Fees' rows={form.fees} onChange={(v) => set('fees', v)} />
                    </Section>

                    <Section title='Highlights and curriculum'>
                        <StringListField
                            label='Highlights'
                            value={form.highlights}
                            onChange={(v) => set('highlights', v)}
                            addLabel='Add highlight'
                        />
                        <Field label='Curriculum modules'>
                            <div className='flex flex-col gap-3'>
                                {form.curriculum.map((m, i) => (
                                    <div key={i} className='grid gap-2 rounded-lg border border-dash-line p-3'>
                                        <div className='flex gap-2'>
                                            <TextField
                                                wrapperClassName='flex-1'
                                                aria-label='Module title'
                                                placeholder='Module title'
                                                value={m.title}
                                                onChange={(e) =>
                                                    set(
                                                        'curriculum',
                                                        form.curriculum.map((x, j) =>
                                                            j === i ? { ...x, title: e.target.value } : x
                                                        )
                                                    )
                                                }
                                            />
                                            <Button
                                                size='dashIcon'
                                                variant='ghost'
                                                aria-label='Remove module'
                                                onClick={() =>
                                                    set(
                                                        'curriculum',
                                                        form.curriculum.filter((_, j) => j !== i)
                                                    )
                                                }>
                                                <Trash2 className='size-4' />
                                            </Button>
                                        </div>
                                        <TextAreaField
                                            aria-label='Module description'
                                            rows={2}
                                            placeholder='Description (optional)'
                                            value={m.description}
                                            onChange={(e) =>
                                                set(
                                                    'curriculum',
                                                    form.curriculum.map((x, j) =>
                                                        j === i ? { ...x, description: e.target.value } : x
                                                    )
                                                )
                                            }
                                        />
                                    </div>
                                ))}
                                <Button
                                    size='dash'
                                    variant='outline'
                                    className='self-start'
                                    onClick={() =>
                                        set('curriculum', [...form.curriculum, { title: '', description: '' }])
                                    }>
                                    <Plus className='size-4' /> Add module
                                </Button>
                            </div>
                        </Field>
                    </Section>

                    <Section
                        title='Content tabs'
                        description='The tabs on the course page (Overview, Entry requirements, ...). Each tab holds sections of blocks.'>
                        <TabsEditor tabs={form.tabs} onChange={(v) => set('tabs', v)} />
                    </Section>
                </div>

                <div className='flex min-w-0 flex-col gap-6'>
                    <Section title='Publishing'>
                        <SwitchField
                            label='Published'
                            description='Hidden courses are not shown on the website.'
                            checked={form.isPublished}
                            onChange={(v) => set('isPublished', v)}
                        />
                        <SwitchField
                            label='Listed in the Courses directory'
                            checked={form.inDirectory}
                            onChange={(v) => set('inDirectory', v)}
                        />
                        {form.inDirectory ? (
                            <TextField
                                label='Directory position'
                                type='number'
                                min={0}
                                value={form.directoryOrder}
                                error={errors.directoryOrder}
                                onChange={(e) => set('directoryOrder', e.target.value)}
                            />
                        ) : null}
                        <SwitchField
                            label='Featured on the Home page'
                            checked={form.featured}
                            onChange={(v) => set('featured', v)}
                        />
                        {form.featured ? (
                            <TextField
                                label='Featured position'
                                type='number'
                                min={0}
                                value={form.featuredOrder}
                                error={errors.featuredOrder}
                                onChange={(e) => set('featuredOrder', e.target.value)}
                            />
                        ) : null}
                    </Section>
                    <SeoBlock
                        value={form.seo}
                        onChange={(v) => set('seo', v)}
                        fallbackTitle={`${form.title} | London Language Club`}
                        path={`/course/${form.slug}`}
                        errors={errors}
                    />
                </div>
            </div>
        </>
    );
}
