import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Radio, Shuffle, Zap } from 'lucide-react';
import { CHAOS_CHANNELS, STAGE_CUES } from '../data/chaosLab';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { trackEvent } from '../lib/analytics';
import { gsap } from '../lib/gsap';
import { AnimatedText } from './AnimatedText';

export function ChaosLab() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [cueIndex, setCueIndex] = useState(0);
  const active = CHAOS_CHANNELS[activeIndex];

  const sectionRef = useRef<HTMLElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      if (window.innerWidth >= 1024 && leftColRef.current && rightColRef.current) {
        gsap.fromTo(
          leftColRef.current,
          { y: 36 },
          {
            y: -28,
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
          rightColRef.current,
          { y: -24 },
          {
            y: 32,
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

  const handleChannelSelect = (idx: number) => {
    setActiveIndex(idx);
    trackEvent('chaos_channel_select', { channel: CHAOS_CHANNELS[idx].id });
  };

  const spinCue = () => {
    const next =
      (cueIndex + 1 + Math.floor(Math.random() * (STAGE_CUES.length - 1))) %
      STAGE_CUES.length;
    setCueIndex(next);
    trackEvent('chaos_cue_spin', { cueIndex: next });
  };

  return (
    <section
      ref={sectionRef}
      id="kaos-lab"
      className="relative overflow-hidden border-t border-[#FFF5F0]/10 bg-[#160303]/45 py-24 sm:py-32"
    >
      <div aria-hidden="true" className="stage-grid absolute inset-0 opacity-40" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedText>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.22em] text-[#FF202E]">
                <Radio className="h-3.5 w-3.5 animate-pulse" />
                03 — İNTERAKTİF REJİ MASASI
              </span>
              <h2 className="mt-3 font-display text-5xl font-extrabold uppercase tracking-tight text-[#FFF5F0] sm:text-6xl">
                KAOSUN{' '}
                <span className="font-serif italic font-bold tracking-normal text-[#FF202E]">
                  Anatomisi
                </span>
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#FFF5F0]/70">
              Kanalı değiştir, reji notlarını gör ve bir gecede sahneyi neyin
              beklediğini keşfet.
            </p>
          </div>
        </AnimatedText>

        {/* Opposing Parallax Switchboard */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div
            ref={leftColRef}
            className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 will-change-transform"
          >
            {CHAOS_CHANNELS.map((ch, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => handleChannelSelect(idx)}
                  className={`group flex items-center justify-between rounded-sm border p-4 text-left transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF202E] ${
                    isSelected
                      ? 'border-[#FF202E] bg-[#35080C]/80 shadow-[0_0_24px_rgba(255,32,46,0.22)]'
                      : 'border-[#FFF5F0]/12 bg-[#050505]/70 hover:border-[#FFF5F0]/35'
                  }`}
                >
                  <div>
                    <span className="font-mono text-[11px] tracking-[0.2em] text-[#FF9E3D]">
                      {ch.code}
                    </span>
                    <p className="mt-1 font-display text-2xl font-bold uppercase tracking-wide text-[#FFF5F0]">
                      {ch.label}
                    </p>
                  </div>
                  <span
                    className={`h-3 w-3 rounded-full transition-all ${
                      isSelected
                        ? 'bg-[#FF202E] shadow-[0_0_12px_#FF202E]'
                        : 'bg-[#FFF5F0]/15 group-hover:bg-[#FFF5F0]/40'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div
            ref={rightColRef}
            className="lg:col-span-7 flex flex-col justify-between rounded-sm border border-[#FFF5F0]/15 bg-[#050505]/90 p-6 sm:p-8 will-change-transform"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#FFF5F0]/10 pb-4">
                <span className="font-mono text-xs tracking-[0.2em] text-[#FF202E]">
                  MONITOR // {active.code}
                </span>
                <div className="flex items-center gap-2 font-mono text-xs text-[#FFF5F0]/70">
                  <Zap className="h-3.5 w-3.5 text-[#FF9E3D]" />
                  <span>KAOS SEVİYESİ: %{active.intensity}</span>
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.28 }}
                  className="mt-6"
                >
                  <h3 className="font-display text-3xl font-extrabold uppercase leading-tight text-[#FFF5F0] sm:text-4xl">
                    {active.headline}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-[#FFF5F0]/80">
                    {active.description}
                  </p>
                  <div className="mt-6 rounded-sm border-l-2 border-[#FF9E3D] bg-[#160303]/80 px-4 py-3 font-mono text-xs tracking-wide text-[#FF9E3D]">
                    {active.directorNote}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-8 border-t border-[#FFF5F0]/10 pt-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="font-mono text-xs leading-relaxed text-[#FFF5F0]/75">
                  {STAGE_CUES[cueIndex]}
                </p>
                <button
                  type="button"
                  onClick={spinCue}
                  className="shrink-0 inline-flex items-center gap-2 rounded-sm border border-[#FFF5F0]/25 bg-[#160303] px-4 py-2 font-mono text-xs font-semibold tracking-wider text-[#FFF5F0] transition hover:border-[#FF202E] hover:text-[#FF202E] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF202E]"
                >
                  <Shuffle className="h-3.5 w-3.5" />
                  <span>SAHNE EMRİ ÇEK</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
