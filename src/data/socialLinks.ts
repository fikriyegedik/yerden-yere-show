export interface SocialLink {
  id: 'instagram' | 'youtube' | 'tiktok';
  label: string;
  url: string;
  handle?: string;
}

export const socialLinks: SocialLink[] = [
  {
    id: 'instagram',
    label: 'Instagram',
    url: 'https://www.instagram.com/yerdenyereshow',
    handle: '@yerdenyereshow',
  },
  {
    id: 'youtube',
    label: 'YouTube',
    url: 'https://www.youtube.com/@YerdenYereShow',
    handle: '@YerdenYereShow',
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    url: 'https://www.tiktok.com/@yerdenyereshow',
    handle: '@yerdenyereshow',
  },
];

export const legalLinks = {
  kvkkUrl: 'https://www.yerdenyereshow.com/kvkk-aydinlatma-metni',
  kvkkLabel: 'KVKK Aydınlatma Metni',
  contactEmail: 'iletisim@yerdenyereshow.com',
  copyright: '© 2026 Yerden Yere Show. Tüm hakları saklıdır.',
};

export const showCredits = [
  { role: 'SUNUCU', name: 'ONUR YAPRAKÇI' },
  { role: 'DIŞ SES', name: 'RIZA KARAAĞAÇLI' },
  { role: 'YÖNETMEN', name: 'KENAN ÖZTÜRK' },
];
