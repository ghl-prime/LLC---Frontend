'use client';

import { useState } from 'react';

import Link from 'next/link';

import { Sparkles } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { api, errorMessage } from '@/lib/admin-api/client';
import { useQuery } from '@/lib/admin-api/use-query';

import { Card, CardHeader, EmptyState, PageHeader, Spinner, StatCard } from '../ui';

interface SyncResult {
    connected: boolean;
    created: number;
    updated: number;
    unchanged: number;
    skipped: number;
}

/** Pulls AIBlogWrite posts into the blog as drafts (POST /admin/blog/ai/sync). Shown only when the API has it configured. */
export default function AiBlogWriterScreen() {
    const status = useQuery<{ enabled: boolean }>('/admin/blog/ai/status');
    const [running, setRunning] = useState(false);
    const [result, setResult] = useState<SyncResult | null>(null);

    const sync = async () => {
        setRunning(true);
        try {
            const response = await api.post<SyncResult>('/admin/blog/ai/sync');
            setResult(response.data);
            toast.success(response.data.connected ? 'Sync finished' : 'AIBlogWrite did not answer');
        } catch (error) {
            toast.error(errorMessage(error));
        } finally {
            setRunning(false);
        }
    };

    if (status.data && !status.data.enabled) {
        return (
            <EmptyState
                icon={Sparkles}
                title='AI Blog Writer is not configured'
                description='Set AIBLOGWRITE_DOMAIN in the backend environment to enable the import.'
            />
        );
    }

    return (
        <>
            <PageHeader
                title='AI Blog Writer'
                subtitle='Import posts written in AIBlogWrite as drafts. Posts you edit here are never overwritten, and posts you delete are not re-imported.'
                actions={
                    <Button size='dash' variant='navy' disabled={running} onClick={() => void sync()}>
                        {running ? <Spinner className='size-4 text-white' /> : <Sparkles className='size-4' />}
                        Sync now
                    </Button>
                }
            />
            {result ? (
                <>
                    <div className='grid gap-4 sm:grid-cols-2 xl:grid-cols-4'>
                        <StatCard label='New drafts' value={result.created} tone='success' />
                        <StatCard label='Updated' value={result.updated} />
                        <StatCard label='Unchanged' value={result.unchanged} />
                        <StatCard label='Skipped' value={result.skipped} tone='coral' />
                    </div>
                    <p className='mt-4 type-small text-ink-muted'>
                        Review the new drafts in the{' '}
                        <Link href='/dashboard/blog' className='text-navy underline'>
                            blog list
                        </Link>
                        .
                    </p>
                </>
            ) : (
                <Card>
                    <CardHeader title='Ready to sync' description='Press "Sync now" to fetch the latest posts.' />
                </Card>
            )}
        </>
    );
}
