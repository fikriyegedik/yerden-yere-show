import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, Clock, MapPin, Ticket } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { activeEvent, fallbackEventAnnouncement } from '../data/events';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { trackEvent } from '../lib/analytics';
import { AnimatedText } from './AnimatedText';
import { NeonButton } from './NeonButton';

gsap.registerPlugin(ScrollTrigger);

export function EventInfo() {
  const reducedMotion = useReducedMotion();
  const ticketRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !ticketRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ticketRef.current,
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: ticketRef.current,
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, ticketRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const scrollToApply = () => {
    trackEvent('event_cta_click');
    document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth' });
  };

  const hasActiveEvent = Boolean(activeEvent && activeEvent.isActive);

  return (
    <section
      id="event-info"
      className="relative overflow-hidden border-y border-white/10 bg-[#050505] py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(53,8,12,0.45)_0%,transparent_70%)]"
      />
      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {hasActiveEvent && activeEvent ? (
          /* Physical Theater Ticket Box */
          <div
            ref={ticketRef}
            className="relative mx-auto overflow-hidden rounded-xl border border-white/20 bg-[#0c0506] shadow-[0_24px_80px_rgba(0,0,0,0.9)]"
          >
            {/* Left & Right Ticket Punch Notches (Desktop) */}
            <div
              aria-hidden="true"
              className="absolute top-1/2 -left-5 z-20 hidden h-10 w-10 -translate-y-1/2 rounded-full border border-white/20 bg-[#050505] md:block"
            />
            <div
              aria-hidden="true"
              className="absolute top-1/2 -right-5 z-20 hidden h-10 w-10 -translate-y-1/2 rounded-full border border-white/20 bg-[#050505] md:block"
            />

            {/* Top & Bottom Perforation Cutout Hints (Desktop tear line) */}
            <div
              aria-hidden="true"
              className="absolute -top-3 left-[66.666%] z-20 hidden h-6 w-6 -translate-x-1/2 rounded-full border border-white/20 bg-[#050505] md:block"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-3 left-[66.666%] z-20 hidden h-6 w-6 -translate-x-1/2 rounded-full border border-white/20 bg-[#050505] md:block"
            />

            <div className="grid grid-cols-1 md:grid-cols-12">
              {/* Main Ticket Left Section */}
              <div className="p-7 sm:p-10 md:col-span-8 md:border-r md:border-dashed md:border-white/20">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="border border-[#FF202E]/50 bg-[#050505] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.26em] text-[#FF202E]">
                    {activeEvent.badge}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FFF5F0]/45">
                    06 — GÖSTERİ BİLETİ
                  </span>
                </div>

                <h2 className="mt-5 font-[var(--font-display)] text-4xl uppercase tracking-wide text-[#FFF5F0] sm:text-5xl md:text-6xl">
                  {activeEvent.title}
                </h2>

                <div className="mt-8 grid grid-cols-1 gap-6 border-t border-white/10 pt-7 sm:grid-cols-3">
                  <div>
                    <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#FFF5F0]/50">
                      <Calendar className="h-3.5 w-3.5 text-[#FF202E]" aria-hidden="true" />
                      <span>TARİH</span>
                    </div>
                    <div className="mt-1.5 font-[var(--font-serif)] text-2xl font-bold text-[#FFF5F0]">
                      {activeEvent.date}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#FFF5F0]/50">
                      <Clock className="h-3.5 w-3.5 text-[#FF202E]" aria-hidden="true" />
                      <span>SAAT</span>
                    </div>
                    <div className="mt-1.5 font-[var(--font-serif)] text-2xl font-bold text-[#FFF5F0]">
                      {activeEvent.time}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#FFF5F0]/50">
                      <MapPin className="h-3.5 w-3.5 text-[#FF202E]" aria-hidden="true" />
                      <span>MEKÂN</span>
                    </div>
                    <div className="mt-1.5 font-[var(--font-serif)] text-2xl font-bold text-[#FFF5F0]">
                      {activeEvent.venue}
                    </div>
                  </div>
                </div>
              </div>

              {/* Ticket Tear-Off Stub Right Section */}
              <div className="relative flex flex-col items-center justify-center border-t border-dashed border-white/20 bg-white/[0.025] p-7 text-center sm:p-8 md:col-span-4 md:border-t-0">
                <p className="font-[var(--font-serif)] text-xl italic text-[#FFF5F0]">
                  {activeEvent.note}
                </p>

                {activeEvent.ctaLabel && (
                  <div className="mt-6 w-full">
                    <NeonButton
                      href="#apply"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToApply();
                      }}
                      className="w-full py-4"
                    >
                      <Ticket className="h-4 w-4" aria-hidden="true" />
                      {activeEvent.ctaLabel}
                    </NeonButton>
                  </div>
                )}

                {/* Subtle Ticket Barcode / Serial Accent */}
                <div className="mt-6 flex flex-col items-center gap-1.5">
                  <div className="flex h-5 items-stretch gap-[2px] opacity-35" aria-hidden="true">
                    {[3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 4, 2, 1, 3, 2, 1].map((w, i) => (
                      <span
                        key={i}
                        className="bg-[#FFF5F0]"
                        style={{ width: `${w}px` }}
                      />
                    ))}
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.26em] text-[#FFF5F0]/45">
                    YERDEN YERE • İSTANBUL
                  </span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <AnimatedText className="text-center">
            <span className="inline-block border border-white/20 bg-[#050505] px-4 py-1 text-[11px] font-bold uppercase tracking-[0.28em] text-[#FFF5F0]/75">
              {fallbackEventAnnouncement.badge}
            </span>
            <h2 className="mt-4 font-[var(--font-serif)] text-4xl font-bold italic text-[#FFF5F0] sm:text-5xl">
              {fallbackEventAnnouncement.title}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base text-[#FFF5F0]/75">
              {fallbackEventAnnouncement.note}
            </p>
            <div className="mt-8">
              <NeonButton
                href="#apply"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToApply();
                }}
              >
                <Ticket className="h-4 w-4" aria-hidden="true" />
                {fallbackEventAnnouncement.ctaLabel}
              </NeonButton>
            </div>
          </AnimatedText>
        )}
      </div>
    </section>
  );
}
