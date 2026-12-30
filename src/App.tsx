import { useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { useTheme } from '@/hooks/useTheme';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { IntroSplash } from '@/components/IntroSplash';
import { CustomCursor } from '@/components/CustomCursor';
import { ScrollProgress } from '@/components/ScrollProgress';
import { ScrollToTop } from '@/components/ScrollToTop';
import { MosaicDayNightToggle } from '@/components/MosaicDayNightToggle';
import { SmokedMenuButton } from '@/components/SmokedMenuButton';
import { HomePage } from '@/pages/HomePage';
import { CaseStudyPage } from '@/pages/CaseStudyPage';
import { DesignsPage } from '@/pages/DesignsPage';
import { ResumePage } from '@/pages/ResumePage';
import { STUDIO_EASE } from '@/animations/motion';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.3, ease: STUDIO_EASE }}
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/case-study/:slug" element={<CaseStudyPage />} />
          <Route path="/designs" element={<DesignsPage />} />
          <Route path="/resume" element={<ResumePage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export function App() {
  const { theme, setTheme, toggleTheme } = useTheme();
  const [replayKey, setReplayKey] = useState(0);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <IntroSplash forcePlayKey={replayKey} />
        <ScrollProgress />
        <CustomCursor />
        <MosaicDayNightToggle theme={theme} setTheme={setTheme} />
        <SmokedMenuButton />
        <div className="relative min-h-screen bg-canvas text-ink transition-colors duration-300">
          <Navbar theme={theme} onToggleTheme={toggleTheme} />
          <div className="relative z-10">
            <AnimatedRoutes />
            <Footer onReplayIntro={() => setReplayKey((k) => k + 1)} />
          </div>
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
