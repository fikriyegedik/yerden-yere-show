type AnalyticsEventName =
  | 'hero_cta_click'
  | 'nav_cta_click'
  | 'show_intro_cta_click'
  | 'event_cta_click'
  | 'youtube_episode_click'
  | 'youtube_channel_click'
  | 'form_start'
  | 'form_validation_error'
  | 'form_submit_success'
  | 'form_submit_error'
  | 'social_link_click'
  | 'intro_skipped'
  | 'chaos_channel_select'
  | 'chaos_cue_spin'
  | 'episode_open';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Array<Record<string, unknown>>;
  }
}

/**
 * Google Analytics (gtag) ve Google Tag Manager (dataLayer) uyumlu olay takipçisi.
 * Kişisel form verileri asla analitik olaylarına eklenmez.
 */
export function trackEvent(
  eventName: AnalyticsEventName,
  params?: Record<string, string | number | boolean>
): void {
  if (typeof window === 'undefined') return;

  const payload = {
    event: eventName,
    ...params,
  };

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push(payload);
  }

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params ?? {});
  }
}
