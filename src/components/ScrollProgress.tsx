import { useEffect, useState } from 'react';

const STAGES = [
  { id: 'hero', code: '01', label: 'SAHNE' },
  { id: 'show-intro', code: '02', label: 'FORMAT' },
  { id: 'kaos-lab', code: '03', label: 'REJİ' },
  { id: 'guests', code: '04', label: 'KONUKLAR' },
  { id: 'stage-vibe', code: '05', label: 'KULİS' },
  { id: 'event-info', code: '06', label: 'GÖSTERİ' },
  { id: 'episodes', code: '07', label: 'ARŞİV' },
  { id: 'apply', code: '08', label: 'BAŞVURU' },
];

export function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState('hero');

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setProgress(pct);

      for (let i = STAGES.length - 1; i >= 0; i--) {
        const el = document.getElementById(STAGES[i].id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.45) {
            setActiveId(STAGES[i].id);
            break;
          }
        }
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Top hairline broadcast progress */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-[#FFF5F0]/5 pointer-events-none"
      >
        <div
          className="h-full bg-gradient-to-r from-[#FF202E] via-[#FF9E3D] to-[#FF202E] transition-[width] duration-100"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Right-edge Stage Cue Rail (Desktop) */}
      <aside
        aria-label="Sahne Akışı Navigasyonu"
        className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 xl:flex flex-col items-end gap-3"
      >
        <div className="mb-1 flex items-center gap-1.5 font-mono text-[10px] tracking-widest text-[#FF202E]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#FF202E] animate-pulse" />
          <span>REC</span>
        </div>

        {STAGES.map((stage) => {
          const active = activeId === stage.id;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => scrollTo(stage.id)}
              aria-label={`${stage.label} bölümüne git`}
              className="group flex items-center gap-2.5 py-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF202E]"
            >
              <span
                className={`font-mono text-[10px] tracking-widest transition-all duration-200 ${
                  active
                    ? 'opacity-100 text-[#FFF5F0] translate-x-0'
                    : 'opacity-0 translate-x-2 text-[#FFF5F0]/50 group-hover:opacity-100 group-hover:translate-x-0'
                }`}
              >
                {stage.code} {stage.label}
              </span>
              <span
                className={`block h-[2px] transition-all duration-300 ${
                  active
                    ? 'w-6 bg-[#FF202E] shadow-[0_0_10px_#FF202E]'
                    : 'w-2.5 bg-[#FFF5F0]/25 group-hover:w-4 group-hover:bg-[#FFF5F0]/60'
                }`}
              />
            </button>
          );
        })}
      </aside>
    </>
  );
}
