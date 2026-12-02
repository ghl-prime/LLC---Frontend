import { type Crumb, type JsonLdObject, breadcrumbJsonLd, getPageJsonLd } from '@/lib/api/seo';

/** Serialise for an inline script: `<` (and U+2028/9) are escaped so content can never close the tag. */
function serialise(data: JsonLdObject): string {
    return JSON.stringify(data)
        .replace(/</g, '\\u003c')
        .replace(/\u2028/g, '\\u2028')
        .replace(/\u2029/g, '\\u2029');
}

/** One `<script type="application/ld+json">` per object. */
export function JsonLd({ data }: { data: ReadonlyArray<JsonLdObject> }) {
    return data.map((item, index) => (
        <script key={index} type='application/ld+json' dangerouslySetInnerHTML={{ __html: serialise(item) }} />
    ));
}

const isType = (item: JsonLdObject, type: string) =>
    item['@type'] === type || (Array.isArray(item['@type']) && item['@type'].includes(type));

/**
 * JSON-LD of a route: the objects saved in the dashboard's SEO row, otherwise `fallback` (derived defaults such as
 * Organization for Home, Course or Article for detail pages). `breadcrumb` (the trail below Home) adds a
 * BreadcrumbList unless the dashboard saved one.
 */
export async function PageJsonLd({
    path,
    fallback = [],
    breadcrumb
}: {
    path: string;
    fallback?: ReadonlyArray<JsonLdObject> | Promise<ReadonlyArray<JsonLdObject>>;
    breadcrumb?: ReadonlyArray<Crumb>;
}) {
    const saved = await getPageJsonLd(path);
    const base = saved.length > 0 ? saved : await fallback;
    const crumbs =
        breadcrumb && breadcrumb.length > 0 && !base.some((item) => isType(item, 'BreadcrumbList'))
            ? await breadcrumbJsonLd(breadcrumb)
            : [];
    return <JsonLd data={[...base, ...crumbs]} />;
}
