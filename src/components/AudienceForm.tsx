import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, Loader2, Send } from 'lucide-react';
import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { legalLinks } from '../data/socialLinks';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { trackEvent } from '../lib/analytics';
import { submitAudienceApplication } from '../lib/formService';
import {
  TURKISH_MONTHS,
  audienceApplicationSchema,
  type AudienceApplicationValues,
} from '../lib/validation';
import { AnimatedText } from './AnimatedText';
import { FormSuccess } from './FormSuccess';
import { NeonButton } from './NeonButton';

const inputClasses =
  'w-full border-b border-white/20 bg-transparent px-1 py-3 text-sm text-[#FFF5F0] placeholder:text-[#FFF5F0]/30 transition-colors focus:border-[#FF202E] focus:outline-none';

const selectClasses =
  'w-full border-b border-white/20 bg-[#050505] px-1 py-3 text-sm text-[#FFF5F0] transition-colors focus:border-[#FF202E] focus:outline-none';

const labelClasses =
  'mb-1 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FFF5F0]/65';

const errorClasses = 'mt-1.5 text-xs font-medium text-[#FF202E]';

export function AudienceForm() {
  const reducedMotion = useReducedMotion();
  const formStartedRef = useRef(false);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 40 });
  const [submitState, setSubmitState] = useState<{
    status: 'idle' | 'success' | 'error';
    mode?: 'production' | 'dev-fallback';
    applicantName?: string;
    errorMessage?: string;
  }>({ status: 'idle' });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AudienceApplicationValues>({
    resolver: zodResolver(audienceApplicationSchema),
    defaultValues: {
      fullName: '',
      birthDay: '',
      birthMonth: '',
      birthYear: '',
      phone: '',
      email: '',
      city: '',
      profession: '',
      instagram: '',
      kvkkAccepted: false,
    },
  });

  const handleFormFocus = () => {
    if (!formStartedRef.current) {
      formStartedRef.current = true;
      trackEvent('form_start');
    }
  };

  const onSubmit = async (values: AudienceApplicationValues) => {
    if (isSubmitting) return;
    setSubmitState({ status: 'idle' });

    const result = await submitAudienceApplication(values);

    if (result.ok) {
      trackEvent('form_submit_success', { mode: result.mode });
      setSubmitState({
        status: 'success',
        mode: result.mode,
        applicantName: values.fullName.trim(),
      });
    } else {
      trackEvent('form_submit_error');
      setSubmitState({
        status: 'error',
        errorMessage:
          result.message || 'Başvuru sırasında bir hata oluştu. Lütfen tekrar deneyin.',
      });
    }
  };

  const onInvalid = () => {
    trackEvent('form_validation_error');
  };

  const handleReset = () => {
    reset();
    formStartedRef.current = false;
    setSubmitState({ status: 'idle' });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion || window.innerWidth < 1024) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setSpotlight({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <section
      id="apply"
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden bg-[#050505] py-24 md:py-32"
    >
      {/* Interactive Stage Follow-Spotlight */}
      {!reducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden lg:block transition-opacity duration-500"
          style={{
            background: `radial-gradient(540px circle at ${spotlight.x}% ${spotlight.y}%, rgba(255, 179, 71, 0.09), rgba(255, 32, 46, 0.07) 40%, transparent 72%)`,
          }}
        />
      )}

      <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <AnimatedText className="text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#FFB347]">
            08 — SEYİRCİ BAŞVURUSU
          </span>
          <h2 className="mt-3 leading-[0.98] text-[#FFF5F0]">
            <span className="block font-[var(--font-display)] text-4xl uppercase tracking-[0.02em] sm:text-5xl">
              SEYİRCİ KOLTUĞUNDA
            </span>
            <span className="block font-[var(--font-serif)] text-5xl italic font-bold text-[#FF202E] neon-text-glow sm:text-6xl">
              Yerini Al!
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#FFF5F0]/70 sm:text-base">
            Başvuru formunu doldurduysanız herhangi bir onay mesajı beklemeden doğrudan gösterimize
            katılabilirsiniz!
          </p>
        </AnimatedText>

        <div className="mt-12">
          {submitState.status === 'success' ? (
            <FormSuccess
              applicantName={submitState.applicantName || ''}
              mode={submitState.mode || 'production'}
              onReset={handleReset}
            />
          ) : (
            <form
              onFocus={handleFormFocus}
              onSubmit={handleSubmit(onSubmit, onInvalid)}
              noValidate
              className="border border-white/10 bg-[#050505]/70 p-6 backdrop-blur-sm sm:p-10"
            >
              {submitState.status === 'error' && submitState.errorMessage && (
                <div
                  role="alert"
                  className="mb-6 flex items-start gap-3 border border-[#FF202E]/60 bg-[#35080C]/70 p-4 text-sm text-[#FFF5F0]"
                >
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#FF202E]" aria-hidden="true" />
                  <span>{submitState.errorMessage}</span>
                </div>
              )}

              <div className="space-y-6">
                {/* Ad Soyad */}
                <div>
                  <label htmlFor="fullName" className={labelClasses}>
                    Ad Soyad <span className="text-[#FF202E]">*</span>
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    autoComplete="name"
                    placeholder="Adınız ve soyadınız"
                    aria-invalid={Boolean(errors.fullName)}
                    className={inputClasses}
                    {...register('fullName')}
                  />
                  {errors.fullName && <p className={errorClasses}>{errors.fullName.message}</p>}
                </div>

                {/* Doğum Tarihi */}
                <fieldset>
                  <legend className={labelClasses}>
                    Doğum Tarihi <span className="text-[#FF202E]">*</span>
                  </legend>
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label htmlFor="birthDay" className="sr-only">
                        Gün
                      </label>
                      <input
                        id="birthDay"
                        type="text"
                        inputMode="numeric"
                        maxLength={2}
                        placeholder="Gün"
                        aria-invalid={Boolean(errors.birthDay)}
                        className={inputClasses}
                        {...register('birthDay')}
                      />
                    </div>
                    <div>
                      <label htmlFor="birthMonth" className="sr-only">
                        Ay
                      </label>
                      <select
                        id="birthMonth"
                        aria-invalid={Boolean(errors.birthMonth)}
                        className={selectClasses}
                        {...register('birthMonth')}
                      >
                        <option value="">Ay</option>
                        {TURKISH_MONTHS.map((m) => (
                          <option key={m.value} value={m.value}>
                            {m.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="birthYear" className="sr-only">
                        Yıl
                      </label>
                      <input
                        id="birthYear"
                        type="text"
                        inputMode="numeric"
                        maxLength={4}
                        placeholder="Yıl"
                        aria-invalid={Boolean(errors.birthYear)}
                        className={inputClasses}
                        {...register('birthYear')}
                      />
                    </div>
                  </div>
                  {(errors.birthDay || errors.birthMonth || errors.birthYear) && (
                    <p className={errorClasses}>
                      {errors.birthDay?.message ||
                        errors.birthMonth?.message ||
                        errors.birthYear?.message}
                    </p>
                  )}
                </fieldset>

                {/* Telefon & E-posta */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="phone" className={labelClasses}>
                      Telefon Numarası <span className="text-[#FF202E]">*</span>
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="05XX XXX XX XX"
                      aria-invalid={Boolean(errors.phone)}
                      className={inputClasses}
                      {...register('phone')}
                    />
                    {errors.phone && <p className={errorClasses}>{errors.phone.message}</p>}
                  </div>

                  <div>
                    <label htmlFor="email" className={labelClasses}>
                      E-posta Adresi <span className="text-[#FF202E]">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      placeholder="ornek@eposta.com"
                      aria-invalid={Boolean(errors.email)}
                      className={inputClasses}
                      {...register('email')}
                    />
                    {errors.email && <p className={errorClasses}>{errors.email.message}</p>}
                  </div>
                </div>

                {/* Şehir & Meslek */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="city" className={labelClasses}>
                      Şehir <span className="text-[#FF202E]">*</span>
                    </label>
                    <input
                      id="city"
                      type="text"
                      autoComplete="address-level2"
                      placeholder="Yaşadığınız şehir"
                      aria-invalid={Boolean(errors.city)}
                      className={inputClasses}
                      {...register('city')}
                    />
                    {errors.city && <p className={errorClasses}>{errors.city.message}</p>}
                  </div>

                  <div>
                    <label htmlFor="profession" className={labelClasses}>
                      Meslek <span className="text-[#FF202E]">*</span>
                    </label>
                    <input
                      id="profession"
                      type="text"
                      placeholder="Mesleğiniz"
                      aria-invalid={Boolean(errors.profession)}
                      className={inputClasses}
                      {...register('profession')}
                    />
                    {errors.profession && (
                      <p className={errorClasses}>{errors.profession.message}</p>
                    )}
                  </div>
                </div>

                {/* Instagram Kullanıcı Adı */}
                <div>
                  <label htmlFor="instagram" className={labelClasses}>
                    Instagram Kullanıcı Adı
                  </label>
                  <input
                    id="instagram"
                    type="text"
                    placeholder="@kullaniciadi"
                    aria-invalid={Boolean(errors.instagram)}
                    className={inputClasses}
                    {...register('instagram')}
                  />
                  {errors.instagram && <p className={errorClasses}>{errors.instagram.message}</p>}
                </div>

                {/* Daha önce katıldınız mı? */}
                <fieldset>
                  <legend className={labelClasses}>
                    Daha önce bir Yerden Yere gösterisine katıldınız mı?{' '}
                    <span className="text-[#FF202E]">*</span>
                  </legend>
                  <div className="mt-2 flex gap-6">
                    <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm text-[#FFF5F0]">
                      <input
                        type="radio"
                        value="evet"
                        className="h-4 w-4 accent-[#FF202E]"
                        {...register('attendedBefore')}
                      />
                      <span>Evet</span>
                    </label>
                    <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm text-[#FFF5F0]">
                      <input
                        type="radio"
                        value="hayir"
                        className="h-4 w-4 accent-[#FF202E]"
                        {...register('attendedBefore')}
                      />
                      <span>Hayır</span>
                    </label>
                  </div>
                  {errors.attendedBefore && (
                    <p className={errorClasses}>{errors.attendedBefore.message}</p>
                  )}
                </fieldset>

                {/* KVKK */}
                <div className="border-t border-white/10 pt-5">
                  <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-[#FFF5F0]/80 sm:text-sm">
                    <input
                      type="checkbox"
                      aria-invalid={Boolean(errors.kvkkAccepted)}
                      className="mt-1 h-4 w-4 shrink-0 accent-[#FF202E]"
                      {...register('kvkkAccepted')}
                    />
                    <span>
                      <a
                        href={legalLinks.kvkkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#FFF5F0] underline underline-offset-4 hover:text-[#FF202E]"
                      >
                        {legalLinks.kvkkLabel}
                      </a>
                      &apos;ni okudum ve onaylıyorum <span className="text-[#FF202E]">*</span>
                    </span>
                  </label>
                  {errors.kvkkAccepted && (
                    <p className={errorClasses}>{errors.kvkkAccepted.message}</p>
                  )}
                </div>

                {/* Submit */}
                <div className="pt-2">
                  <NeonButton
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 text-sm"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        GÖNDERİLİYOR...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" aria-hidden="true" />
                        BAŞVUR
                      </>
                    )}
                  </NeonButton>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
