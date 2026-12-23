import { AnimatePresence, motion } from 'framer-motion';
import { Ticket } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NeonButton } from './NeonButton';

export function FloatingCTA() {
  const [pastHero, setPastHero] = useState(false);
  const [formInView, setFormInView] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setPastHero(window.scrollY > 520);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const applyEl = document.getElementById('apply');
    if (!applyEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setFormInView(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    observer.observe(applyEl);
    return () => observer.disconnect();
  }, []);

  const visible = pastHero && !formInView;

  const scrollToApply = () => {
    document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <>
          {/* Desktop Floating CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.25 }}
            className="fixed right-6 bottom-6 z-30 hidden md:block"
          >
            <NeonButton
              type="button"
              onClick={scrollToApply}
              className="shadow-[0_12px_40px_rgba(255,32,46,0.55)]"
            >
              <Ticket className="h-4 w-4" aria-hidden="true" />
              SEYİRCİ OL
            </NeonButton>
          </motion.div>

          {/* Mobile Compact Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.25 }}
            className="fixed right-0 bottom-0 left-0 z-30 border-t border-white/10 bg-[#050505]/92 p-3 backdrop-blur-md md:hidden"
          >
            <NeonButton type="button" onClick={scrollToApply} className="w-full py-3">
              <Ticket className="h-4 w-4" aria-hidden="true" />
              SEYİRCİ OL
            </NeonButton>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
