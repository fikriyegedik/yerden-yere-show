export interface GuestItem {
  id: string;
  num: string;
  name: string;
  episodeTag: string;
  videoId: string;
  youtubeUrl: string;
  imageUrl: string;
  fallbackImageUrl: string;
}

export interface GuestAppearance {
  id: string;
  order: string;
  name: string;
  episodeLabel: string;
  videoId: string;
  thumbnailUrl: string;
}

/**
 * Resmi @YerdenYereShow YouTube kanalındaki yayınlanmış bölümlerden doğrulanan konuk listesi.
 * Yeni bölümler yayınlandıkça bu listeyi güncelleyebilirsiniz.
 */
export const RECENT_GUESTS: GuestAppearance[] = [
  {
    id: 'guest-mustafa-topaloglu',
    order: '01',
    name: 'Mustafa Topaloğlu',
    episodeLabel: 'MUSTAFA TOPALOĞLU BÖLÜMÜ',
    videoId: '-kEkYISzcXU',
    thumbnailUrl: 'https://i.ytimg.com/vi/-kEkYISzcXU/hqdefault.jpg',
  },
  {
    id: 'guest-kurtulus-kus',
    order: '02',
    name: 'Kurtuluş Kuş',
    episodeLabel: 'KURTULUŞ KUŞ BÖLÜMÜ',
    videoId: 'tXbu6jFK38c',
    thumbnailUrl: 'https://i.ytimg.com/vi/tXbu6jFK38c/hqdefault.jpg',
  },
  {
    id: 'guest-ece-gursel',
    order: '03',
    name: 'Ece Gürsel',
    episodeLabel: 'ECE GÜRSEL BÖLÜMÜ',
    videoId: 'BBmp94L32II',
    thumbnailUrl: 'https://i.ytimg.com/vi/BBmp94L32II/hqdefault.jpg',
  },
];

export const recentGuests: GuestItem[] = [
  {
    id: 'guest-mustafa-topaloglu',
    num: '01',
    name: 'Mustafa Topaloğlu',
    episodeTag: 'MUSTAFA TOPALOĞLU BÖLÜMÜ',
    videoId: '-kEkYISzcXU',
    youtubeUrl: 'https://www.youtube.com/watch?v=-kEkYISzcXU',
    imageUrl: 'https://i.ytimg.com/vi/-kEkYISzcXU/maxresdefault.jpg',
    fallbackImageUrl: 'https://i.ytimg.com/vi/-kEkYISzcXU/hqdefault.jpg',
  },
  {
    id: 'guest-kurtulus-kus',
    num: '02',
    name: 'Kurtuluş Kuş',
    episodeTag: 'KURTULUŞ KUŞ BÖLÜMÜ',
    videoId: 'tXbu6jFK38c',
    youtubeUrl: 'https://www.youtube.com/watch?v=tXbu6jFK38c',
    imageUrl: 'https://i.ytimg.com/vi/tXbu6jFK38c/maxresdefault.jpg',
    fallbackImageUrl: 'https://i.ytimg.com/vi/tXbu6jFK38c/hqdefault.jpg',
  },
  {
    id: 'guest-ece-gursel',
    num: '03',
    name: 'Ece Gürsel',
    episodeTag: 'ECE GÜRSEL BÖLÜMÜ',
    videoId: 'BBmp94L32II',
    youtubeUrl: 'https://www.youtube.com/watch?v=BBmp94L32II',
    imageUrl: 'https://i.ytimg.com/vi/BBmp94L32II/maxresdefault.jpg',
    fallbackImageUrl: 'https://i.ytimg.com/vi/BBmp94L32II/hqdefault.jpg',
  },
];
