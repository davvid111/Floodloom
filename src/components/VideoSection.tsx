import React, { useState } from 'react';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';

type RouteKey = 'global' | 'china';

/**
 * VideoSection
 * -----------------------------------------------------------------------------
 * Automatically omitted when no official video URL is configured so the live
 * page never displays an empty player, dead play button, or developer hints.
 */
export const VideoSection: React.FC = () => {
  const { t } = useLanguage();
  const { video } = siteConfig;

  const hasGlobal = Boolean(video.routes.global.embedUrl.trim());
  const hasChina = Boolean(video.routes.china.embedUrl.trim());
  const [route, setRoute] = useState<RouteKey>(hasGlobal ? 'global' : 'china');

  if (!hasGlobal && !hasChina) {
    return null;
  }

  const activeUrl = video.routes[route].embedUrl.trim();

  return (
    <section
      id="video"
      data-nav-theme="light"
      className="bg-[#F6F3EB] py-20 text-[#041A28] md:py-28"
    >
      <div className="editorial-container space-y-8">
        {hasGlobal && hasChina && (
          <div className="flex justify-end gap-2">
            {(['global', 'china'] as RouteKey[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setRoute(key)}
                className={`min-h-[40px] rounded-[10px] px-4 py-2 text-[14px] font-medium transition-colors ${
                  route === key
                    ? 'bg-[#041A28] text-white'
                    : 'bg-[#041A28]/[0.07] text-[#041A28] hover:bg-[#041A28]/[0.12]'
                }`}
              >
                {t(video.routes[key].label)}
              </button>
            ))}
          </div>
        )}

        <div className="overflow-hidden rounded-[24px] bg-[#041A28]">
          <div className="aspect-video w-full">
            <iframe
              src={activeUrl}
              title="Floodloom Innovation Video"
              className="h-full w-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
};
