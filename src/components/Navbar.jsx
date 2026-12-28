import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Flame } from 'lucide-react';
import { navItems, siteInfo } from '../data/templeData';
import { useLanguage } from '../context/LanguageContext';
import AmbientAudioToggle from './AmbientAudioToggle';

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 44);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll-spy for the 8 main sections on Home
  useEffect(() => {
    if (location.pathname !== '/') return undefined;

    const sectionIds = navItems.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-28% 0px -55% 0px', threshold: [0.05, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [location.pathname]);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  const handleNavClick = (item, e) => {
    e.preventDefault();
    setMobileOpen(false);
    setActiveId(item.id);

    if (location.pathname !== '/') {
      navigate(item.id === 'home' ? '/' : `/#${item.id}`);
      return;
    }

    if (item.id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const target = document.getElementById(item.id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const isSolid = scrolled || location.pathname !== '/';

  return (
    <header
      className={`no-print fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
        isSolid
          ? 'bg-maroon/95 backdrop-blur-xl border-b border-gold/25 shadow-sanctum py-2'
          : 'bg-gradient-to-b from-maroon-dark/85 via-maroon-dark/40 to-transparent py-3.5'
      }`}
    >
      <div className="mx-auto w-full max-w-[1400px] px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-3">
        {/* Temple Emblem & Name — flex-1 min-w-0 on mobile so controls never overflow 360px */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(navItems[0], e)}
          className="group flex items-center gap-2 sm:gap-2.5 min-w-0 flex-1 xl:flex-none xl:max-w-[235px]"
        >
          <div className="h-9 w-9 sm:h-10 sm:w-10 shrink-0 rounded-full p-[2px] bg-gradient-to-b from-gold-light via-gold to-gold-dark shadow-goldGlow transition-transform duration-300 group-hover:scale-105">
            <img
              src={siteInfo.emblemImage}
              alt={t(siteInfo.templeName)}
              className="h-full w-full rounded-full object-cover"
            />
          </div>
          <div className="min-w-0">
            <span className="block font-display text-[0.76rem] sm:text-[0.84rem] font-extrabold text-ivory leading-[1.3] truncate xl:whitespace-normal xl:line-clamp-2">
              {t(siteInfo.templeName)}
            </span>
            <span className="hidden sm:block xl:hidden font-serif text-[11px] tracking-[0.12em] text-gold-light/90 leading-tight truncate">
              {t(siteInfo.locationShort)}
            </span>
          </div>
        </a>

        {/* Desktop Navigation (all 8 links, tuned cleanly for 1280px–1920px+) */}
        <nav
          aria-label={lang === 'ml' ? 'പ്രധാന നാവിഗേഷൻ' : 'Main Navigation'}
          className="hidden xl:flex items-center justify-center gap-0.5 2xl:gap-1 min-w-0"
        >
          {navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(item, e)}
                className={`relative rounded-full px-2 2xl:px-2.5 py-2 text-[0.75rem] 2xl:text-[0.8rem] font-semibold whitespace-nowrap transition-colors duration-200 leading-[1.4] ${
                  isActive
                    ? 'text-gold-light'
                    : 'text-ivory/85 hover:text-gold-light'
                }`}
              >
                {t(item.label)}
                {isActive && (
                  <motion.span
                    layoutId="navActiveDot"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute bottom-0.5 left-2.5 right-2.5 h-[2px] rounded-full bg-gold"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Utility Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Compact Language Switcher */}
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center rounded-full border border-gold/35 bg-maroon-dark/60 p-0.5 text-[11px] sm:text-xs font-semibold"
          >
            <button
              type="button"
              onClick={() => setLang('ml')}
              aria-label="മലയാളം"
              className={`rounded-full px-2 sm:px-2.5 py-1 transition-all ${
                lang === 'ml'
                  ? 'bg-gold text-maroon-dark font-bold'
                  : 'text-ivory/80 hover:text-gold-light'
              }`}
            >
              <span className="sm:hidden xl:inline">മല</span>
              <span className="hidden sm:inline xl:hidden">മലയാളം</span>
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-label="English"
              className={`rounded-full px-2 sm:px-2.5 py-1 font-latin transition-all ${
                lang === 'en'
                  ? 'bg-gold text-maroon-dark font-bold'
                  : 'text-ivory/80 hover:text-gold-light'
              }`}
            >
              EN
            </button>
          </div>

          <div className="hidden sm:block">
            <AmbientAudioToggle compact />
          </div>

          {/* Desktop Festival CTA */}
          <a
            href="#festival"
            onClick={(e) =>
              handleNavClick(
                navItems.find((n) => n.id === 'festival') || navItems[3],
                e
              )
            }
            className="hidden lg:inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-gold via-gold-light to-gold px-3.5 py-2 text-[11px] 2xl:text-xs font-extrabold text-maroon-dark shadow-goldGlow transition-transform duration-200 hover:scale-[1.03] whitespace-nowrap"
          >
            <Flame className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{lang === 'ml' ? 'ഉത്സവം 2027' : 'Festival 2027'}</span>
          </a>

          {/* Mobile / Tablet Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label={lang === 'ml' ? 'മെനു തുറക്കുക' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="xl:hidden inline-flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-maroon-dark/65 text-gold-light transition-colors hover:bg-gold/15"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Mobile Full-Screen Ceremonial Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-[80] flex flex-col bg-temple-maroon text-ivory overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-gold/25 px-5 py-4">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={siteInfo.emblemImage}
                  alt={t(siteInfo.templeName)}
                  className="h-10 w-10 rounded-full border border-gold object-cover shrink-0"
                />
                <div className="min-w-0">
                  <p className="font-display text-sm font-bold text-ivory truncate">
                    {t(siteInfo.templeName)}
                  </p>
                  <p className="text-xs text-gold-light/85">{t(siteInfo.locationShort)}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label={lang === 'ml' ? 'മെനു അടയ്ക്കുക' : 'Close menu'}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/40 text-gold-light hover:bg-gold/15"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 flex flex-col justify-between px-6 py-8">
              <nav aria-label="Mobile Navigation" className="space-y-1.5">
                {navItems.map((item, idx) => {
                  const isActive = activeId === item.id;
                  return (
                    <motion.a
                      key={item.id}
                      href={`#${item.id}`}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.04, duration: 0.3 }}
                      onClick={(e) => handleNavClick(item, e)}
                      className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-lg font-display font-bold transition-colors ${
                        isActive
                          ? 'bg-gold/15 text-gold-light border border-gold/35'
                          : 'text-ivory/90 hover:bg-white/5 hover:text-gold-light'
                      }`}
                    >
                      <span>{t(item.label)}</span>
                      {isActive && <span className="h-2 w-2 rounded-full bg-gold" />}
                    </motion.a>
                  );
                })}
              </nav>

              <div className="mt-8 space-y-4 border-t border-gold/20 pt-6">
                <a
                  href="#festival"
                  onClick={(e) =>
                    handleNavClick(
                      navItems.find((n) => n.id === 'festival') || navItems[3],
                      e
                    )
                  }
                  className="btn-gold w-full justify-center"
                >
                  <Flame className="h-4 w-4 shrink-0" />
                  <span>
                    {lang === 'ml'
                      ? 'താലപ്പൊലി മഹോത്സവം 2027'
                      : 'Thalappoli Mahotsavam 2027'}
                  </span>
                </a>

                <div className="flex items-center justify-between gap-3 pt-1">
                  <span className="text-xs text-ivory/75">
                    {lang === 'ml' ? 'അന്തരീക്ഷ ശബ്ദം' : 'Temple Ambience'}
                  </span>
                  <AmbientAudioToggle />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
