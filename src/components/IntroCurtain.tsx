import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import logoImg from '../assets/yerden-yere-logo.jpg';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { trackEvent } from '../lib/analytics';

interface IntroCurtainProps {
  onComplete: () => void;
}

export function IntroCurtain({ onComplete }: IntroCurtainProps) {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  });

  const containerRef = useRef<HTMLDivElement>(null);
  const leftCurtainRef = useRef<HTMLDivElement>(null);
  const rightCurtainRef = useRef<HTMLDivElement>(null);
  const leftDrapeRef = useRef<HTMLDivElement>(null);
  const rightDrapeRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const completedRef = useRef(false);

  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  const finishIntro = useCallback((skipped = false) => {
    if (completedRef.current) return;
    completedRef.current = true;
    if (skipped) {
      trackEvent('intro_skipped');
    }
    setVisible(false);
    onCompleteRef.current();
  }, []);

  const openCurtainsNow = useCallback(
    (skipped = false) => {
      if (completedRef.current) return;
      tlRef.current?.kill();

      const left = leftCurtainRef.current;
      const right = rightCurtainRef.current;
      const container = containerRef.current;
      const logo = logoRef.current;

      if (!left || !right || !container) {
        finishIntro(skipped);
        return;
      }

      const isMobile = window.innerWidth < 768;
      const fastTl = gsap.timeline({
        onComplete: () => finishIntro(skipped),
      });

      if (logo) {
        fastTl.to(logo, { opacity: 0, scale: 0.94, duration: 0.25, ease: 'power2.in' }, 0);
      }

      fastTl.to(
        left,
        {
          xPercent: -104,
          force3D: true,
          duration: isMobile ? 0.7 : 1.0,
          ease: 'power3.inOut',
        },
        0.05
      );
      fastTl.to(
        right,
        {
          xPercent: 104,
          force3D: true,
          duration: isMobile ? 0.7 : 1.0,
          ease: 'power3.inOut',
        },
        0.05
      );

      if (!isMobile) {
        fastTl.to(leftDrapeRef.current, { xPercent: -110, force3D: true, duration: 1.05, ease: 'power3.inOut' }, 0.05);
        fastTl.to(rightDrapeRef.current, { xPercent: 110, force3D: true, duration: 1.05, ease: 'power3.inOut' }, 0.05);
      }

      fastTl.to(
        container,
        {
          opacity: 0,
          duration: 0.35,
          ease: 'power2.out',
        },
        isMobile ? 0.55 : 0.85
      );
    },
    [finishIntro]
  );

  useEffect(() => {
    if (!visible || reducedMotion) {
      if (!completedRef.current) {
        completedRef.current = true;
        onCompleteRef.current();
      }
      return;
    }

    const isMobile = window.innerWidth < 768;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => finishIntro(false),
      });
      tlRef.current = tl;

      // 1. Spotlight fades in behind curtains
      tl.fromTo(
        spotlightRef.current,
        { opacity: 0, scale: 0.88 },
        { opacity: 1, scale: 1, duration: 0.6, ease: 'power2.out' }
      );

      // 2. Official neon logo flickers on
      tl.fromTo(
        logoRef.current,
        { opacity: 0, scale: 0.94 },
        { opacity: 1, scale: 1, duration: 0.2, ease: 'power2.out' },
        0.2
      )
        .to(logoRef.current, { opacity: 0.25, duration: 0.06 })
        .to(logoRef.current, { opacity: 1, duration: 0.08 })
        .to(logoRef.current, { opacity: 0.5, duration: 0.05 })
        .to(logoRef.current, { opacity: 1, duration: 0.16 });

      // 3. Short theatrical anticipation delay before curtains part
      tl.to({}, { duration: isMobile ? 0.45 : 0.65 });

      // 4. Logo fades into the stage
      tl.to(logoRef.current, {
        opacity: 0,
        scale: 1.03,
        duration: 0.45,
        ease: 'power2.inOut',
      });

      // 5. Layered velvet curtains part smoothly from center (GPU-accelerated for mobile)
      tl.to(
        leftCurtainRef.current,
        {
          xPercent: -104,
          force3D: true,
          duration: isMobile ? 0.95 : 1.35,
          ease: 'power3.inOut',
        },
        '-=0.3'
      );
      tl.to(
        rightCurtainRef.current,
        {
          xPercent: 104,
          force3D: true,
          duration: isMobile ? 0.95 : 1.35,
          ease: 'power3.inOut',
        },
        '<'
      );

      if (!isMobile) {
        tl.to(
          leftDrapeRef.current,
          { xPercent: -110, force3D: true, duration: 1.45, ease: 'power3.inOut' },
          '<'
        );
        tl.to(
          rightDrapeRef.current,
          { xPercent: 110, force3D: true, duration: 1.45, ease: 'power3.inOut' },
          '<'
        );
      }

      tl.to(
        containerRef.current,
        { opacity: 0, duration: 0.38, ease: 'power2.out' },
        '-=0.35'
      );
    }, containerRef);

    // Also allow first scroll/touch swipe to open curtains immediately
    const handleFirstInteract = () => openCurtainsNow(true);
    window.addEventListener('wheel', handleFirstInteract, { once: true, passive: true });
    window.addEventListener('touchmove', handleFirstInteract, { once: true, passive: true });

    const safetyTimer = window.setTimeout(() => finishIntro(false), 5500);

    return () => {
      window.clearTimeout(safetyTimer);
      window.removeEventListener('wheel', handleFirstInteract);
      window.removeEventListener('touchmove', handleFirstInteract);
      ctx.revert();
    };
  }, [visible, reducedMotion, finishIntro, openCurtainsNow]);

  if (!visible) return null;

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-label="Yerden Yere Show açılış perdesi"
      className="fixed inset-0 z-50 h-[100dvh] w-full overflow-hidden bg-[#050505]"
    >
      {/* Warm stage spotlight behind curtains */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,32,46,0.22)_0%,rgba(255,179,71,0.08)_30%,rgba(5,5,5,0.96)_72%)]"
      />

      {/* Secondary deeper drape layers (desktop) */}
      <div
        ref={leftDrapeRef}
        aria-hidden="true"
        className="velvet-curtain-left pointer-events-none absolute inset-y-0 left-0 hidden w-1/2 origin-left opacity-75 md:block"
      />
      <div
        ref={rightDrapeRef}
        aria-hidden="true"
        className="velvet-curtain-right pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 origin-right opacity-75 md:block"
      />

      {/* Primary velvet curtains */}
      <div
        ref={leftCurtainRef}
        aria-hidden="true"
        className="velvet-curtain-left pointer-events-none absolute inset-y-0 left-0 w-[51%] will-change-transform"
      />
      <div
        ref={rightCurtainRef}
        aria-hidden="true"
        className="velvet-curtain-right pointer-events-none absolute inset-y-0 right-0 w-[51%] will-change-transform"
      />

      <div aria-hidden="true" className="film-grain absolute inset-0 opacity-50" />

      {/* Centered Official Neon Logo */}
      <div
        ref={logoRef}
        className="pointer-events-none relative z-10 flex h-full w-full items-center justify-center px-6"
      >
        <div className="relative flex flex-col items-center">
          <div
            aria-hidden="true"
            className="absolute -inset-8 rounded-full bg-[#FF202E]/20 blur-3xl"
          />
          <img
            src={logoImg}
            alt="Yerden Yere Show"
            className="relative w-56 sm:w-80 md:w-96 mix-blend-screen select-none"
          />
        </div>
      </div>

      {/* Skip / Open Curtain Control */}
      <div className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2">
        <button
          type="button"
          onClick={() => openCurtainsNow(true)}
          className="cursor-pointer rounded-sm border border-[#FFF5F0]/25 bg-[#050505]/70 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FFF5F0]/90 backdrop-blur-md transition-all hover:border-[#FF202E] hover:text-white"
        >
          PERDEYİ AÇ
        </button>
      </div>
    </div>
  );
}
