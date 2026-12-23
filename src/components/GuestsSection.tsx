import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Play, Users, X } from 'lucide-react';
import { RECENT_GUESTS, type GuestAppearance } from '../data/guests';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { trackEvent } from '../lib/analytics';
import { gsap } from '../lib/gsap';
import { AnimatedText } from './AnimatedText';

export function GuestsSection() {
  const [hoveredId, setHoveredId] = useState<string>(RECENT_GUESTS[0].id);
  const [activeGuest, setActiveGuest] = useState<GuestAppearance | null>(null);

  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const previewGuest =
    RECENT_GUESTS.find((g) => g.id === hoveredId) ?? RECENT_GUESTS[0];

  useEffect(() => {
    if (reduced) return;
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      if (window.innerWidth >= 1024 && listRef.current && previewRef.current) {
        gsap.fromTo(
          listRef.current,
          { y: 28 },
          {
            y: -22,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.9,
            },
          },
        );
        gsap.fromTo(
          previewRef.current,
          { y: -24 },
          {
            y: 26,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.9,
            },
          },
        );
      }
    }, section);

    return () => ctx.revert();
  }, [reduced]);

  useEffect(() => {
    if (!activeGuest) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveGuest(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeGuest]);

  const openGuestVideo = (guest: GuestAppearance) => {
    trackEvent('episode_open', { videoId: guest.videoId, source: 'guests_section' });
    setActiveGuest(guest);
  };

  return (
    <section
      ref={sectionRef}
      id="guests"
      className="relative overflow-hidden border-t border-[#FFF5F0]/10 bg-[#050505] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/3 h-80 w-80 rounded-full bg-[#35080C]/45 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedText>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.22em] text-[#FF9E3D]">
                <Users className="h-3.5 w-3.5 text-[#FF202E]" />
                04 — SAHNEDEN GEÇENLER
              </span>
              <h2 className="mt-3 font-display text-5xl font-extrabold uppercase leading-[0.94] tracking-tight text-[#FFF5F0] sm:text-6xl">
                SON GELEN{' '}
                <span className="font-serif italic font-bold tracking-normal text-[#FF202E]">
                  Konuklar
                </span>
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#FFF5F0]/70">
              Yerden Yere sahnesine konuk olan isimler ve yer aldıkları bölümler.
            </p>
          </div>
        </AnimatedText>

        <div className="mt-14 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Interactive Guest Roster List */}
          <div
            ref={listRef}
            className="divide-y divide-[#FFF5F0]/12 border-y border-[#FFF5F0]/12 lg:col-span-7 will-change-transform"
          >
            {RECENT_GUESTS.map((guest) => {
              const isActive = guest.id === hoveredId;
              return (
                <button
                  key={guest.id}
                  type="button"
                  onMouseEnter={() => setHoveredId(guest.id)}
                  onFocus={() => setHoveredId(guest.id)}
                  onClick={() => openGuestVideo(guest)}
                  className="group flex w-full items-center justify-between gap-4 py-6 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF202E]"
                >
                  <div className="flex items-baseline gap-4 sm:gap-6">
                    <span
                      className={`font-mono text-xs tracking-[0.2em] transition-colors ${isActive ? 'text-[#FF202E]' : 'text-[#FFF5F0]/40'
                        }`}
                    >
                      {guest.order}
                    </span>
                    <div>
                      <h3
                        className={`font-display text-3xl font-extrabold uppercase tracking-tight transition-all sm:text-5xl ${isActive
                          ? 'text-[#FFF5F0] translate-x-1.5'
                          : 'text-[#FFF5F0]/60 group-hover:text-[#FFF5F0]'
                          }`}
                      >
                        {guest.name}
                      </h3>
                      <span className="mt-1 inline-block font-mono text-[11px] tracking-[0.18em] text-[#FF9E3D]">
                        {guest.episodeLabel}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-all ${isActive
                      ? 'border-[#FF202E] bg-[#FF202E] text-[#FFF5F0] shadow-[0_0_20px_rgba(255,32,46,0.5)]'
                      : 'border-[#FFF5F0]/20 text-[#FFF5F0]/60 group-hover:border-[#FF202E] group-hover:text-[#FFF5F0]'
                      }`}
                  >
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Live Hover Spotlight Preview Frame */}
          <div ref={previewRef} className="lg:col-span-5 will-change-transform">
            <button
              type="button"
              onClick={() => openGuestVideo(previewGuest)}
              className="group relative w-full overflow-hidden rounded-sm border border-[#FF202E]/35 bg-[#160303] p-2.5 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF202E]"
            >
              <div className="mb-2 flex items-center justify-between px-1 font-mono text-[10px] tracking-[0.2em] text-[#FFF5F0]/60">
                <span>KONUK // {previewGuest.order}</span>
                <span className="text-[#FF202E]">{previewGuest.episodeLabel}</span>
              </div>

              <div className="relative aspect-video overflow-hidden rounded-sm">
                <img
                  src={previewGuest.thumbnailUrl}
                  alt={`${previewGuest.name} - ${previewGuest.episodeLabel}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#050505]/85 via-transparent to-transparent"
                />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#FFF5F0]/40 bg-[#050505]/80 text-[#FFF5F0] backdrop-blur-sm transition group-hover:scale-110 group-hover:border-[#FF202E] group-hover:bg-[#FF202E]">
                    <Play className="ml-0.5 h-6 w-6 fill-current" />
                  </span>
                </span>
                <span className="absolute bottom-3 left-3 font-mono text-xs tracking-wider text-[#FFF5F0]">
                  {previewGuest.name.toUpperCase()} — İZLE
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Guest Episode Video Modal */}
      {activeGuest && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeGuest.name} - ${activeGuest.episodeLabel}`}
          onClick={() => setActiveGuest(null)}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#050505]/92 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-sm border border-[#FF202E]/40 bg-[#050505] shadow-[0_0_60px_rgba(255,32,46,0.25)]"
          >
            <div className="flex items-center justify-between border-b border-[#FFF5F0]/10 px-4 py-3 sm:px-6">
              <span className="truncate font-display text-lg font-bold uppercase tracking-wide text-[#FFF5F0]">
                {activeGuest.name} — {activeGuest.episodeLabel}
              </span>
              <button
                type="button"
                onClick={() => setActiveGuest(null)}
                aria-label="Videoyu kapat"
                className="ml-4 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-[#FFF5F0]/20 text-[#FFF5F0] transition hover:border-[#FF202E] hover:bg-[#FF202E] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF202E]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="aspect-video w-full bg-black">
              <iframe
                src={`https://www.youtube.com/embed/${activeGuest.videoId}?autoplay=1&rel=0`}
                title={`${activeGuest.name} - ${activeGuest.episodeLabel}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
