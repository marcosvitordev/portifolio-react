import { lazy, Suspense, useCallback, useState } from 'react';
import { BootOverlay } from '@/components/cyber/BootOverlay';
import { MusicPlayer } from '@/components/cyber/MusicPlayer';
import { ScrollTop } from '@/components/common/ScrollTop';
import { SkipLink } from '@/components/common/SkipLink';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { About } from '@/components/sections/About';
import { Education } from '@/components/sections/Education';
import { Experience } from '@/components/sections/Experience';
import { Hero } from '@/components/sections/Hero';
import { Skills } from '@/components/sections/Skills';
import { useInitialHashNavigation } from '@/hooks/useInitialHashNavigation';
import './styles/components.css';
import './styles/sections.css';
import './styles/responsive.css';
import './styles/cyber.css';
import './styles/portfolio-layout.css';

const Projects = lazy(() => import('@/components/sections/Projects'));
const Contact = lazy(() => import('@/components/sections/Contact'));
const InteractiveTerminal = lazy(() =>
  import('@/components/cyber/InteractiveTerminal').then((module) => ({
    default: module.InteractiveTerminal,
  })),
);

function SectionFallback() {
  return (
    <div className="section-fallback container" role="status">
      <span /> Carregando seção…
    </div>
  );
}

function App() {
  useInitialHashNavigation();
  const [terminalOpen, setTerminalOpen] = useState(false);
  const toggleTerminal = useCallback(() => setTerminalOpen((open) => !open), []);
  const closeTerminal = useCallback(() => setTerminalOpen(false), []);

  return (
    <>
      <SkipLink />
      <BootOverlay />
      <Header terminalOpen={terminalOpen} onToggleTerminal={toggleTerminal} />
      <main id="main-content">
        <Hero />
        <About />
        <Experience />
        <Suspense fallback={<SectionFallback />}>
          <Projects />
        </Suspense>
        <Skills />
        <Education />
        <Suspense fallback={<SectionFallback />}>
          <Contact />
        </Suspense>
      </main>
      <Footer />
      <ScrollTop />
      <MusicPlayer />
      {terminalOpen ? (
        <Suspense fallback={null}>
          <InteractiveTerminal onClose={closeTerminal} />
        </Suspense>
      ) : null}
    </>
  );
}

export default App;
