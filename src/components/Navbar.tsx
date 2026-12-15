import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';

export const Navbar: React.FC = () => {
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 56);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isLightSurface = scrolled || mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        isLightSurface
          ? 'bg-paper/95 text-navy hairline-b-light backdrop-blur-sm'
          : 'bg-navy/65 text-paper hairline-b-dark backdrop-blur-[2px]'
      }`}
    >
      <div className="editorial-container flex h-16 items-center justify-between md:h-20">
        {/* Official Floodloom Adaptive Transparent PNG Logo (Never simplified SVG) */}
        <a
          href="#hero"
          onClick={() => setMobileOpen(false)}
          className="flex shrink-0 items-center py-1 focus:outline-none"
          aria-label="Floodloom Home"
        >
          <img
            src={
              isLightSurface
                ? siteConfig.brand.logos.lightSurface
                : siteConfig.brand.logos.darkSurface
            }
            alt="Floodloom Official Logo"
            className="h-7 w-auto object-contain md:h-8"
          />
        </a>

        {/* 6 Mandatory Desktop Navigation Anchors */}
        <nav className="hidden items-center gap-7 lg:flex xl:gap-9" aria-label="Primary Navigation">
          {siteConfig.navigation.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`group relative py-1 font-mono text-xs uppercase tracking-[0.12em] transition-colors ${
                isLightSurface
                  ? 'text-navy/80 hover:text-navy'
                  : 'text-paper/80 hover:text-paper'
              }`}
            >
              <span className="mr-1.5 text-[10px] opacity-45">{item.index}</span>
              <span>{t(item.label)}</span>
              <span className="absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left scale-x-0 bg-teal transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        {/* Right Controls: EN / 中文 Instant Switch + Mobile Drawer Toggle */}
        <div className="flex items-center gap-3">
          <div
            role="group"
            aria-label="Language Switcher"
            className={`inline-flex items-center rounded-none font-mono text-[11px] tracking-[0.1em] ${
              isLightSurface ? 'hairline-border-light' : 'hairline-border-dark'
            }`}
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-2.5 py-1.5 transition-colors ${
                lang === 'en'
                  ? 'bg-teal font-semibold text-paper'
                  : isLightSurface
                    ? 'text-navy/70 hover:text-navy'
                    : 'text-paper/75 hover:text-paper'
              }`}
              aria-pressed={lang === 'en'}
            >
              EN
            </button>
            <span
              className={`h-4 w-[1px] ${
                isLightSurface ? 'bg-navy/15' : 'bg-paper/20'
              }`}
            />
            <button
              type="button"
              onClick={() => setLang('zh')}
              className={`px-2.5 py-1.5 transition-colors ${
                lang === 'zh'
                  ? 'bg-teal font-semibold text-paper'
                  : isLightSurface
                    ? 'text-navy/70 hover:text-navy'
                    : 'text-paper/75 hover:text-paper'
              }`}
              aria-pressed={lang === 'zh'}
            >
              中文
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-none lg:hidden ${
              isLightSurface
                ? 'hairline-border-light text-navy'
                : 'hairline-border-dark text-paper'
            }`}
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Architectural Hairline Mobile Navigation Drawer (375px verified) */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="bg-paper text-navy hairline-t-light lg:hidden"
        >
          <div className="editorial-container divide-y divide-navy/10 py-2">
            {siteConfig.navigation.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between py-3.5 font-mono text-xs uppercase tracking-[0.12em] text-navy"
              >
                <span>{t(item.label)}</span>
                <span className="text-[11px] text-teal">{item.index}</span>
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};
