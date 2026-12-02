import { z } from 'zod';

import { lifeAtLlc, testimonials, videoShorts } from '@/content/home';
import type { ImageAsset, Review, VideoShort } from '@/types';

import { apiGet } from './client';
import { TAGS, assetUrl } from './config';
import { galleryItemSchema, testimonialSchema } from './schemas';

/** Google reviews of the Home slider (published testimonials, in the dashboard's order). */
export async function getReviews(): Promise<ReadonlyArray<Review>> {
    const result = await apiGet('/testimonials', z.array(testimonialSchema), {
        tags: [TAGS.testimonials],
        query: { limit: 100 }
    });
    if (!result.ok || result.data.length === 0) return testimonials.reviews;
    return result.data.map((item) => ({
        name: item.name,
        avatar: assetUrl(item.avatarUrl ?? ''),
        date: item.reviewedAt ? item.reviewedAt.toISOString().slice(0, 10) : '',
        text: item.text,
        rating: item.rating
    }));
}

async function getAlbum(album: string) {
    const result = await apiGet('/gallery', z.array(galleryItemSchema), { tags: [TAGS.gallery], query: { album } });
    return result.ok && result.data.length > 0 ? result.data : undefined;
}

/** Photos of the Home "Life at LLC" carousel. */
export async function getLifeAtLlcPhotos(): Promise<ReadonlyArray<ImageAsset>> {
    const items = await getAlbum('life-at-llc');
    if (!items) return lifeAtLlc.photos;
    const photos = items
        .filter((item) => item.type === 'photo')
        .map((item) => ({ src: assetUrl(item.src), alt: item.alt }));
    return photos.length > 0 ? photos : lifeAtLlc.photos;
}

/** YouTube Shorts of the Home "Find Out More About Us" row (`youtubeId` is derived by the backend from the URL). */
export async function getVideoShorts(): Promise<ReadonlyArray<VideoShort & { youtubeId: string }>> {
    const items = await getAlbum('video-shorts');
    if (!items) return videoShorts.items;
    const shorts = items
        .filter((item) => item.type === 'video' && item.youtubeId)
        .map((item, index) => ({
            title: item.title ?? `London Language Club video ${index + 1}`,
            caption: item.caption ?? '',
            youtubeId: item.youtubeId ?? '',
            poster: { src: assetUrl(item.poster ?? ''), alt: item.alt }
        }));
    return shorts.length > 0 ? shorts : videoShorts.items;
}
