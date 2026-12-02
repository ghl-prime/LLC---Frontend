/**
 * AI / search visibility tracker (backend module `visibility`, /api/v1/admin/visibility).
 * Manual result entry is editor+; everything else needs admin+.
 */
import { api } from './client';

const BASE = '/admin/visibility';

export const AUTO_PROVIDERS = ['gemini', 'brave', 'gsc', 'bing'] as const;
export type AutoProviderId = (typeof AUTO_PROVIDERS)[number];

export const MANUAL_PROVIDERS = [
    'chatgpt',
    'claude',
    'perplexity',
    'copilot',
    'google_ai_overviews',
    'gemini_app',
    'other'
] as const;
export type ManualProviderId = (typeof MANUAL_PROVIDERS)[number];
export type ProviderId = AutoProviderId | ManualProviderId;
export type ProviderKind = 'ai_answer' | 'web_search' | 'search_console';

export const PROVIDER_LABEL: Record<ProviderId, string> = {
    gemini: 'Gemini (API + Search)',
    brave: 'Brave Search',
    gsc: 'Google Search Console',
    bing: 'Bing Webmaster',
    chatgpt: 'ChatGPT',
    claude: 'Claude',
    perplexity: 'Perplexity',
    copilot: 'Copilot',
    google_ai_overviews: 'Google AI Overviews',
    gemini_app: 'Gemini app',
    other: 'Other'
};

export const RUN_STATUSES = ['queued', 'running', 'paused', 'completed', 'failed', 'interrupted', 'cancelled'] as const;
export type RunStatus = (typeof RUN_STATUSES)[number];
export const ACTIVE_RUN_STATUSES: RunStatus[] = ['queued', 'running'];

export interface VisibilityQuestion {
    id: string;
    question: string;
    keyword: string;
    topic: string;
    isActive: boolean;
    order: number;
    createdAt: string;
    updatedAt: string;
}

export interface QuestionInput {
    question: string;
    keyword: string;
    topic?: string;
    isActive?: boolean;
    order?: number;
}

export interface VisibilityCompetitor {
    name: string;
    domain: string | null;
}

export interface VisibilityMetrics {
    clicks?: number;
    impressions?: number;
    ctr?: number;
    avgPosition?: number;
    [key: string]: unknown;
}

export interface VisibilityResult {
    id: string;
    questionId: string;
    provider: ProviderId;
    checkedAt: string;
    source: 'automatic' | 'manual';
    runId: string | null;
    mentioned: boolean;
    position: number | null;
    matchedBy: ('name' | 'domain' | 'citation')[];
    citations: string[];
    competitors: VisibilityCompetitor[];
    snippet: string;
    metrics: VisibilityMetrics | null;
    error: { code: string; message: string } | null;
    enteredBy: string | null;
}

export interface ManualResultInput {
    questionId: string;
    provider: ManualProviderId;
    checkedAt?: string;
    mentioned?: boolean;
    position?: number | null;
    answerText?: string;
    snippet?: string;
    citations?: string[];
    competitors?: string[];
}

export interface TaskRef {
    questionId: string;
    provider: ProviderId;
}

export interface VisibilityRun {
    id: string;
    status: RunStatus;
    trigger: 'manual' | 'schedule';
    startedBy: string | null;
    providers: ProviderId[];
    skippedProviders: { provider: ProviderId; reason: string }[];
    total: number;
    completed: number;
    failed: number;
    skipped: number;
    currentTask: (TaskRef & { question: string }) | null;
    pendingCount: number;
    pending?: TaskRef[];
    errors: { provider: ProviderId | null; code: string; message: string; at: string }[];
    pauseRequested: boolean;
    cancelRequested: boolean;
    pauseReason: 'user' | 'quota' | null;
    resumeAfter: string | null;
    startedAt: string | null;
    finishedAt: string | null;
    heartbeatAt: string | null;
    lockExpiresAt: string | null;
    createdAt: string;
}

export interface QuotaEntry {
    limit: number | null;
    used: number;
    remaining: number | null;
    resetsAt: string;
}

export interface AutoProviderStatus {
    id: AutoProviderId;
    label?: string;
    kind?: ProviderKind;
    configured: boolean;
    requiredEnv?: string[];
    minDelayMs?: number;
    quota?: { daily: QuotaEntry; monthly: QuotaEntry; exhausted: boolean; availableAt: string | null };
}

export interface ProviderStatuses {
    automatic: AutoProviderStatus[];
    manual: ManualProviderId[];
}

export interface VisibilitySchedule {
    enabled: boolean;
    /** 0 (Sunday) - 6 (Saturday). */
    dayOfWeek: number;
    hour: number;
    timezone: string;
    nextRunAt: string | null;
}

export interface ProviderSummary {
    provider: ProviderId;
    kind: ProviderKind;
    checks: number;
    mentions: number;
    mentionRate: number | null;
    averagePosition: number | null;
    averagePositionDisplay: string;
    positionSamples: number;
    shareOfVoice: number | null;
}

export interface OverallSummary {
    checks: number;
    mentions: number;
    mentionRate: number | null;
    shareOfVoice: number | null;
}

export interface VisibilityOverview {
    business: { domain: string; names: string[] };
    questions: { total: number; active: number };
    providers: ProviderStatuses;
    lastRun: VisibilityRun | null;
    lastCheckedAt: string | null;
    overall: OverallSummary;
    byProvider: ProviderSummary[];
    schedule: VisibilitySchedule;
    /** Website traffic from the cookieless analytics; separate from answer mentions. */
    trafficMetrics: {
        available: boolean;
        note?: string;
        periodDays?: number;
        aiReferrals?: { visits: number; byAssistant: { name: string; visits: number }[] };
        aiCrawlers?: { hits: number; byBot: { bot: string; hits: number }[]; ingestConfigured: boolean };
    };
}

export interface LatestCell {
    checkedAt: string;
    source: 'automatic' | 'manual';
    mentioned: boolean;
    position: number | null;
    citations: number;
    metrics: VisibilityMetrics | null;
}

export interface LatestRow {
    questionId: string;
    question: string;
    keyword: string;
    topic: string;
    isActive: boolean;
    providers: Partial<Record<ProviderId, LatestCell>>;
}

export interface LatestReport {
    rows: LatestRow[];
    byProvider: ProviderSummary[];
}

export interface TrendPoint {
    weekStart: string;
    overall: OverallSummary;
    providers: ProviderSummary[];
}

export interface TrendsReport {
    from: string;
    to: string;
    points: TrendPoint[];
}

export interface CompetitorsReport {
    competitors: (VisibilityCompetitor & { count: number })[];
    basedOnChecks: number;
}

export interface QuestionHistory {
    question: VisibilityQuestion;
    results: VisibilityResult[];
}

export type ConnectionId = 'gemini' | 'brave' | 'gsc' | 'bing' | 'business';
export type ConnectionSource = 'database' | 'env' | 'none';

export interface ConnectionField {
    name: string;
    label: string;
    secret: boolean;
    required: boolean;
    configured: boolean;
    source: ConnectionSource;
    /** Last four characters of a saved secret (or ''); never the secret itself. */
    hint: string;
    /** Value of non-secret fields only. */
    value: string | null;
    updatedAt: string | null;
    updatedBy: string | null;
}

export interface Connection {
    id: ConnectionId;
    label: string;
    testable: boolean;
    configured: boolean;
    source: ConnectionSource;
    status: 'connected' | 'env' | 'not_configured';
    updatedAt: string | null;
    updatedBy: string | null;
    fields: ConnectionField[];
}

export interface ConnectionTestResult {
    ok: boolean;
    code: string;
    message: string;
    testedAt: string;
    durationMs: number;
}

export const visibilityPaths = {
    connections: `${BASE}/connections`,
    overview: `${BASE}/overview`,
    providers: `${BASE}/providers`,
    schedule: `${BASE}/schedule`,
    questions: `${BASE}/questions`,
    history: (id: string) => `${BASE}/questions/${id}/history`,
    runs: `${BASE}/runs`,
    currentRun: `${BASE}/runs/current`,
    run: (id: string) => `${BASE}/runs/${id}`,
    latest: `${BASE}/reports/latest`,
    trends: `${BASE}/reports/trends`,
    competitors: `${BASE}/reports/competitors`
} as const;

export const visibilityApi = {
    overview: () => api.get<VisibilityOverview>(visibilityPaths.overview),
    providers: () => api.get<ProviderStatuses>(visibilityPaths.providers),
    getSchedule: () => api.get<VisibilitySchedule>(visibilityPaths.schedule),
    updateSchedule: (patch: Partial<Omit<VisibilitySchedule, 'nextRunAt'>>) =>
        api.put<VisibilitySchedule>(visibilityPaths.schedule, patch),

    listQuestions: (
        query: { page?: number; limit?: number; isActive?: boolean; topic?: string; search?: string } = {}
    ) => api.get<VisibilityQuestion[]>(visibilityPaths.questions, query),
    createQuestion: (input: QuestionInput) => api.post<VisibilityQuestion>(visibilityPaths.questions, input),
    updateQuestion: (id: string, patch: Partial<QuestionInput>) =>
        api.patch<VisibilityQuestion>(`${visibilityPaths.questions}/${id}`, patch),
    setQuestionActive: (id: string, isActive: boolean) =>
        api.patch<VisibilityQuestion>(`${visibilityPaths.questions}/${id}`, { isActive }),
    seedStarter: () => api.post<{ inserted: number; skipped: boolean }>(`${visibilityPaths.questions}/seed-starter`),
    history: (
        id: string,
        query: { page?: number; limit?: number; provider?: ProviderId; from?: string; to?: string } = {}
    ) => api.get<QuestionHistory>(visibilityPaths.history(id), query),

    listRuns: (limit = 10) => api.get<VisibilityRun[]>(visibilityPaths.runs, { limit }),
    currentRun: () => api.get<VisibilityRun | null>(visibilityPaths.currentRun),
    getRun: (id: string) => api.get<VisibilityRun>(visibilityPaths.run(id)),
    startRun: (body: { providers?: AutoProviderId[]; questionIds?: string[] } = {}) =>
        api.post<VisibilityRun>(visibilityPaths.runs, body),
    pauseRun: (id: string) => api.post<VisibilityRun>(`${visibilityPaths.run(id)}/pause`),
    resumeRun: (id: string) => api.post<VisibilityRun>(`${visibilityPaths.run(id)}/resume`),
    cancelRun: (id: string) => api.post<VisibilityRun>(`${visibilityPaths.run(id)}/cancel`),

    latest: (provider?: ProviderId) => api.get<LatestReport>(visibilityPaths.latest, { provider }),
    trends: (weeks = 12, provider?: ProviderId) => api.get<TrendsReport>(visibilityPaths.trends, { weeks, provider }),
    competitors: (limit = 20, provider?: ProviderId) =>
        api.get<CompetitorsReport>(visibilityPaths.competitors, { limit, provider }),

    saveConnection: (id: ConnectionId, values: Record<string, string>) =>
        api.put<Connection>(`${visibilityPaths.connections}/${id}`, { values }),
    clearConnection: (id: ConnectionId) => api.delete<Connection>(`${visibilityPaths.connections}/${id}`),
    testConnection: (id: ConnectionId) =>
        api.post<ConnectionTestResult>(`${visibilityPaths.connections}/${id}/test`),

    addManualResult: (input: ManualResultInput) => api.post<VisibilityResult>(`${BASE}/results/manual`, input)
};
