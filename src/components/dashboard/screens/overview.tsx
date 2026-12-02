'use client';

import Link from 'next/link';

import {
    BookOpen,
    FolderOpen,
    GraduationCap,
    Mail,
    MessageSquare,
    Plus,
    Quote,
    ScrollText,
    Search
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { useAuth } from '@/lib/admin-api/auth';

import { VisitorsCard } from '../analytics-card';
import { useShellData } from '../shell/shell';
import {
    Badge,
    Card,
    CardHeader,
    EmptyState,
    PageHeader,
    Skeleton,
    StatCard,
    StatusBadge,
    formatBytes,
    formatDate
} from '../ui';

const recentHref = (kind: 'form' | 'contact' | 'career', formKey?: string) =>
    kind === 'form'
        ? `/dashboard/forms/${formKey ?? ''}`
        : kind === 'contact'
          ? '/dashboard/messages'
          : '/dashboard/career';

const KIND_LABEL = { form: 'Form', contact: 'Message', career: 'Career' } as const;

const QUICK = [
    { href: '/dashboard/courses/new', label: 'New course', icon: GraduationCap, min: 'editor' },
    { href: '/dashboard/blog/new', label: 'New blog post', icon: BookOpen, min: 'editor' },
    { href: '/dashboard/seo/new', label: 'New SEO entry', icon: Search, min: 'editor' },
    { href: '/dashboard/media', label: 'Upload media', icon: FolderOpen, min: 'editor' },
    { href: '/dashboard/forms', label: 'Review forms', icon: ScrollText, min: 'admin' }
] as const;

export default function OverviewScreen() {
    const { user, can } = useAuth();
    const { stats, reloadStats } = useShellData();

    return (
        <>
            <PageHeader title='Dashboard Overview' subtitle={`Welcome to your dashboard, ${user?.name || 'Admin'}.`} />
            {!stats ? (
                <div className='grid gap-4 sm:grid-cols-2 xl:grid-cols-4'>
                    {Array.from({ length: 8 }, (_, i) => (
                        <Skeleton key={i} className='h-28 rounded-xl' />
                    ))}
                </div>
            ) : (
                <>
                    <div className='grid gap-4 sm:grid-cols-2 xl:grid-cols-4'>
                        <VisitorsCard />
                        <StatCard
                            label='Courses'
                            icon={GraduationCap}
                            value={stats.content.courses.total}
                            hint={`${stats.content.courses.published} published, ${stats.content.courses.draft} hidden`}
                            href='/dashboard/courses'
                        />
                        <StatCard
                            label='Blog posts'
                            icon={BookOpen}
                            value={stats.content.blogPosts.total}
                            hint={`${stats.content.blogPosts.published} published, ${stats.content.blogPosts.draft} drafts`}
                            href='/dashboard/blog'
                        />
                        {stats.inbox ? (
                            <>
                                <StatCard
                                    label='Form submissions'
                                    icon={ScrollText}
                                    tone='coral'
                                    value={`${stats.inbox.forms.new} new`}
                                    hint={`${stats.inbox.forms.total} in total`}
                                    href='/dashboard/forms'
                                />
                                <StatCard
                                    label='Contact messages'
                                    icon={MessageSquare}
                                    tone='coral'
                                    value={stats.inbox.contacts.total}
                                    hint={`${stats.inbox.contacts.new} new`}
                                    href='/dashboard/messages'
                                />
                                <StatCard
                                    label='Career enquiries'
                                    icon={Mail}
                                    tone='coral'
                                    value={stats.inbox.careerEnquiries.total}
                                    hint={`${stats.inbox.careerEnquiries.new} new`}
                                    href='/dashboard/career'
                                />
                            </>
                        ) : null}
                        <StatCard
                            label='Media items'
                            icon={FolderOpen}
                            tone='success'
                            value={stats.content.media.total}
                            hint={`${formatBytes(stats.content.media.bytes)} used`}
                            href='/dashboard/media'
                        />
                        <StatCard
                            label='Testimonials'
                            icon={Quote}
                            tone='success'
                            value={stats.content.testimonials.total}
                            hint={`${stats.content.testimonials.published} published`}
                            href='/dashboard/testimonials'
                        />
                        <StatCard
                            label='SEO entries'
                            icon={Search}
                            value={stats.content.seoEntries}
                            hint={`${stats.content.pages} content pages`}
                            href='/dashboard/seo'
                        />
                    </div>

                    <div className='mt-6 grid gap-6 lg:grid-cols-3'>
                        {stats.inbox ? (
                            <Card className='lg:col-span-2'>
                                <CardHeader
                                    title='Recent submissions'
                                    description='Latest forms, messages and career enquiries'
                                    actions={
                                        <Button size='dash' variant='outline' onClick={reloadStats}>
                                            Refresh
                                        </Button>
                                    }
                                />
                                {stats.inbox.recent.length ? (
                                    <ul className='divide-y divide-dash-line'>
                                        {stats.inbox.recent.map((row) => (
                                            <li key={`${row.kind}-${row.id}`}>
                                                <Link
                                                    href={recentHref(row.kind, row.formKey)}
                                                    className='flex items-center gap-3 px-5 py-3 hover:bg-dash-bg'>
                                                    <span className='min-w-0 flex-1'>
                                                        <span className='flex items-center gap-2'>
                                                            <span
                                                                className={`truncate text-sm text-ink ${row.isRead ? '' : 'font-semibold'}`}>
                                                                {row.title}
                                                            </span>
                                                            <Badge tone='navy'>{KIND_LABEL[row.kind]}</Badge>
                                                        </span>
                                                        <span className='block truncate text-xs text-ink-muted'>
                                                            {row.subtitle}
                                                        </span>
                                                    </span>
                                                    <span className='hidden text-xs text-ink-muted sm:block'>
                                                        {formatDate(row.createdAt, true)}
                                                    </span>
                                                    <StatusBadge status={row.status} />
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <div className='p-5'>
                                        <EmptyState
                                            title='No submissions yet'
                                            description='New form entries will show up here.'
                                        />
                                    </div>
                                )}
                            </Card>
                        ) : null}
                        <Card className={stats.inbox ? '' : 'lg:col-span-3'}>
                            <CardHeader title='Quick links' />
                            <ul className='grid gap-2 p-4'>
                                {QUICK.filter((q) => can(q.min)).map((q) => (
                                    <li key={q.href}>
                                        <Link
                                            href={q.href}
                                            className='flex items-center gap-3 rounded-lg border border-dash-line px-3 py-2.5 text-sm font-medium text-navy hover:bg-navy-soft'>
                                            <q.icon className='size-4' aria-hidden='true' />
                                            <span className='flex-1'>{q.label}</span>
                                            <Plus className='size-4 text-ink-muted' aria-hidden='true' />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </Card>
                    </div>
                </>
            )}
        </>
    );
}
