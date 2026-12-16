import React from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProblemSection } from './components/ProblemSection';
import { ProductSection } from './components/ProductSection';
import { InnovationSection } from './components/InnovationSection';
import { TechnologySection } from './components/TechnologySection';
import { VideoSection } from './components/VideoSection';
import { SdgSection } from './components/SdgSection';
import { TeamSection } from './components/TeamSection';
import { Footer } from './components/Footer';
import { WaterLevelRail } from './components/StormAtmosphere';

export const App: React.FC = () => {
  return (
    <LanguageProvider>
      <div className="relative min-h-screen bg-[#05131E] text-paper">
        {/* Tactile Inline SVG Film Micro-Noise Overlay (opacity: 0.025, zero CDN) */}
        <svg
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-40 h-full w-full opacity-[0.025]"
        >
          <filter id="floodloom-paper-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.82"
              numOctaves="3"
              stitchTiles="stitch"
            />
          </filter>
          <rect width="100%" height="100%" filter="url(#floodloom-paper-grain)" />
        </svg>

        {/* Scroll-Linked Rising Floodwater Hydrological Gauge (Desktop) */}
        <WaterLevelRail />

        <Navbar />

        <main>
          <HeroSection />
          <ProblemSection />
          <ProductSection />
          <InnovationSection />
          <TechnologySection />
          <VideoSection />
          <SdgSection />
          <TeamSection />
        </main>

        <Footer />
      </div>
    </LanguageProvider>
  );
};

export default App;
