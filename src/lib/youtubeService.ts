import { featuredEpisodes, type EpisodeItem } from '../data/episodes';

const YOUTUBE_API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY?.trim() || '';
const YOUTUBE_CHANNEL_ID = import.meta.env.VITE_YOUTUBE_CHANNEL_ID?.trim() || '';

/**
 * YouTube Data API v3 entegrasyon katmanı.
 * `VITE_YOUTUBE_API_KEY` ve `VITE_YOUTUBE_CHANNEL_ID` sağlandığında kanalın son 3 videosunu çeker.
 * Aksi halde `src/data/episodes.ts` içindeki doğrulanmış gerçek bölüm verilerini döndürür.
 */
export async function fetchLatestEpisodes(limit = 3): Promise<EpisodeItem[]> {
  if (!YOUTUBE_API_KEY || !YOUTUBE_CHANNEL_ID) {
    return featuredEpisodes.slice(0, limit);
  }

  try {
    const url = new URL('https://www.googleapis.com/youtube/v3/search');
    url.searchParams.set('key', YOUTUBE_API_KEY);
    url.searchParams.set('channelId', YOUTUBE_CHANNEL_ID);
    url.searchParams.set('part', 'snippet');
    url.searchParams.set('order', 'date');
    url.searchParams.set('type', 'video');
    url.searchParams.set('maxResults', String(limit));

    const res = await fetch(url.toString());
    if (!res.ok) {
      return featuredEpisodes.slice(0, limit);
    }

    const data = (await res.json()) as {
      items?: Array<{
        id?: { videoId?: string };
        snippet?: {
          title?: string;
          thumbnails?: {
            high?: { url?: string };
            maxres?: { url?: string };
          };
        };
      }>;
    };

    const mapped: EpisodeItem[] = (data.items || [])
      .filter((item) => item.id?.videoId && item.snippet?.title)
      .map((item, idx) => {
        const videoId = item.id!.videoId!;
        return {
          id: `yt-${videoId}`,
          videoId,
          title: item.snippet!.title!,
          episodeLabel: idx === 0 ? 'SON BÖLÜM' : 'BÖLÜM',
          thumbnailUrl:
            item.snippet?.thumbnails?.maxres?.url ||
            `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`,
          fallbackThumbnailUrl:
            item.snippet?.thumbnails?.high?.url ||
            `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
        };
      });

    return mapped.length > 0 ? mapped : featuredEpisodes.slice(0, limit);
  } catch {
    return featuredEpisodes.slice(0, limit);
  }
}
