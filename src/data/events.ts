export interface ShowEvent {
  id: string;
  badge: string;
  title: string;
  date: string;
  time: string;
  venue: string;
  note: string;
  ctaLabel?: string;
  isActive: boolean;
}

/**
 * Gösteri bilgileri yapılandırması.
 * Güncel gösteri olmadığında `activeEvent` değerini `null` yapın veya `isActive: false` olarak işaretleyin;
 * bileşen otomatik olarak duyuru moduna geçer.
 */
export const activeEvent: ShowEvent | null = {
  id: 'atlas-1948-28-aralik',
  badge: 'ÇEKİMLİ GÖSTERİ',
  title: 'CANLI PERFORMANS',
  date: '28 ARALIK',
  time: '20:00',
  venue: 'ATLAS 1948',
  note: 'Koltuklar sınırlı. Seyirci başvurunu şimdi yap.',
  ctaLabel: 'BİLETLER BİZDEN',
  isActive: true,
};

export const fallbackEventAnnouncement = {
  badge: 'YENİ SEZON ÇEKİMLERİ',
  title: 'SAHNE IŞIKLARI YENİDEN YANIYOR',
  note: 'Yeni gösteri tarihleri açıklandığında ilk haberdar olanlardan olmak için seyirci başvurunu şimdiden bırakabilirsin.',
  ctaLabel: 'SEYİRCİ OL',
};
