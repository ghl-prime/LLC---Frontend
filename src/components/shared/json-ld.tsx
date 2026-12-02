import { type JsonLdObject, getPageJsonLd } from '@/lib/api/seo';

/** Serialise for an inline script: `<` is escaped so content can never close the tag. */
function serialise(data: JsonLdObject): string {
    return JSON.stringify(data).replace(/</g, '\\u003c');
}

/** One `<script type="application/ld+json">` per object. */
export function JsonLd({ data }: { data: ReadonlyArray<JsonLdObject> }) {
    return data.map((item, index) => (
        <script key={index} type='application/ld+json' dangerouslySetInnerHTML={{ __html: serialise(item) }} />
    ));
}

/**
 * JSON-LD of a route: the objects saved in the dashboard's SEO row, otherwise `fallback` (derived defaults such as
 * Organization for Home, Course or Article for detail pages).
 */
export async function PageJsonLd({
    path,
    fallback = []
}: {
    path: string;
    fallback?: ReadonlyArray<JsonLdObject> | Promise<ReadonlyArray<JsonLdObject>>;
}) {
    const saved = await getPageJsonLd(path);
    return <JsonLd data={saved.length > 0 ? saved : await fallback} />;
}
