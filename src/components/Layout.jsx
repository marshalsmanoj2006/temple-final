import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import ScrollProgress from './ScrollProgress';
import CinematicIntro from './CinematicIntro';
import TempleCursor from './TempleCursor';
import { templeSongPlayer } from './AmbientAudioToggle';
import { useLanguage } from '../context/LanguageContext';

export default function Layout({ children }) {
  const { pathname, hash } = useLocation();
  const { lang } = useLanguage();
  const [showTop, setShowTop] = useState(false);
  const [replayIntro, setReplayIntro] = useState(false);

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname, hash]);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    templeSongPlayer.initAutoPlay();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-charcoal">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:rounded-full focus:bg-maroon focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-ivory"
      >
        {lang === 'ml' ? 'പ്രധാന ഉള്ളടക്കത്തിലേക്ക്' : 'Skip to main content'}
      </a>

      <CinematicIntro
        forceOpen={replayIntro}
        onClose={() => setReplayIntro(false)}
      />
      <TempleCursor />
      <ScrollProgress />
      <Navbar />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <Footer onReplayIntro={() => setReplayIntro(true)} />

      {/* Floating Back-to-Top Button */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.24 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label={lang === 'ml' ? 'മുകളിലേക്ക് പോകുക' : 'Back to top'}
            className="no-print fixed bottom-6 right-5 sm:right-7 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border border-gold/60 bg-maroon text-gold-light shadow-sanctum transition-transform hover:scale-105 hover:bg-burgundy"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
