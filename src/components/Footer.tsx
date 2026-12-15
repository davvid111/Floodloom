import React from 'react';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';

export const Footer: React.FC = () => {
  const { t } = useLanguage();
  const { brand, footer } = siteConfig;

  return (
    <footer className="bg-navy py-16 text-paper hairline-t-dark md:py-20">
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-10 pb-12 hairline-b-dark md:grid-cols-12 md:items-start">
          {/* Brand Logo & Tagline */}
          <div className="md:col-span-5">
            <img
              src={brand.logos.darkSurface}
              alt="Floodloom Official Logo"
              className="h-8 w-auto object-contain"
            />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-paper/70">
              {t(brand.tagline)}
            </p>
            <div className="mt-4 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-paper/80">
              <span className="inline-block h-1.5 w-1.5 shrink-0 bg-teal" />
              <span>{t(brand.competitionBadge)}</span>
            </div>
          </div>

          {/* Direct Contact & Repository Links */}
          <div className="md:col-span-3">
            <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-paper/50">
              DIRECT CHANNELS
            </div>
            <ul className="mt-3 space-y-2.5 font-mono text-xs">
              {footer.socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                    className="text-paper/80 transition-colors hover:text-teal"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Conrad Challenge Entry & Confidentiality Declaration */}
          <div className="md:col-span-4">
            <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-paper/50">
              CONRAD CHALLENGE STATEMENT
            </div>
            <p className="mt-3 text-xs leading-relaxed text-paper/65">
              {t(footer.declaration)}
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-3 font-mono text-[11px] text-paper/50 sm:flex-row">
          <span>{t(footer.copyright)}</span>
          <span>PRIMARY CONTACT: {brand.contactEmail}</span>
        </div>
      </div>
    </footer>
  );
};
