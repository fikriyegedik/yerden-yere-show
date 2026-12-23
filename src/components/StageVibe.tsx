import { AnimatePresence, motion } from 'framer-motion';
import { Mic2, Sparkles, Users } from 'lucide-react';
import { useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { AnimatedText } from './AnimatedText';

const VIBE_MODES = [
  {
    id: 'front-row',
    label: 'Ön Sıra Riski',
    icon: Users,
    quote: '“Ön sıraya oturup sadece izleyeceğini sanıyorsan, yanılıyorsun.”',
    note: 'Sahne ışığı bir anda senin üzerine dönebilir. Her gece salondan çıkan sürpriz anlar gösterinin gerçek yakıtıdır.',
  },
  {
    id: 'mic',
    label: 'Mikrofon Uzatılırsa',
    icon: Mic2,
    quote: '“Hazır cevapların yoksa bile, dürüstlüğün geceyi kurtarır.”',
    note: 'Doğaçlama skeçler ve seyirci oyunları tam da o an verilen tepkilerden doğar; kurgu yok, tekrar çekim yok.',
  },
  {
    id: 'backstage',
    label: 'Kulis Fısıltısı',
    icon: Sparkles,
    quote: '“Ünlü konuklar bile perde arkasında neyle karşılaşacağını bilmiyor.”',
    note: 'Klasik tanıtım sohbetleri yerine anlık oyunlar, ters köşeler ve kuralsız bir sahne enerjisi.',
  },
];

export function StageVibe() {
  const reducedMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState(VIBE_MODES[0].id);
  const current = VIBE_MODES.find((m) => m.id === selectedId) ?? VIBE_MODES[0];

  return (
    <section
      id="stage-vibe"
      className="relative overflow-hidden border-t border-white/10 bg-gradient-to-b from-[#160303]/75 via-[#1c0407]/85 to-[#160303]/60 py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF202E]/10 blur-[130px]"
      />
      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <AnimatedText className="text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#FFB347]">
            05 — KULİS & ATMOSFER
          </span>
          <h2 className="mt-3 font-[var(--font-serif)] text-3xl font-bold italic text-[#FFF5F0] sm:text-5xl">
            Bu Gece Sahnede Ne Olur?
          </h2>
        </AnimatedText>

        {/* Interactive Mode Switcher */}
        <div
          role="tablist"
          aria-label="Sahne atmosferi seçenekleri"
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          {VIBE_MODES.map((mode) => {
            const Icon = mode.icon;
            const active = mode.id === selectedId;
            return (
              <button
                key={mode.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(mode.id)}
                className={`inline-flex cursor-pointer items-center gap-2.5 border px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] transition-all ${
                  active
                    ? 'border-[#FF202E] bg-transparent text-[#FFF5F0] shadow-[0_0_20px_rgba(255,32,46,0.22)]'
                    : 'border-white/10 bg-transparent text-[#FFF5F0]/55 hover:border-white/30 hover:text-[#FFF5F0]'
                }`}
              >
                <Icon className={`h-4 w-4 ${active ? 'text-[#FF202E]' : 'text-[#FFF5F0]/50'}`} aria-hidden="true" />
                <span>{mode.label}</span>
              </button>
            );
          })}
        </div>

        {/* Animated Stage Note Card */}
        <div className="mt-8 border border-white/10 bg-[#050505] p-8 text-center sm:p-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.28 }}
            >
              <blockquote className="font-[var(--font-serif)] text-2xl italic leading-snug text-[#FFF5F0] sm:text-4xl">
                {current.quote}
              </blockquote>
              <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[#FFF5F0]/75 sm:text-base">
                {current.note}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
