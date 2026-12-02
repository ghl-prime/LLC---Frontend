'use client';

import { useEffect, useState } from 'react';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { ExternalLink, Save, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { ApiError, api, errorMessage } from '@/lib/admin-api/client';
import type { BlogPost } from '@/lib/admin-api/types';
import { useQuery } from '@/lib/admin-api/use-query';

import { useConfirm } from '../confirm';
import { Section, SelectField, TagsField, TextAreaField, TextField } from '../fields';
import { ImageField } from '../media/media-picker';
import { RichTextEditor } from '../rich-text-editor';
import { SeoBlock, cleanSeo, slugify } from '../seo-block';
import { BackLink, ErrorState, PageHeader, PublishBadge, Spinner } from '../ui';

interface Form {
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    coverSrc: string;
    coverAlt: string;
    author: string;
    category: string;
    tags: string[];
    status: 'draft' | 'published';
    publishedAt: string;
    seo: NonNullable<BlogPost['seo']>;
}

const EMPTY: Form = {
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    coverSrc: '',
    coverAlt: '',
    author: 'LLC Team',
    category: '',
    tags: [],
    status: 'draft',
    publishedAt: '',
    seo: { robotsIndex: true }
};

/** `datetime-local` wants local time without a zone. */
const toLocalInput = (iso?: string | null) => {
    if (!iso) return '';
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return '';
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
};

const fromPost = (p: BlogPost): Form => ({
    title: p.title,
    slug: p.slug,
    excerpt: p.excerpt ?? '',
    content: p.content ?? '',
    coverSrc: p.coverImage?.src ?? '',
    coverAlt: p.coverImage?.alt ?? '',
    author: p.author ?? '',
    category: p.category ?? '',
    tags: p.tags ?? [],
    status: p.status,
    publishedAt: toLocalInput(p.publishedAt),
    seo: { robotsIndex: true, ...p.seo }
});

export default function BlogEditor({ id }: Readonly<{ id: string }>) {
    const isNew = id === 'new';
    const router = useRouter();
    const confirm = useConfirm();
    const post = useQuery<BlogPost>(isNew ? null : `/admin/blog/${id}`);
    const meta = useQuery<{ categories: { name: string }[]; authors: { name: string }[]; tags: { name: string }[] }>(
        '/admin/blog/meta'
    );
    const [form, setForm] = useState<Form>(EMPTY);
    const [slugTouched, setSlugTouched] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (post.data) setForm(fromPost(post.data));
    }, [post.data]);

    const set = <K extends keyof Form>(key: K, value: Form[K]) => setForm((f) => ({ ...f, [key]: value }));

    const save = async (status?: 'draft' | 'published') => {
        if (!form.title.trim()) {
            setErrors({ title: 'Enter a title' });
            toast.error('Please enter a title');
            return;
        }
        const nextStatus = status ?? form.status;
        const body = {
            title: form.title.trim(),
            ...(form.slug.trim() ? { slug: form.slug.trim() } : {}),
            excerpt: form.excerpt.trim(),
            content: form.content,
            coverImage: form.coverSrc.trim() ? { src: form.coverSrc.trim(), alt: form.coverAlt } : null,
            author: form.author.trim(),
            category: form.category.trim(),
            tags: form.tags,
            status: nextStatus,
            publishedAt: form.publishedAt
                ? new Date(form.publishedAt).toISOString()
                : nextStatus === 'published'
                  ? undefined
                  : null,
            seo: cleanSeo(form.seo)
        };
        setSaving(true);
        setErrors({});
        try {
            const result = isNew
                ? await api.post<BlogPost>('/admin/blog', body)
                : await api.patch<BlogPost>(`/admin/blog/${id}`, body);
            toast.success(
                isNew
                    ? 'Post created'
                    : nextStatus !== form.status
                      ? nextStatus === 'published'
                          ? 'Post published'
                          : 'Moved to drafts'
                      : 'Post saved'
            );
            if (isNew) router.replace(`/dashboard/blog/${result.data._id}`);
            else {
                setForm(fromPost(result.data));
                post.setData(() => result.data);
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
            await api.delete(`/admin/blog/${id}`);
            toast.success('Post deleted');
            router.replace('/dashboard/blog');
        } catch (error) {
            toast.error(errorMessage(error));
        }
    };

    if (!isNew && post.error) return <ErrorState message={post.error.message} onRetry={post.refetch} />;
    if (!isNew && !post.data) {
        return (
            <div className='flex justify-center py-20'>
                <Spinner className='size-8' />
            </div>
        );
    }

    return (
        <>
            <BackLink href='/dashboard/blog'>Back to blog</BackLink>
            <PageHeader
                title={isNew ? 'New post' : form.title || 'Edit post'}
                meta={!isNew ? <PublishBadge published={form.status === 'published'} /> : null}
                subtitle={isNew ? 'Write a new article.' : `/blog/${form.slug}`}
                actions={
                    <>
                        {!isNew ? (
                            <>
                                <Button asChild size='dash' variant='outline'>
                                    <a href={`/blog/${form.slug}`} target='_blank' rel='noreferrer'>
                                        <ExternalLink className='size-4' /> View
                                    </a>
                                </Button>
                                <Button size='dash' variant='dangerSoft' onClick={() => void remove()}>
                                    <Trash2 className='size-4' /> Delete
                                </Button>
                            </>
                        ) : null}
                        <Button asChild size='dash' variant='outline'>
                            <Link href='/dashboard/blog'>Cancel</Link>
                        </Button>
                        <Button size='dash' variant='outline' disabled={saving} onClick={() => void save('draft')}>
                            Save draft
                        </Button>
                        <Button size='dash' variant='navy' disabled={saving} onClick={() => void save('published')}>
                            {saving ? <Spinner className='size-4 text-white' /> : <Save className='size-4' />}
                            {form.status === 'published' && !isNew ? 'Update' : 'Publish'}
                        </Button>
                    </>
                }
            />
            <div className='grid gap-6 xl:grid-cols-[1fr_22rem]'>
                <div className='flex min-w-0 flex-col gap-6'>
                    <Section title='Content'>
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
                        <RichTextEditor value={form.content} onChange={(html) => set('content', html)} />
                        {errors.content ? <p className='text-xs text-crimson'>{errors.content}</p> : null}
                        <TextAreaField
                            label='Excerpt'
                            rows={3}
                            value={form.excerpt}
                            error={errors.excerpt}
                            hint='Short summary for the blog list. Leave blank to generate it from the post.'
                            onChange={(e) => set('excerpt', e.target.value)}
                        />
                    </Section>
                </div>
                <div className='flex min-w-0 flex-col gap-6'>
                    <Section title='Details'>
                        <TextField
                            label='Slug'
                            value={form.slug}
                            error={errors.slug}
                            hint={`Web address: /blog/${form.slug || 'slug'}`}
                            onChange={(e) => {
                                setSlugTouched(true);
                                set('slug', e.target.value);
                            }}
                        />
                        <SelectField
                            label='Status'
                            value={form.status}
                            options={[
                                { value: 'draft', label: 'Draft' },
                                { value: 'published', label: 'Published' }
                            ]}
                            onChange={(e) => set('status', e.target.value as Form['status'])}
                        />
                        <TextField
                            label='Publish date'
                            type='datetime-local'
                            value={form.publishedAt}
                            error={errors.publishedAt}
                            hint='Leave empty to use the time of first publishing. Future dates stay hidden until then.'
                            onChange={(e) => set('publishedAt', e.target.value)}
                        />
                        <TextField
                            label='Author'
                            list='blog-authors'
                            value={form.author}
                            error={errors.author}
                            onChange={(e) => set('author', e.target.value)}
                        />
                        <datalist id='blog-authors'>
                            {(meta.data?.authors ?? []).map((a) => (
                                <option key={a.name} value={a.name} />
                            ))}
                        </datalist>
                        <TextField
                            label='Category'
                            list='blog-categories'
                            value={form.category}
                            error={errors.category}
                            onChange={(e) => set('category', e.target.value)}
                        />
                        <datalist id='blog-categories'>
                            {(meta.data?.categories ?? []).map((c) => (
                                <option key={c.name} value={c.name} />
                            ))}
                        </datalist>
                        <TagsField
                            label='Tags'
                            value={form.tags}
                            onChange={(v) => set('tags', v)}
                            suggestions={(meta.data?.tags ?? []).map((t) => t.name)}
                        />
                    </Section>
                    <Section title='Featured image'>
                        <ImageField
                            label='Cover image'
                            value={form.coverSrc}
                            alt={form.coverAlt}
                            onChange={(v) => set('coverSrc', v)}
                            onAltChange={(v) => set('coverAlt', v)}
                            error={errors['coverImage.src']}
                        />
                    </Section>
                    <SeoBlock
                        value={form.seo}
                        onChange={(v) => set('seo', v)}
                        fallbackTitle={`${form.title} | London Language Club`}
                        path={`/blog/${form.slug}`}
                        errors={errors}
                    />
                </div>
            </div>
        </>
    );
}
