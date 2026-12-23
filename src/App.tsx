import { Suspense, lazy, useState } from 'react';
import { AudienceForm } from './components/AudienceForm';
import { ChaosLab } from './components/ChaosLab';
import { EventInfo } from './components/EventInfo';
import { FloatingCTA } from './components/FloatingCTA';
import { Footer } from './components/Footer';
import { GuestsSection } from './components/GuestsSection';
import { Hero } from './components/Hero';
import { IntroCurtain } from './components/IntroCurtain';
import { Navbar } from './components/Navbar';
import { ScrollProgress } from './components/ScrollProgress';
import { ShowIntro } from './components/ShowIntro';
import { StageVibe } from './components/StageVibe';

const EpisodeSection = lazy(() =>
  import('./components/EpisodeSection').then((m) => ({ default: m.EpisodeSection }))
);

export function App() {
  const [, setIntroDone] = useState(false);

  return (
    <div className="min-h-screen bg-[#050505] text-[#FFF5F0]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-[#FF202E] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:uppercase focus:text-white"
      >
        İçeriğe atla
      </a>

      <ScrollProgress />
      <IntroCurtain onComplete={() => setIntroDone(true)} />
      <Navbar />

      <main id="main-content">
        <Hero />
        <ShowIntro />
        <ChaosLab />
        <GuestsSection />
        <StageVibe />
        <EventInfo />
        <Suspense
          fallback={
            <section
              id="episodes"
              className="py-24 text-center text-sm uppercase tracking-[0.2em] text-[#FFF5F0]/50"
            >
              Bölümler yükleniyor...
            </section>
          }
        >
          <EpisodeSection />
        </Suspense>
        <AudienceForm />
      </main>

      <Footer />
      <FloatingCTA />
    </div>
  );
}

export default App;
