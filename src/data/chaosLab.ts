export interface ChaosChannel {
  id: string;
  code: string;
  label: string;
  headline: string;
  description: string;
  directorNote: string;
  intensity: number;
}

export const CHAOS_CHANNELS: ChaosChannel[] = [
  {
    id: 'guests',
    code: 'CH-01',
    label: 'ÜNLÜ KONUKLAR',
    headline: 'Soru listesi yok. Konfor alanı hiç yok.',
    description:
      'Klasik tanıtım cümlelerini kapıda bırak. Sahneye çıkan her konuk, anlık oyunların ve seyircinin enerjisinin tam ortasına düşer.',
    directorNote: 'REJİ NOTU: Konuk kuliste ne olacağını bilmiyor. İlk şaka 12. saniyede.',
    intensity: 88,
  },
  {
    id: 'improv',
    code: 'CH-02',
    label: 'DOĞAÇLAMA SKEÇLER',
    headline: 'Metin çöpe gider, sahne o an yazılır.',
    description:
      'Bir ses efekti, beklenmedik bir aksesuar ya da dış sesin tek bir cümlesiyle tüm sahne bir anda başka bir evrene döner.',
    directorNote: 'DIŞ SES: Rıza Karaağaçlı mikrofonu açtığı an senaryo değişir.',
    intensity: 95,
  },
  {
    id: 'audience',
    code: 'CH-03',
    label: 'SEYİRCİ OYUNLARI',
    headline: 'İzlerken kendini de sahnede bulabilirsin.',
    description:
      'Bu salonda sadece izleyici kalmak garanti değil. Işık bir anda senin koltuğuna dönebilir; oyunun kuralını o an beraber kurarız.',
    directorNote: 'UYARI: Ön ve orta sıralar yüksek doğaçlama riski taşır.',
    intensity: 92,
  },
  {
    id: 'live',
    code: 'CH-04',
    label: 'ANLIK KAOS',
    headline: 'Kuralsız, sansürsüz ve tamamen canlı.',
    description:
      'Tekrar çekim yok, montajla kurtarma yok. Kahkaha da sürpriz de o gece, o salonda, herkesin gözü önünde yaşanır.',
    directorNote: 'YÖNETMEN: Kenan Öztürk kameraları durdurmuyor. Akış neyse o.',
    intensity: 100,
  },
];

export const STAGE_CUES: string[] = [
  'SAHNE EMRİ #14: Seyirciden biri konuğun yerine geçip 30 saniye doğaçlama yapar.',
  'SAHNE EMRİ #27: Dış ses aniden müzik türünü değiştirir, herkes karaktere bürünür.',
  'SAHNE EMRİ #09: Megafon seyirciye uzanır — gecenin en cesur itirafı aranır.',
  'SAHNE EMRİ #42: Işıklar 5 saniye kararır; ışık açıldığında sahnede kimse aynı yerde değildir.',
  'SAHNE EMRİ #61: Konuk, salondan seçilen bir seyircinin verdiği tek kelimeyle skeç başlatır.',
];
