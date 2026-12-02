/**
 * Browser-side helpers that POST the site's forms to the backend (`NEXT_PUBLIC_API_URL`):
 *   - `submitContact`        → POST /contact
 *   - `submitCareerEnquiry`  → POST /career-enquiries   (JSON, or multipart with a CV in `attachment`)
 *   - `submitGenericForm`    → POST /forms              ({ formKey, formName, fields[] } + optional `attachment`)
 * All three return a `FormResult` and never throw, so a form only has to render `message` / `fieldErrors`.
 */
import { siteConfig } from '@/lib/site-config';

const API_BASE = (process.env.NEXT_PUBLIC_API_URL ?? '').replace(/\/+$/, '');

/** Without a backend URL the forms fall back to the visitor's email app (pre-filled `mailto:`). */
export const apiConfigured = API_BASE !== '';

/** Mirrors the backend limits (FORM_UPLOAD_MAX_FILE_SIZE_MB / FORM_UPLOAD_ALLOWED_TYPES). */
export const ATTACHMENT_MAX_BYTES = 4 * 1024 * 1024;
export const ATTACHMENT_EXTENSIONS = ['pdf', 'doc', 'docx', 'jpg', 'jpeg', 'png', 'webp'] as const;
export const ATTACHMENT_ACCEPT = ATTACHMENT_EXTENSIONS.map((ext) => `.${ext}`).join(',');

export type FormResult =
    | { ok: true; message: string }
    | { ok: false; message: string; fieldErrors: Record<string, string>; status?: number };

const GENERIC_ERROR = 'Sorry, we could not send your message. Please try again or contact us by phone or email.';

/** Client-side check of a CV/attachment before upload; returns an error message or undefined when acceptable. */
export function validateAttachment(file: File): string | undefined {
    const extension = file.name.split('.').pop()?.toLowerCase() ?? '';
    if (!(ATTACHMENT_EXTENSIONS as ReadonlyArray<string>).includes(extension)) {
        return `Attach a file of one of these types: ${ATTACHMENT_EXTENSIONS.map((ext) => ext.toUpperCase()).join(', ')}.`;
    }
    if (file.size > ATTACHMENT_MAX_BYTES) return 'The file is too large. The maximum size is 4 MB.';
    return undefined;
}

interface ErrorBody {
    message?: unknown;
    error?: { code?: unknown; details?: unknown };
}

function fieldErrorsOf(details: unknown): Record<string, string> {
    const errors: Record<string, string> = {};
    if (!Array.isArray(details)) return errors;
    for (const item of details) {
        if (typeof item !== 'object' || item === null) continue;
        const { path, message } = item as { path?: unknown; message?: unknown };
        if (typeof path === 'string' && typeof message === 'string' && path && !(path in errors))
            errors[path] = message;
    }
    return errors;
}

interface Mailto {
    subject: string;
    lines: ReadonlyArray<string>;
}

function openMailClient({ subject, lines }: Mailto): FormResult {
    const body = encodeURIComponent(lines.join('\n'));
    window.location.assign(`mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${body}`);
    return {
        ok: true,
        message: `Thank you — your email app has opened with your message ready to send to ${siteConfig.email}.`
    };
}

async function post(endpoint: string, body: BodyInit, contentType?: string, mailto?: Mailto): Promise<FormResult> {
    if (!API_BASE) return mailto ? openMailClient(mailto) : { ok: false, message: GENERIC_ERROR, fieldErrors: {} };
    try {
        const response = await fetch(`${API_BASE}${endpoint}`, {
            method: 'POST',
            headers: { Accept: 'application/json', ...(contentType ? { 'Content-Type': contentType } : {}) },
            body
        });
        const json = (await response.json().catch(() => ({}))) as ErrorBody;
        const message = typeof json.message === 'string' ? json.message : undefined;
        if (response.ok) return { ok: true, message: message ?? 'Thank you — your message has been sent.' };
        if (response.status === 429) {
            return {
                ok: false,
                status: 429,
                fieldErrors: {},
                message: 'Too many submissions. Please wait a few minutes and try again.'
            };
        }
        const fieldErrors = fieldErrorsOf(json.error?.details);
        return {
            ok: false,
            status: response.status,
            fieldErrors,
            // Validation failures are shown next to their fields; other errors (file too large…) use the API message.
            message:
                response.status === 400 && Object.keys(fieldErrors).length > 0
                    ? 'Please check the highlighted fields.'
                    : (message ?? GENERIC_ERROR)
        };
    } catch {
        return { ok: false, message: GENERIC_ERROR, fieldErrors: {} };
    }
}

const postJson = (endpoint: string, payload: Record<string, unknown>, mailto?: Mailto) =>
    post(endpoint, JSON.stringify(payload), 'application/json', mailto);

const pageUrl = (): string => (typeof window === 'undefined' ? '' : window.location.href);

export interface ContactValues {
    fullName: string;
    email: string;
    phone: string;
    subject: string;
    note?: string;
    terms: boolean;
    /** Honeypot: real visitors never fill it. */
    website?: string;
}

export function submitContact(values: ContactValues): Promise<FormResult> {
    return postJson(
        '/contact',
        { ...values, pageUrl: pageUrl() },
        {
            subject: values.subject,
            lines: [
                `Name: ${values.fullName}`,
                `Email: ${values.email}`,
                `Phone: ${values.phone}`,
                '',
                values.note ?? ''
            ]
        }
    );
}

export interface CareerEnquiryValues {
    fullName: string;
    email: string;
    phone: string;
    position?: string;
    experience?: string;
    message?: string;
    terms: boolean;
    website?: string;
}

/** Career enquiry; a CV goes in the multipart `attachment` field (the backend allows one file, max 4 MB). */
export function submitCareerEnquiry(values: CareerEnquiryValues, attachment?: File | null): Promise<FormResult> {
    const mailto: Mailto = {
        subject: `Career enquiry: ${values.position ?? values.fullName}`,
        lines: [
            `Name: ${values.fullName}`,
            `Email: ${values.email}`,
            `Phone: ${values.phone}`,
            `Position: ${values.position ?? ''}`,
            `Experience: ${values.experience ?? ''}`,
            '',
            values.message ?? ''
        ]
    };
    if (!attachment) return postJson('/career-enquiries', { ...values, pageUrl: pageUrl() }, mailto);
    const data = new FormData();
    for (const [key, value] of Object.entries({ ...values, pageUrl: pageUrl() })) {
        if (value !== undefined) data.append(key, String(value));
    }
    data.append('attachment', attachment);
    return post('/career-enquiries', data, undefined, mailto);
}

export interface GenericFormField {
    key: string;
    label: string;
    value: string | number | boolean;
    type?: string;
}

/** Any other form (consultation / booking / application ...): answers are stored under `formKey` in the admin inbox. */
export function submitGenericForm(
    input: { formKey: string; formName: string; fields: ReadonlyArray<GenericFormField>; website?: string },
    attachment?: File | null
): Promise<FormResult> {
    const mailto: Mailto = {
        subject: input.formName,
        lines: input.fields.map((field) => `${field.label}: ${String(field.value)}`)
    };
    if (!attachment) return postJson('/forms', { ...input, pageUrl: pageUrl() }, mailto);
    const data = new FormData();
    data.append('formKey', input.formKey);
    data.append('formName', input.formName);
    data.append('fields', JSON.stringify(input.fields));
    data.append('pageUrl', pageUrl());
    if (input.website) data.append('website', input.website);
    data.append('attachment', attachment);
    return post('/forms', data, undefined, mailto);
}
