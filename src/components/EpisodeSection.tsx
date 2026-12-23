import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Play, Ticket, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { YOUTUBE_CHANNEL_URL, featuredEpisodes, type EpisodeItem } from '../data/episodes';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { trackEvent } from '../lib/analytics';
import { fetchLatestEpisodes } from '../lib/youtubeService';
import { AnimatedText } from './AnimatedText';
import { NeonButton } from './NeonButton';

export function EpisodeSection() {
  const reducedMotion = useReducedMotion();
  const [episodes, setEpisodes] = useState<EpisodeItem[]>(featuredEpisodes);
  const [activeEpisode, setActiveEpisode] = useState<EpisodeItem | null>(null);

  useEffect(() => {
    let mounted = true;
    fetchLatestEpisodes(3).then((items) => {
      if (mounted) setEpisodes(items);
    });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!activeEpisode) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveEpisode(null);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeEpisode]);

  const openEpisode = (ep: EpisodeItem) => {
    trackEvent('youtube_episode_click', { video_id: ep.videoId });
    setActiveEpisode(ep);
  };

  const [leadEpisode, ...secondaryEpisodes] = episodes;

  return (
    <section
      id="episodes"
      className="relative overflow-hidden bg-gradient-to-b from-[#140305] via-[#160303]/80 to-[#0d0203] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <AnimatedText>
            <span className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#FFB347]">
              07 — YOUTUBE ARŞİVİ
            </span>
            <h2 className="mt-3 leading-[0.98] text-[#FFF5F0]">
              <span className="block font-[var(--font-display)] text-4xl uppercase tracking-[0.02em] sm:text-5xl">
                YERDEN YERE DÜŞEN
              </span>
              <span className="block font-[var(--font-serif)] text-5xl italic font-bold text-[#FF202E] neon-text-glow sm:text-6xl">
                Son Bölümler
              </span>
            </h2>
            <p className="mt-3 text-sm text-[#FFF5F0]/75 sm:text-base">
              İzlerken kendini de sahnede bulabilirsin.
            </p>
          </AnimatedText>

          <AnimatedText delay={0.1}>
            <NeonButton
              variant="secondary"
              href={YOUTUBE_CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('youtube_channel_click')}
            >
              TÜM BÖLÜMLERİ İZLE
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </NeonButton>
          </AnimatedText>
        </div>

        {/* Asymmetric Editorial Screening Room Grid */}
        {leadEpisode && (
          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Featured Spotlight Episode */}
            <motion.article
              initial={reducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="group relative flex flex-col border border-white/15 bg-[#050505] transition-colors duration-300 hover:border-[#FF202E]/65 lg:col-span-7"
            >
              <button
                type="button"
                onClick={() => openEpisode(leadEpisode)}
                aria-label={`${leadEpisode.title} videosunu oynat`}
                className="relative aspect-video w-full cursor-pointer overflow-hidden bg-[#160303] text-left"
              >
                <img
                  src={leadEpisode.thumbnailUrl}
                  onError={(e) => {
                    const img = e.currentTarget;
                    if (img.src !== leadEpisode.fallbackThumbnailUrl) {
                      img.src = leadEpisode.fallbackThumbnailUrl;
                    }
                  }}
                  alt={leadEpisode.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/25 to-transparent opacity-80 transition-opacity group-hover:opacity-60"
                />

                <span className="absolute top-4 left-4 border border-[#FF202E]/70 bg-[#050505]/85 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#FFF5F0]">
                  {leadEpisode.episodeLabel}
                </span>

                <span
                  aria-hidden="true"
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#FFF5F0]/45 bg-[#FF202E]/90 text-[#FFF5F0] shadow-[0_0_30px_rgba(255,32,46,0.8)] transition-transform duration-300 group-hover:scale-110">
                    <Play className="ml-0.5 h-7 w-7 fill-current" />
                  </span>
                </span>
              </button>

              <div className="flex flex-1 flex-col justify-between p-6">
                <h3 className="font-[var(--font-serif)] text-2xl font-bold leading-snug text-[#FFF5F0] transition-colors group-hover:text-[#FF202E] sm:text-3xl">
                  <button
                    type="button"
                    onClick={() => openEpisode(leadEpisode)}
                    className="cursor-pointer text-left"
                  >
                    {leadEpisode.title}
                  </button>
                </h3>
                {leadEpisode.guests && (
                  <p className="mt-2 font-mono text-xs uppercase tracking-[0.18em] text-[#FFB347]">
                    KONUK: {leadEpisode.guests}
                  </p>
                )}
              </div>
            </motion.article>

            {/* Secondary Stacked Episodes */}
            <div className="flex flex-col gap-6 lg:col-span-5">
              {secondaryEpisodes.map((ep, index) => (
                <motion.article
                  key={ep.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: (index + 1) * 0.1 }}
                  className="group grid grid-cols-1 border border-white/15 bg-[#050505] transition-colors duration-300 hover:border-[#FF202E]/65 sm:grid-cols-12 lg:flex-1"
                >
                  <button
                    type="button"
                    onClick={() => openEpisode(ep)}
                    aria-label={`${ep.title} videosunu oynat`}
                    className="relative aspect-video w-full cursor-pointer overflow-hidden bg-[#160303] sm:col-span-5 sm:aspect-auto sm:h-full"
                  >
                    <img
                      src={ep.thumbnailUrl}
                      onError={(e) => {
                        const img = e.currentTarget;
                        if (img.src !== ep.fallbackThumbnailUrl) {
                          img.src = ep.fallbackThumbnailUrl;
                        }
                      }}
                      alt={ep.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 flex items-center justify-center bg-black/25"
                    >
                      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#FFF5F0]/40 bg-[#FF202E]/90 text-[#FFF5F0] shadow-[0_0_20px_rgba(255,32,46,0.75)] transition-transform duration-300 group-hover:scale-110">
                        <Play className="ml-0.5 h-4 w-4 fill-current" />
                      </span>
                    </span>
                  </button>

                  <div className="flex flex-col justify-center p-5 sm:col-span-7">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#FF202E]">
                      {ep.episodeLabel}
                    </span>
                    <h3 className="mt-1.5 font-[var(--font-serif)] text-xl font-bold leading-snug text-[#FFF5F0] transition-colors group-hover:text-[#FF202E]">
                      <button
                        type="button"
                        onClick={() => openEpisode(ep)}
                        className="cursor-pointer text-left"
                      >
                        {ep.title}
                      </button>
                    </h3>
                    {ep.guests && (
                      <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#FFB347]/85">
                        {ep.guests}
                      </p>
                    )}
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        )}

        {/* Bottom Audience Conversion Bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-6 border border-white/10 bg-[#050505] p-6 sm:flex-row sm:p-8">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#FFB347]">
              EKRANDAN İZLEMEK YETMEZ
            </p>
            <p className="mt-1 font-[var(--font-serif)] text-2xl italic font-bold text-[#FFF5F0] sm:text-3xl">
              Bir sonraki bölümde kahkahayı yerinden yaşa.
            </p>
          </div>
          <NeonButton
            href="#apply"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="w-full shrink-0 sm:w-auto"
          >
            <Ticket className="h-4 w-4" aria-hidden="true" />
            SEYİRCİ OL
          </NeonButton>
        </div>
      </div>

      {/* Accessible YouTube Modal */}
      <AnimatePresence>
        {activeEpisode && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeEpisode.title}
            onClick={() => setActiveEpisode(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#050505]/92 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={reducedMotion ? false : { scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={reducedMotion ? undefined : { scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl border border-[#FF202E]/40 bg-[#050505] shadow-[0_25px_90px_rgba(255,32,46,0.25)]"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-6">
                <div className="pr-4">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#FF202E]">
                    {activeEpisode.episodeLabel}
                  </span>
                  <h3 className="line-clamp-1 font-[var(--font-serif)] text-lg font-bold text-[#FFF5F0]">
                    {activeEpisode.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveEpisode(null)}
                  aria-label="Videoyu kapat"
                  className="cursor-pointer rounded-sm border border-white/15 bg-[#160303] p-2 text-[#FFF5F0] transition-colors hover:border-[#FF202E] hover:text-[#FF202E]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="aspect-video w-full bg-black">
                <iframe
                  src={`https://www.youtube.com/embed/${activeEpisode.videoId}?autoplay=1&rel=0`}
                  title={activeEpisode.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
