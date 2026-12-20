import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';

type NavSurfaceMode = 'hero-open' | 'light' | 'dark';

/**
 * Adaptive Section-Aware Navbar
 * -----------------------------------------------------------------------------
 * Samples `[data-nav-theme]` sections behind the fixed top bar on every scroll
 * tick so Logo, links, and EN / 中文 controls ALWAYS have high contrast over:
 * - Opening 4K flood hero (desktop overcast mist -> dark ink on soft mist veil;
 *   mobile dark reeds -> white ink on subtle dark veil)
 * - Unrolled #F6F3EB blanket & light product/innovation/team sections
 * - Dark #041A28 El Niño satellite storm & FEA validation sections
 */
export const Navbar: React.FC = () => {
  const { lang, setLang, t } = useLanguage();
  const [surface, setSurface] = useState<NavSurfaceMode>('hero-open');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const detectSurface = () => {
      const y = window.scrollY;
      const heroEl = document.getElementById('hero');

      // Inside opening #hero stage before blanket covers navbar
      if (heroEl) {
        const heroBottom = heroEl.offsetTop + heroEl.offsetHeight;
        if (y < heroBottom - 40) {
          // Once user begins unrolling blanket beneath navbar (y > 68), switch cleanly to warm-white
          setSurface(y > 68 ? 'light' : 'hero-open');
          return;
        }
      }

      // Sample whichever [data-nav-theme] section sits directly behind the navbar (y = 38px)
      const sections = document.querySelectorAll<HTMLElement>('[data-nav-theme]');
      const probeY = 38;
      let detected: NavSurfaceMode = 'light';
      for (const sec of sections) {
        if (sec.id === 'hero') continue;
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          const theme = sec.dataset.navTheme;
          detected = theme === 'dark' ? 'dark' : 'light';
          break;
        }
      }
      setSurface(detected);
    };

    detectSurface();
    window.addEventListener('scroll', detectSurface, { passive: true });
    window.addEventListener('resize', detectSurface, { passive: true });
    return () => {
      window.removeEventListener('scroll', detectSurface);
      window.removeEventListener('resize', detectSurface);
    };
  }, []);

  // Determine whether dark ink (#041A28) or white ink should be rendered
  const useLightInk =
    !mobileOpen && (surface === 'dark' || surface === 'hero-open');

  const headerClasses = mobileOpen
    ? 'border-b border-[#041A28]/10 bg-[#F6F3EB] text-[#041A28]'
    : surface === 'hero-open'
      ? 'text-white'
      : surface === 'dark'
        ? 'border-b border-white/10 bg-[#041A28]/80 text-white backdrop-blur-md'
        : 'border-b border-[#041A28]/10 bg-[#F6F3EB]/95 text-[#041A28] backdrop-blur-md';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${headerClasses}`}
      style={
        !mobileOpen && surface === 'hero-open'
          ? {
              background:
                'linear-gradient(180deg, rgba(4, 26, 40, 0.56) 0%, rgba(4, 26, 40, 0.22) 58%, rgba(4, 26, 40, 0) 100%)',
            }
          : undefined
      }
    >
      <div className="editorial-container flex h-[72px] items-center justify-between md:h-[84px]">
        <a
          href="#hero"
          onClick={() => setMobileOpen(false)}
          className="flex shrink-0 items-center py-1"
          aria-label="Floodloom Home"
        >
          <img
            src={
              useLightInk
                ? siteConfig.brand.logos.darkSurface
                : siteConfig.brand.logos.lightSurface
            }
            alt="Floodloom Official Logo"
            className="h-9 w-auto object-contain md:h-11"
          />
        </a>

        {/* Clean 4 Primary Navigation Anchors */}
        <nav className="hidden items-center gap-9 md:flex" aria-label="Primary Navigation">
          {siteConfig.navigation.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`py-1 text-[15px] font-medium transition-colors ${
                useLightInk
                  ? 'text-white/95 drop-shadow-[0_1px_6px_rgba(4,26,40,0.35)] hover:text-[#9BD9C9]'
                  : 'text-[#041A28]/85 hover:text-[#041A28]'
              }`}
            >
              {t(item.label)}
            </a>
          ))}
        </nav>

        {/* Right Controls: 10px Rounded EN / 中文 Toggle + Mobile Menu */}
        <div className="flex items-center gap-2.5">
          <div
            role="group"
            aria-label="Language Switcher"
            className={`inline-flex items-center rounded-[10px] p-0.5 text-[13px] font-medium ${
              useLightInk
                ? 'bg-[#041A28]/45 text-white'
                : 'bg-[#041A28]/[0.07] text-[#041A28]'
            }`}
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`min-h-[34px] rounded-[8px] px-2.5 py-1 transition-colors ${
                lang === 'en'
                  ? useLightInk
                    ? 'bg-white text-[#041A28]'
                    : 'bg-[#041A28] text-white'
                  : useLightInk
                    ? 'text-white/80 hover:text-white'
                    : 'text-[#4E5D68] hover:text-[#041A28]'
              }`}
              aria-pressed={lang === 'en'}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('zh')}
              className={`min-h-[34px] rounded-[8px] px-2.5 py-1 transition-colors ${
                lang === 'zh'
                  ? useLightInk
                    ? 'bg-white text-[#041A28]'
                    : 'bg-[#041A28] text-white'
                  : useLightInk
                    ? 'text-white/80 hover:text-white'
                    : 'text-[#4E5D68] hover:text-[#041A28]'
              }`}
              aria-pressed={lang === 'zh'}
            >
              中文
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-[10px] md:hidden ${
              useLightInk
                ? 'bg-white/15 text-white'
                : 'bg-[#041A28]/[0.07] text-[#041A28]'
            }`}
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-[#041A28]/10 bg-[#F6F3EB] text-[#041A28] md:hidden"
        >
          <div className="editorial-container divide-y divide-[#041A28]/10 py-2">
            {siteConfig.navigation.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] items-center text-[16px] font-medium text-[#041A28]"
              >
                {t(item.label)}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};
