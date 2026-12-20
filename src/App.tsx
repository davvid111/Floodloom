import React from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { HeroUnrollStage } from './components/HeroUnrollStage';
import { ElNinoSection } from './components/ElNinoSection';
import { ProductSection } from './components/ProductSection';
import { InnovationSection } from './components/InnovationSection';
import { TechnologySection } from './components/TechnologySection';
import { VideoSection } from './components/VideoSection';
import { SdgSection } from './components/SdgSection';
import { TeamSection } from './components/TeamSection';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  return (
    <LanguageProvider>
      <div className="relative min-h-screen bg-[#F6F3EB] text-[#041A28]">
        <Navbar />

        <main>
          <HeroUnrollStage />
          <ElNinoSection />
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
