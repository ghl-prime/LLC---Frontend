/**
 * Typed fetch wrapper for the LLC admin API (cookie auth: llc_access / llc_refresh).
 * - credentials: 'include' on every call, base URL from NEXT_PUBLIC_API_URL
 * - standard envelope ({ success, message, data, meta }) and a typed ApiError
 * - one automatic POST /auth/refresh + retry on 401; when refresh fails the session-expired handler runs (login redirect)
 */
export const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:5000/api/v1').replace(/\/+$/, '');
export const API_ORIGIN = new URL(API_URL).origin;

export interface ApiMeta {
    page?: number;
    limit?: number;
    total?: number;
    totalPages?: number;
    [key: string]: unknown;
}

export interface ApiResult<T> {
    data: T;
    meta: ApiMeta | null;
    message: string;
}

export interface FieldIssue {
    path: string;
    message: string;
}

export class ApiError extends Error {
    readonly status: number;
    readonly code: string;
    readonly details: unknown;
    readonly requestId?: string;

    constructor(status: number, message: string, code = 'ERROR', details?: unknown, requestId?: string) {
        super(message);
        this.name = 'ApiError';
        this.status = status;
        this.code = code;
        this.details = details;
        this.requestId = requestId;
    }

    /** `{ "seo.metaTitle": "message" }` from VALIDATION_ERROR details. */
    get fieldErrors(): Record<string, string> {
        const out: Record<string, string> = {};
        if (Array.isArray(this.details)) {
            for (const item of this.details as FieldIssue[]) {
                if (item && typeof item.path === 'string' && !(item.path in out)) out[item.path] = item.message;
            }
        }
        return out;
    }
}

export const errorMessage = (error: unknown, fallback = 'Something went wrong. Please try again.'): string => {
    if (error instanceof ApiError) {
        const first = Object.entries(error.fieldErrors)[0];
        if (first && error.code === 'VALIDATION_ERROR') return `${first[0] ? `${first[0]}: ` : ''}${first[1]}`;
        return error.message;
    }
    return error instanceof Error && error.message ? error.message : fallback;
};

type Query = Record<string, string | number | boolean | null | undefined>;

export interface RequestOptions {
    method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
    query?: Query;
    body?: unknown;
    signal?: AbortSignal;
}

let sessionExpiredHandler: (() => void) | null = null;
/** AuthProvider registers what happens when the session cannot be refreshed. */
export const onSessionExpired = (handler: (() => void) | null) => {
    sessionExpiredHandler = handler;
};

const buildUrl = (path: string, query?: Query) => {
    const url = new URL(`${API_URL}${path.startsWith('/') ? path : `/${path}`}`);
    if (query) {
        for (const [key, value] of Object.entries(query)) {
            if (value !== undefined && value !== null && value !== '') url.searchParams.set(key, String(value));
        }
    }
    return url.toString();
};

let refreshing: Promise<boolean> | null = null;
const refreshSession = (): Promise<boolean> => {
    refreshing ??= fetch(`${API_URL}/auth/refresh`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: '{}'
    })
        .then((response) => response.ok)
        .catch(() => false)
        .finally(() => {
            setTimeout(() => (refreshing = null), 0);
        });
    return refreshing;
};

const NO_REFRESH = ['/auth/login', '/auth/refresh', '/auth/logout', '/auth/forgot-password', '/auth/reset-password'];

const toError = async (response: Response): Promise<ApiError> => {
    try {
        const json = (await response.json()) as {
            message?: string;
            error?: { code?: string; details?: unknown };
            requestId?: string;
        };
        return new ApiError(
            response.status,
            json.message ?? response.statusText,
            json.error?.code,
            json.error?.details,
            json.requestId
        );
    } catch {
        return new ApiError(response.status, response.statusText || 'Request failed');
    }
};

const networkError = () =>
    new ApiError(0, 'Cannot reach the server. Check your connection and that the API is running.', 'NETWORK_ERROR');

async function send(path: string, init: RequestInit, query?: Query, retried = false): Promise<Response> {
    let response: Response;
    try {
        response = await fetch(buildUrl(path, query), { ...init, credentials: 'include' });
    } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') throw error;
        throw networkError();
    }
    if (response.status === 401 && !retried && !NO_REFRESH.some((p) => path.startsWith(p))) {
        if (await refreshSession()) return send(path, init, query, true);
        sessionExpiredHandler?.();
    }
    return response;
}

const isFormData = (body: unknown): body is FormData => typeof FormData !== 'undefined' && body instanceof FormData;

export async function request<T = unknown>(path: string, options: RequestOptions = {}): Promise<ApiResult<T>> {
    const { method = 'GET', query, body, signal } = options;
    const init: RequestInit = { method, signal };
    if (body !== undefined) {
        if (isFormData(body)) init.body = body;
        else {
            init.body = JSON.stringify(body);
            init.headers = { 'Content-Type': 'application/json' };
        }
    }
    const response = await send(path, init, query);
    if (!response.ok) throw await toError(response);
    if (response.status === 204) return { data: null as T, meta: null, message: 'OK' };
    const json = (await response.json()) as { data: T; meta: ApiMeta | null; message: string };
    return { data: json.data, meta: json.meta ?? null, message: json.message };
}

export const api = {
    get: <T>(path: string, query?: Query, signal?: AbortSignal) => request<T>(path, { query, signal }),
    post: <T>(path: string, body?: unknown) => request<T>(path, { method: 'POST', body: body ?? {} }),
    put: <T>(path: string, body?: unknown) => request<T>(path, { method: 'PUT', body: body ?? {} }),
    patch: <T>(path: string, body?: unknown) => request<T>(path, { method: 'PATCH', body: body ?? {} }),
    delete: <T = null>(path: string, query?: Query) => request<T>(path, { method: 'DELETE', query })
};

/** multipart upload with progress (fetch cannot report upload progress, so XHR). Retries once after a refresh. */
export function upload<T>(
    path: string,
    form: FormData,
    options: { onProgress?: (fraction: number) => void; method?: 'POST' | 'PATCH'; signal?: AbortSignal } = {}
): Promise<ApiResult<T>> {
    const attempt = (retried: boolean): Promise<ApiResult<T>> =>
        new Promise((resolve, reject) => {
            const xhr = new XMLHttpRequest();
            xhr.open(options.method ?? 'POST', buildUrl(path));
            xhr.withCredentials = true;
            xhr.upload.onprogress = (event) => {
                if (event.lengthComputable) options.onProgress?.(event.loaded / event.total);
            };
            xhr.onerror = () => reject(networkError());
            xhr.onabort = () => reject(new DOMException('Aborted', 'AbortError'));
            options.signal?.addEventListener('abort', () => xhr.abort());
            xhr.onload = async () => {
                if (xhr.status === 401 && !retried) {
                    if (await refreshSession()) return resolve(attempt(true));
                    sessionExpiredHandler?.();
                }
                let json: Record<string, unknown> = {};
                try {
                    json = JSON.parse(xhr.responseText) as Record<string, unknown>;
                } catch {
                    /* not JSON */
                }
                if (xhr.status >= 200 && xhr.status < 300) {
                    resolve({
                        data: json.data as T,
                        meta: (json.meta as ApiMeta | null) ?? null,
                        message: String(json.message ?? 'OK')
                    });
                } else {
                    const err = (json.error ?? {}) as { code?: string; details?: unknown };
                    reject(
                        new ApiError(
                            xhr.status,
                            String(json.message ?? 'Upload failed'),
                            err.code,
                            err.details,
                            json.requestId as string | undefined
                        )
                    );
                }
            };
            xhr.send(form);
        });
    return attempt(false);
}

/** Downloads an authenticated file (CSV export, ...) through the browser. */
export async function downloadFile(path: string, fallbackName: string, query?: Query): Promise<void> {
    const response = await send(path, { method: 'GET' }, query);
    if (!response.ok) throw await toError(response);
    const disposition = response.headers.get('Content-Disposition') ?? '';
    const name = /filename="?([^";]+)"?/i.exec(disposition)?.[1] ?? fallbackName;
    const url = URL.createObjectURL(await response.blob());
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = name;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Upload paths (`/uploads/...`) live on the API origin; everything else (`/images/...`, http URLs) is used as is. */
export const assetUrl = (src: string | null | undefined): string => {
    if (!src) return '';
    return src.startsWith('/uploads/') ? `${API_ORIGIN}${src}` : src;
};
