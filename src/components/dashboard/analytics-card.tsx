'use client';

import { BarChart3 } from 'lucide-react';

import { ANALYTICS_BASE, type AnalyticsOverview } from '@/lib/admin-api/analytics';
import { useQuery } from '@/lib/admin-api/use-query';

import { StatCard } from './ui';

const nf = new Intl.NumberFormat('en-GB');

/** "Visitors (7d)" card on the dashboard overview. */
export function VisitorsCard() {
    const { data, error } = useQuery<AnalyticsOverview>(`${ANALYTICS_BASE}/overview`, { days: 7 });
    const change = data?.change.visitors;
    return (
        <StatCard
            label='Visitors (7d)'
            icon={BarChart3}
            value={error ? '–' : data ? nf.format(data.current.visitors) : '…'}
            hint={
                data
                    ? `${nf.format(data.current.pageviews)} pageviews${
                          change === null || change === undefined
                              ? ''
                              : `, ${change > 0 ? '+' : ''}${Math.round(change * 100)}% vs last week`
                      }`
                    : 'Website analytics'
            }
            href='/dashboard/analytics'
        />
    );
}
