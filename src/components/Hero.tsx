import { useEffect, useRef } from 'react';
import { ChevronDown, Play, Ticket } from 'lucide-react';
import heroWide from '../assets/hero-desktop.jpg';
import heroVertical from '../assets/hero-mobile.jpg';
import { showCredits } from '../data/socialLinks';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { trackEvent } from '../lib/analytics';
import { gsap } from '../lib/gsap';
import { NeonButton } from './NeonButton';

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;

    const section = sectionRef.current;
    const bg = bgRef.current;
    const content = contentRef.current;
    if (!section || !bg || !content) return;

    const ctx = gsap.context(() => {
      // Multi-layer ScrollTrigger scrub parallax
      gsap.to(bg, {
        yPercent: 20,
        scale: 1.12,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.8,
        },
      });

      gsap.to(content, {
        y: -85,
        opacity: 0.15,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.8,
        },
      });
    }, section);

    // Subtle desktop cursor depth
    const isFine = window.matchMedia('(pointer: fine)').matches;
    const onMove = (e: MouseEvent) => {
      if (!isFine) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 14;
      const y = (e.clientY / window.innerHeight - 0.5) * 10;
      bg.style.setProperty('--mx', `${(-x).toFixed(1)}px`);
      bg.style.setProperty('--my', `${(-y).toFixed(1)}px`);
    };

    if (isFine) {
      window.addEventListener('mousemove', onMove, { passive: true });
    }

    return () => {
      ctx.revert();
      if (isFine) window.removeEventListener('mousemove', onMove);
    };
  }, [reduced]);

  const scrollTo = (id: string, ctaName: string) => {
    trackEvent('hero_cta_click', { cta: ctaName });
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex min-h-screen w-full items-end overflow-hidden bg-[#050505] pt-24 pb-14 sm:pb-20"
    >
      {/* Background Stage Photography with Scroll + Cursor Parallax */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          ref={bgRef}
          className="h-full w-full will-change-transform"
          style={{
            transform: 'translate3d(var(--mx, 0px), var(--my, 0px), 0) scale(1.04)',
          }}
        >
          <img
            src={heroWide}
            alt="Onur Yaprakçı kırmızı sahne perdesinin arasından bakıyor - Yerden Yere Show"
            fetchPriority="high"
            className="hidden md:block h-full w-full object-cover object-[68%_center]"
          />
          <img
            src={heroVertical}
            alt="Yerden Yere Show - Onur Yaprakçı"
            fetchPriority="high"
            className="block md:hidden h-full w-full object-cover object-top"
          />
        </div>

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/55 to-[#050505]/40"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#050505]/95 via-[#050505]/45 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/3 h-96 w-96 rounded-full bg-[#FFB347]/12 blur-[120px]"
        />
      </div>

      {/* Editorial Foreground Content */}
      <div
        ref={contentRef}
        className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 will-change-transform"
      >
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2.5 rounded-sm border border-[#FF202E]/45 bg-[#160303]/85 px-3.5 py-1.5 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-[#FF202E] animate-pulse" />
            <span className="font-mono text-[11px] font-medium tracking-[0.22em] text-[#FFF5F0]">
              KLASİK BİR TALK SHOW DEĞİL
            </span>
          </div>

          <h1 className="mt-5 font-serif uppercase leading-[0.9] text-[#FFF5F0]">
            <span className="block text-5xl font-extrabold tracking-tight sm:text-7xl lg:text-[5.2rem]">
              EVLADIM,
            </span>
            <span className="mt-1 block font-serif text-6xl italic font-bold leading-[0.88] tracking-normal text-[#FF202E] neon-text-glow sm:text-8xl lg:text-[6.8rem]">
              Hazır mısın!
            </span>
          </h1>

          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] tracking-[0.18em] text-[#FFF5F0]/75">
            {showCredits.map((credit, idx) => (
              <span key={credit.role} className="inline-flex items-center gap-4">
                <span>
                  {credit.role === 'SUNUCU' ? credit.name : `${credit.role}: ${credit.name}`}
                </span>
                {idx < showCredits.length - 1 && (
                  <span className="text-[#FF202E]" aria-hidden="true">
                    •
                  </span>
                )}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-row items-center gap-2.5 sm:gap-3">
            <NeonButton onClick={() => scrollTo('apply', 'seyirci_ol')}>
              <Ticket className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>SEYİRCİ OLMAK İÇİN TIKLA!</span>
            </NeonButton>

            <NeonButton
              variant="secondary"
              onClick={() => scrollTo('episodes', 'son_bolumler')}
            >
              <Play className="h-3.5 w-3.5 shrink-0 text-[#FF202E]" aria-hidden="true" />
              <span>SON BÖLÜMLERİ İZLE</span>
            </NeonButton>
          </div>
        </div>

        <div className="mt-12 hidden sm:flex items-center justify-between border-t border-[#FFF5F0]/10 pt-5">
          <p className="font-mono text-xs tracking-[0.16em] text-[#FFF5F0]/55">
            ÜNLÜ KONUKLAR • DOĞAÇLAMA SKEÇLER • SEYİRCİ OYUNLARI
          </p>
          <button
            type="button"
            onClick={() => scrollTo('show-intro', 'scroll_cue')}
            className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.18em] text-[#FFF5F0]/65 hover:text-[#FFF5F0] cursor-pointer"
          >
            <span>SAHNEYE İN</span>
            <ChevronDown className="h-4 w-4 animate-bounce text-[#FF202E]" />
          </button>
        </div>
      </div>
    </section>
  );
}
