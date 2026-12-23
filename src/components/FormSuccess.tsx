import { motion } from 'framer-motion';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { NeonButton } from './NeonButton';

interface FormSuccessProps {
  applicantName: string;
  mode: 'production' | 'dev-fallback';
  onReset: () => void;
}

export function FormSuccess({ applicantName, mode, onReset }: FormSuccessProps) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      role="status"
      aria-live="polite"
      className="relative overflow-hidden border border-[#FF202E]/50 bg-[#160303]/90 p-8 text-center shadow-[0_0_60px_rgba(255,32,46,0.2)] sm:p-12"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,32,46,0.2),transparent_65%)]"
      />

      <div className="relative z-10 mx-auto max-w-lg">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-[#FF202E]/60 bg-[#FF202E]/15 text-[#FF202E] shadow-[0_0_30px_rgba(255,32,46,0.45)]">
          <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
        </div>

        <h3 className="font-[var(--font-display)] text-2xl font-extrabold uppercase tracking-tight text-[#FFF5F0] sm:text-3xl">
          BAŞVURUN SAHNE ARKASINA ULAŞTI!
        </h3>

        <p className="mt-3 text-base font-semibold text-[#FFB347]">
          {applicantName ? `Hoş geldin ${applicantName}. ` : ''}
          Şimdilik rahat ol. Gerisini biz hallederiz.
        </p>

        <p className="mt-4 text-sm leading-relaxed text-[#FFF5F0]/80">
          Başvuru formunu doldurduysanız herhangi bir onay mesajı beklemeden doğrudan gösterimize
          katılabilirsiniz!
        </p>

        {mode === 'dev-fallback' && (
          <div className="mt-6 border border-[#FFB347]/40 bg-[#050505]/80 px-4 py-3 text-xs text-[#FFB347]">
            Geliştirme Modu Simülasyonu: Gerçek sunucu gönderimi için{' '}
            <code className="font-mono text-[#FFF5F0]">VITE_FORM_ENDPOINT</code> ortam değişkeni
            tanımlanmalıdır.
          </div>
        )}

        <div className="mt-8">
          <NeonButton variant="secondary" type="button" onClick={onReset}>
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            YENİ BAŞVURU YAP
          </NeonButton>
        </div>
      </div>
    </motion.div>
  );
}
