import type { AudienceApplicationValues } from './validation';

export interface FormSubmissionResult {
  ok: boolean;
  mode: 'production' | 'dev-fallback';
  message?: string;
}

const FORM_ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT?.trim() || '';
const DEV_FALLBACK_ENABLED =
  import.meta.env.DEV || import.meta.env.VITE_FORM_DEV_FALLBACK === 'true';

/**
 * Seyirci başvuru formu gönderim servisi.
 *
 * Üretim ortamında `VITE_FORM_ENDPOINT` tanımlanmalıdır.
 * Endpoint tanımlı değilse ve geliştirme modu dışındaysak sahte başarı gösterilmez;
 * bunun yerine açık bir yapılandırma/iletişim hatası döndürülür.
 */
export async function submitAudienceApplication(
  values: AudienceApplicationValues
): Promise<FormSubmissionResult> {
  const payload = {
    fullName: values.fullName,
    birthDate: `${values.birthYear}-${values.birthMonth.padStart(2, '0')}-${values.birthDay.padStart(2, '0')}`,
    phone: values.phone,
    email: values.email,
    city: values.city,
    profession: values.profession,
    instagram: values.instagram || '',
    attendedBefore: values.attendedBefore === 'evet',
    kvkkAccepted: values.kvkkAccepted,
    submittedAt: new Date().toISOString(),
  };

  if (FORM_ENDPOINT) {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 12000);

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      if (!response.ok) {
        return {
          ok: false,
          mode: 'production',
          message:
            'Başvuru sunucuya iletilemedi. Lütfen kısa süre sonra tekrar deneyin veya iletisim@yerdenyereshow.com adresinden bize ulaşın.',
        };
      }

      return { ok: true, mode: 'production' };
    } catch {
      return {
        ok: false,
        mode: 'production',
        message:
          'Bağlantı hatası oluştu. İnternet bağlantınızı kontrol edip tekrar deneyin.',
      };
    } finally {
      window.clearTimeout(timeoutId);
    }
  }

  if (DEV_FALLBACK_ENABLED) {
    // Geliştirme ortamı simülasyonu: gerçek API bağlı değilken form akışını test etmek içindir.
    await new Promise((resolve) => window.setTimeout(resolve, 750));
    console.info('[Yerden Yere Show][DEV FALLBACK] Başvuru verisi:', payload);
    return {
      ok: true,
      mode: 'dev-fallback',
      message: 'Geliştirme modu: Başvuru yerel simülasyonla test edildi.',
    };
  }

  return {
    ok: false,
    mode: 'production',
    message:
      'Başvuru servisi henüz yapılandırılmamış (VITE_FORM_ENDPOINT). Lütfen başvurunuzu iletisim@yerdenyereshow.com adresine iletin.',
  };
}
