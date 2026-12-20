import React from 'react';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';

export const Footer: React.FC = () => {
  const { t } = useLanguage();
  const { brand, footer } = siteConfig;

  return (
    <footer
      data-nav-theme="dark"
      className="bg-[#041A28] py-16 text-white md:py-20"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 md:grid-cols-12">
          {/* Brand Logo & Concise Tagline */}
          <div className="md:col-span-5">
            <img
              src={brand.logos.darkSurface}
              alt="Floodloom Official Logo"
              className="h-8 w-auto object-contain"
            />
            <p className="mt-4 max-w-sm text-[15px] leading-[1.7] text-[#B9C8CD]">
              {t(brand.tagline)}
            </p>
            <p className="mt-4 max-w-sm text-[13px] leading-relaxed text-[#B9C8CD]/85">
              {t(footer.declaration)}
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <ul className="space-y-3 text-[15px]">
              {footer.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#E3ECEF] transition-colors hover:text-[#9BD9C9]"
                  >
                    {t(link.label)}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${brand.contactEmail}`}
                  className="text-[#9BD9C9] transition-colors hover:text-white"
                >
                  {brand.contactEmail}
                </a>
              </li>
            </ul>
          </div>

          {/* Accurate Media & Satellite Provenance */}
          <div className="md:col-span-4">
            <p className="text-[13px] leading-[1.7] text-[#B9C8CD]/85">
              {t(footer.mediaCredits)}
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 text-[13px] text-[#B9C8CD]/75 sm:flex-row">
          <span>{t(footer.copyright)}</span>
          <a
            href={brand.websiteUrl}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-white"
          >
            floodloom.us
          </a>
        </div>
      </div>
    </footer>
  );
};
