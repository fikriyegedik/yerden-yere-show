import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Ticket } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import harnessImg from '../assets/show-harness.jpg';
import { showCredits } from '../data/socialLinks';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { trackEvent } from '../lib/analytics';
import { AnimatedText } from './AnimatedText';
import { NeonButton } from './NeonButton';

gsap.registerPlugin(ScrollTrigger);

const SHOW_ACTS = [
  {
    num: '01',
    title: 'DOĞAÇLAMA AÇILIŞ',
    detail:
      'Hazırlanmış sıkıcı monologlar yok. Sahneye adım atıldığı an salonun enerjisine göre şekillenen anlık bir başlangıç.',
  },
  {
    num: '02',
    title: 'ÜNLÜ KONUKLAR',
    detail:
      'Klasik koltuk sohbetleri yerine konukların da neyle karşılaşacağını bilmediği, sürpriz görevler ve ters köşe sorular.',
  },
  {
    num: '03',
    title: 'SEYİRCİ OYUNLARI',
    detail:
      'İzleyici sadece koltukta oturan kişi değil; bir anda mikrofonu elinde bulup gecenin yıldızına dönüşen başrol.',
  },
  {
    num: '04',
    title: 'KURALSIZ FİNAL',
    detail:
      'Her an değişebilecek akış, sansürsüz mizah ve salonu kahkahaya boğan beklenmedik bir kapanış.',
  },
];

const MARQUEE_ITEMS = [
  'KLASİK BİR TALK SHOW DEĞİL',
  'ÜNLÜ KONUKLAR',
  'DOĞAÇLAMA SKEÇLER',
  'SEYİRCİ OYUNLARI',
  'KURALSIZ & SANSÜRSÜZ',
  'CANLI PERFORMANS',
];

export function ShowIntro() {
  const reducedMotion = useReducedMotion();
  const [activeAct, setActiveAct] = useState(0);
  const photoWrapRef = useRef<HTMLDivElement>(null);
  const photoImgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (reducedMotion || !photoWrapRef.current || !photoImgRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        photoWrapRef.current,
        { clipPath: 'inset(12% 0% 12% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: photoWrapRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      );

      gsap.to(photoImgRef.current, {
        yPercent: -8,
        ease: 'none',
        scrollTrigger: {
          trigger: photoWrapRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, photoWrapRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const scrollToApply = () => {
    trackEvent('show_intro_cta_click');
    document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="show-intro"
      className="relative overflow-hidden bg-gradient-to-b from-[#050505] via-[#120305] to-[#160303]/70 py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-[#35080C]/45 blur-[140px]"
      />
      {/* Kinetic Marquee */}
      <div
        aria-hidden="true"
        className="mb-16 border-y border-white/10 bg-[#050505]/90 py-3.5 overflow-hidden"
      >
        <div
          className={`flex w-max items-center gap-10 whitespace-nowrap font-[var(--font-serif)] text-lg italic tracking-wider text-[#FFF5F0]/80 ${
            reducedMotion ? '' : 'animate-[marquee_26s_linear_infinite]'
          }`}
        >
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-10">
              <span>{item}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF202E] shadow-[0_0_8px_#FF202E]" />
            </span>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Editorial Manifesto + Interactive 4 Acts */}
          <div className="lg:col-span-6">
            <AnimatedText>
              <span className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#FFB347]">
                02 — PROGRAMIN RUHU
              </span>
              <h2 className="mt-3 leading-[0.98] text-[#FFF5F0]">
                <span className="block font-[var(--font-display)] text-4xl uppercase tracking-[0.02em] sm:text-5xl">
                  BURADA HER ŞEY
                </span>
                <span className="block font-[var(--font-serif)] text-5xl italic font-bold text-[#FF202E] neon-text-glow sm:text-6xl">
                  Planlı Değil.
                </span>
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-[#FFF5F0]/80 sm:text-base">
                Ünlü konuklar, doğaçlama skeçler, seyirci oyunları ve her an değişebilecek bir gece.
                Kuralsız, sansürsüz ve tamamen anlık gelişen bir sahne deneyimi.
              </p>
            </AnimatedText>

            {/* Interactive 4 Acts Accordion */}
            <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
              {SHOW_ACTS.map((act, index) => {
                const isOpen = activeAct === index;
                return (
                  <div key={act.num} className="py-3.5">
                    <button
                      type="button"
                      onClick={() => setActiveAct(index)}
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-center justify-between text-left"
                    >
                      <span className="flex items-baseline gap-4">
                        <span
                          className={`font-mono text-xs ${
                            isOpen ? 'text-[#FF202E]' : 'text-[#FFB347]/65'
                          }`}
                        >
                          {act.num}
                        </span>
                        <span
                          className={`font-[var(--font-serif)] text-xl font-bold tracking-wide transition-colors sm:text-2xl ${
                            isOpen ? 'text-[#FFF5F0]' : 'text-[#FFF5F0]/65 hover:text-[#FFF5F0]'
                          }`}
                        >
                          {act.title}
                        </span>
                      </span>
                      <span
                        className={`text-lg font-light transition-transform duration-300 ${
                          isOpen ? 'rotate-45 text-[#FF202E]' : 'text-[#FFF5F0]/45'
                        }`}
                        aria-hidden="true"
                      >
                        +
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={reducedMotion ? false : { opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={reducedMotion ? undefined : { opacity: 0, height: 0 }}
                          transition={{ duration: 0.28 }}
                          className="overflow-hidden"
                        >
                          <p className="pt-2.5 pl-8 text-sm leading-relaxed text-[#FFF5F0]/75">
                            {act.detail}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Credits + CTA */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-6">
              <div className="flex flex-wrap gap-6">
                {showCredits.map((credit) => (
                  <div key={credit.role}>
                    <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFB347]">
                      {credit.role}
                    </div>
                    <div className="mt-0.5 text-xs font-bold uppercase tracking-wider text-[#FFF5F0]">
                      {credit.name}
                    </div>
                  </div>
                ))}
              </div>

              <NeonButton
                href="#apply"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToApply();
                }}
              >
                <Ticket className="h-4 w-4" aria-hidden="true" />
                SEYİRCİ OL
              </NeonButton>
            </div>
          </div>

          {/* Right: GSAP Curtain-Clip Revealed Stage Photo */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <div className="relative mx-auto max-w-xl">
              <div
                aria-hidden="true"
                className="absolute -inset-4 -z-10 bg-gradient-to-tr from-[#FF202E]/25 via-[#35080C]/40 to-[#FFB347]/20 blur-2xl"
              />
              <div
                ref={photoWrapRef}
                className="relative overflow-hidden border border-white/15 bg-[#050505] shadow-[0_25px_75px_rgba(0,0,0,0.85)]"
              >
                <img
                  ref={photoImgRef}
                  src={harnessImg}
                  alt="Onur Yaprakçı Yerden Yere Show sahnesinde halatla asılı performans sergilerken"
                  loading="lazy"
                  className="aspect-[4/5] w-full scale-105 object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-80"
                />
                <div className="absolute right-5 bottom-5 left-5 flex items-end justify-between gap-4">
                  <p className="font-[var(--font-serif)] text-xl italic text-[#FFF5F0] sm:text-2xl">
                    “Sahneye adım attığın an kurallar biter.”
                  </p>
                  <span className="shrink-0 border border-[#FF202E]/50 bg-[#050505]/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-[#FF202E]">
                    CANLI
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
