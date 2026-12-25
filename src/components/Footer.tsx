import logoImg from '../assets/yerden-yere-logo.jpg';
import { legalLinks, socialLinks } from '../data/socialLinks';
import { trackEvent } from '../lib/analytics';
import { NeonButton } from './NeonButton';

function SocialIcon({ id }: { id: 'instagram' | 'youtube' | 'tiktok' }) {
  if (id === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current stroke-2" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    );
  }
  if (id === 'youtube') {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-[#0c0203] pt-16 pb-24 md:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Closing Scene Banner */}
        <div className="flex flex-col items-center justify-between gap-6 border-b border-white/10 pb-12 text-center md:flex-row md:text-left">
          <div className="flex flex-col items-center gap-4 md:flex-row md:gap-6">
            <img
              src={logoImg}
              alt="Yerden Yere Show"
              className="h-14 w-auto mix-blend-screen"
              loading="lazy"
            />
            <div>
              <p className="font-serif text-2xl italic font-bold tracking-wide text-[#FFF5F0] sm:text-3xl">
                İzledin güldün, şimdi seni Canlı performansı izlemek için bekliyoruz
              </p>
              <a
                href={`mailto:${legalLinks.contactEmail}`}
                className="mt-1 inline-block text-xs font-medium text-[#FFF5F0]/65 transition-colors hover:text-[#FFB347]"
              >
                {legalLinks.contactEmail}
              </a>
            </div>
          </div>

          <NeonButton
            href="#apply"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            SEYİRCİ OL
          </NeonButton>
        </div>

        {/* Bottom Meta & Socials */}
        <div className="mt-8 flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-[#FFF5F0]/60">
            <span>{legalLinks.copyright}</span>
            <a
              href={legalLinks.kvkkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 transition-colors hover:text-[#FFF5F0]"
            >
              {legalLinks.kvkkLabel}
            </a>
          </div>

          <div className="flex items-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                onClick={() => trackEvent('social_link_click', { platform: social.id })}
                className="flex h-10 w-10 items-center justify-center border border-white/15 bg-[#160303]/60 text-[#FFF5F0]/80 transition-all hover:border-[#FF202E] hover:bg-[#35080C] hover:text-[#FFF5F0]"
              >
                <SocialIcon id={social.id} />
              </a>
            ))}
          </div>
        </div>

        {/* Sponsored By */}
        <div className="mt-8 border-t border-white/10 pt-6 text-center">
          <a
            href="https://yorkandchapel.com/"
            target="_blank"
            rel="noopener noreferrer"
            title="York and Chapel Türkiye"
            className="group inline-flex flex-col items-center gap-1 text-[#FFF5F0]/55 transition-colors hover:text-[#FFF5F0]"
          >
            <span className="text-[11px] uppercase tracking-[0.2em]">
              Sponsored by York &amp; Chapel · Web Tasarım ve Yazılım
            </span>
            <span className="text-2xl font-extrabold tracking-tight text-[#FFF5F0]/80 transition-colors group-hover:text-[#02b2ff]">
              Y&amp;C
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
