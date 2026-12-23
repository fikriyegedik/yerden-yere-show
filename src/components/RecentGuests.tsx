import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { recentGuests } from '../data/guests';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { trackEvent } from '../lib/analytics';
import { AnimatedText } from './AnimatedText';

export function RecentGuests() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="guests"
      className="relative overflow-hidden border-t border-white/10 bg-[#050505] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <AnimatedText>
            <span className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#FFF5F0]/50">
              SAHNE KONUKLARI
            </span>
            <h2 className="mt-3 leading-[0.98] text-[#FFF5F0]">
              <span className="block font-[var(--font-display)] text-4xl uppercase tracking-[0.02em] sm:text-5xl">
                SON GELEN
              </span>
              <span className="block font-[var(--font-serif)] text-5xl italic font-bold text-[#FF202E] neon-text-glow sm:text-6xl">
                Konuklar
              </span>
            </h2>
          </AnimatedText>

          <AnimatedText delay={0.1}>
            <p className="max-w-xs text-xs leading-relaxed text-[#FFF5F0]/60 sm:text-sm">
              Sahnede ter döken, doğaçlamaya yakalanan ve geceye iz bırakan isimler.
            </p>
          </AnimatedText>
        </div>

        {/* Visual Editorial Guest Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {recentGuests.map((guest, index) => (
            <motion.a
              key={guest.id}
              href={guest.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('youtube_episode_click', { video_id: guest.videoId })}
              initial={reducedMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group relative flex flex-col overflow-hidden border border-white/15 bg-[#050505] transition-colors duration-300 hover:border-[#FF202E]/65"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0c0506]">
                <img
                  src={guest.imageUrl}
                  onError={(e) => {
                    const img = e.currentTarget;
                    if (img.src !== guest.fallbackImageUrl) {
                      img.src = guest.fallbackImageUrl;
                    }
                  }}
                  alt={`${guest.name} — ${guest.episodeTag}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/25 to-transparent opacity-90"
                />

                {/* Top Episode Tag */}
                <span className="absolute top-3.5 left-3.5 border border-white/20 bg-[#050505]/85 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FFF5F0]/85 backdrop-blur-sm">
                  {guest.episodeTag}
                </span>

                {/* Bottom Guest Name Overlay */}
                <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between gap-3">
                  <div>
                    <span className="font-mono text-[10px] text-[#FF202E]">
                      {guest.num}
                    </span>
                    <h3 className="font-[var(--font-serif)] text-2xl font-bold leading-tight text-[#FFF5F0] transition-colors group-hover:text-[#FF202E] sm:text-3xl">
                      {guest.name}
                    </h3>
                  </div>

                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-white/20 bg-[#050505]/80 text-[#FFF5F0]/75 transition-all group-hover:border-[#FF202E] group-hover:bg-[#FF202E] group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
