export interface EpisodeItem {
  id: string;
  videoId: string;
  title: string;
  episodeLabel: string;
  guests?: string;
  thumbnailUrl: string;
  fallbackThumbnailUrl: string;
}

export const YOUTUBE_CHANNEL_URL = 'https://www.youtube.com/@YerdenYereShow';

/**
 * Resmi @YerdenYereShow YouTube kanalından doğrulanmış son 3 video.
 * YouTube Data API anahtarı (VITE_YOUTUBE_API_KEY) tanımlanmadığında bu liste kullanılır.
 */
export const featuredEpisodes: EpisodeItem[] = [
  {
    id: 'ep-2',
    videoId: '-kEkYISzcXU',
    title: 'Mustafa Topaloğlu Yerden Yere Show - 2 Bölüm',
    episodeLabel: '2. BÖLÜM',
    guests: 'Mustafa Topaloğlu',
    thumbnailUrl: 'https://i.ytimg.com/vi/-kEkYISzcXU/maxresdefault.jpg',
    fallbackThumbnailUrl: 'https://i.ytimg.com/vi/-kEkYISzcXU/hqdefault.jpg',
  },
  {
    id: 'ep-1',
    videoId: 'tXbu6jFK38c',
    title: 'Kurtuluş Kuş | YERDEN YERE SHOW 1.BÖLÜM',
    episodeLabel: '1. BÖLÜM',
    guests: 'Kurtuluş Kuş',
    thumbnailUrl: 'https://i.ytimg.com/vi/tXbu6jFK38c/maxresdefault.jpg',
    fallbackThumbnailUrl: 'https://i.ytimg.com/vi/tXbu6jFK38c/hqdefault.jpg',
  },
  {
    id: 'ep-1-fragman',
    videoId: 'BBmp94L32II',
    title: 'YERDEN YERE SHOW | 1. Bölüm Fragmanı — Mustafa Topaloğlu, Kurtuluş Kuş, Ece Gürsel',
    episodeLabel: 'FRAGMAN',
    guests: 'Mustafa Topaloğlu, Kurtuluş Kuş, Ece Gürsel',
    thumbnailUrl: 'https://i.ytimg.com/vi/BBmp94L32II/maxresdefault.jpg',
    fallbackThumbnailUrl: 'https://i.ytimg.com/vi/BBmp94L32II/hqdefault.jpg',
  },
];
