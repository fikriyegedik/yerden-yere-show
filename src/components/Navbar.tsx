import { AnimatePresence, motion } from 'framer-motion';
import { Ticket, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import logoImg from '../assets/yerden-yere-logo.jpg';
import { legalLinks, socialLinks } from '../data/socialLinks';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { trackEvent } from '../lib/analytics';
import { NeonButton } from './NeonButton';

const NAV_ITEMS = [
  { id: 'hero', num: '01', label: 'Sahne Girişi' },
  { id: 'show-intro', num: '02', label: 'Programı Tanı' },
  { id: 'kaos-lab', num: '03', label: 'Kaosun Anatomisi' },
  { id: 'guests', num: '04', label: 'Son Konuklar' },
  { id: 'stage-vibe', num: '05', label: 'Kulis' },
  { id: 'event-info', num: '06', label: 'Gösteri' },
  { id: 'episodes', num: '07', label: 'Bölümler' },
  { id: 'apply', num: '08', label: 'Seyirci Ol' },
];

export function Navbar() {
  const reducedMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('hero');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 }
    );

    for (const item of NAV_ITEMS) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  const handleNavClick = (id: string) => {
    setDrawerOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled ? 'bg-[#050505]/70 backdrop-blur-md' : 'bg-transparent'
        }`}
      >
        <nav
          aria-label="Ana menü"
          className="mx-auto grid h-16 max-w-7xl grid-cols-3 items-center px-5 sm:px-8 md:h-20"
        >
          {/* Left: Minimal Two-Line Icon Only (No "MENÜ" text) */}
          <div className="flex items-center justify-start">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-expanded={drawerOpen}
              aria-controls="left-navigation-drawer"
              aria-label="Navigasyonu aç"
              className="group cursor-pointer p-2 -ml-2 text-[#FFF5F0]/85 transition-colors hover:text-[#FFF5F0]"
            >
              <span className="flex w-6 flex-col gap-[6px]" aria-hidden="true">
                <span className="h-[1.5px] w-6 bg-current transition-all duration-300 group-hover:w-4" />
                <span className="h-[1.5px] w-4 bg-current transition-all duration-300 group-hover:w-6 group-hover:bg-[#FF202E]" />
              </span>
            </button>
          </div>

          {/* Center: Official Neon Logo */}
          <div className="flex items-center justify-center">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('hero');
              }}
              aria-label="Yerden Yere Show Ana Sayfa"
              className="group inline-flex items-center"
            >
              <img
                src={logoImg}
                alt="Yerden Yere Show"
                className="h-9 w-auto sm:h-11 mix-blend-screen transition-transform duration-300 group-hover:scale-105"
              />
            </a>
          </div>

          {/* Right: Single Clean CTA */}
          <div className="flex items-center justify-end">
            <NeonButton
              href="#apply"
              onClick={(e) => {
                e.preventDefault();
                trackEvent('nav_cta_click');
                handleNavClick('apply');
              }}
              className="!px-3.5 !py-2 !text-[10px] sm:!px-5 sm:!py-2.5 sm:!text-xs"
            >
              <Ticket className="h-3.5 w-3.5" aria-hidden="true" />
              <span>SEYİRCİ OL</span>
            </NeonButton>
          </div>
        </nav>
      </header>

      {/* Airy, Borderless Transparent Left Overlay Menu */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 z-50 bg-[#050505]/75 backdrop-blur-xl"
          >
            <motion.aside
              id="left-navigation-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Sahne navigasyonu"
              initial={reducedMotion ? false : { x: -32, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={reducedMotion ? undefined : { x: -24, opacity: 0 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-sm flex-col justify-between bg-transparent px-8 py-8 sm:px-12 sm:py-10"
            >
              <div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Menüyü kapat"
                  className="cursor-pointer p-2 -ml-2 text-[#FFF5F0]/70 transition-colors hover:text-[#FF202E]"
                >
                  <X className="h-6 w-6 stroke-[1.5]" />
                </button>

                <ul className="mt-12 space-y-4">
                  {NAV_ITEMS.map((item, idx) => {
                    const isActive = activeSection === item.id;
                    return (
                      <motion.li
                        key={item.id}
                        initial={reducedMotion ? false : { opacity: 0, x: -14 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.05 + idx * 0.04, duration: 0.3 }}
                      >
                        <a
                          href={`#${item.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            handleNavClick(item.id);
                          }}
                          className={`group inline-flex items-baseline gap-4 transition-all ${
                            isActive
                              ? 'text-[#FFF5F0]'
                              : 'text-[#FFF5F0]/55 hover:text-[#FFF5F0]'
                          }`}
                        >
                          <span
                            className={`font-mono text-[11px] transition-colors ${
                              isActive
                                ? 'text-[#FF202E]'
                                : 'text-[#FFF5F0]/30 group-hover:text-[#FF202E]'
                            }`}
                          >
                            {item.num}
                          </span>
                          <span className="font-[var(--font-serif)] text-3xl font-semibold italic tracking-wide transition-transform duration-300 group-hover:translate-x-1.5 sm:text-4xl">
                            {item.label}
                          </span>
                        </a>
                      </motion.li>
                    );
                  })}
                </ul>
              </div>

              <div className="space-y-3">
                <div className="flex flex-wrap gap-5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#FFF5F0]/50">
                  {socialLinks.map((s) => (
                    <a
                      key={s.id}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackEvent('social_link_click', { platform: s.id })}
                      className="transition-colors hover:text-[#FFF5F0]"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
                <a
                  href={`mailto:${legalLinks.contactEmail}`}
                  className="block text-xs text-[#FFF5F0]/40 transition-colors hover:text-[#FFF5F0]/80"
                >
                  {legalLinks.contactEmail}
                </a>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
