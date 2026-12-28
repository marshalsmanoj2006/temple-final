import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Menu, X } from 'lucide-react';
import { navLinks, siteInfo } from '../data/templeData';
import { useLanguage } from '../context/LanguageContext';

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-porcelain/90 backdrop-blur-xl shadow-soft border-b border-champagne/30'
          : 'bg-porcelain/95 backdrop-blur-lg border-b border-hairline'
      }`}
    >
      {/* Sleek Obsidian Top Strip: Location + Language Pill */}
      <div className="bg-obsidian text-white">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 flex h-9 items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 text-[11px] sm:text-xs font-medium text-white/80 min-w-0 truncate">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-champagne" />
            <span className="truncate">
              {t(siteInfo.locationBadge)}
              <span className="hidden sm:inline"> — 673501</span>
            </span>
          </div>

          <div
            className="inline-flex items-center rounded-full bg-white/10 border border-white/15 p-0.5 shrink-0"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => setLang('ml')}
              className={`relative rounded-full px-2.5 sm:px-3 py-0.5 text-[11px] font-bold transition-colors leading-[1.4] ${
                lang === 'ml' ? 'text-obsidian' : 'text-white/75 hover:text-white'
              }`}
            >
              {lang === 'ml' && (
                <motion.span
                  layoutId="lang-pill"
                  transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                  className="absolute inset-0 rounded-full bg-champagne"
                />
              )}
              <span className="relative z-10">മലയാളം</span>
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`relative rounded-full px-2.5 sm:px-3 py-0.5 text-[11px] font-bold transition-colors leading-[1.4] ${
                lang === 'en' ? 'text-obsidian' : 'text-white/75 hover:text-white'
              }`}
            >
              {lang === 'en' && (
                <motion.span
                  layoutId="lang-pill"
                  transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                  className="absolute inset-0 rounded-full bg-champagne"
                />
              )}
              <span className="relative z-10">English</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Clean Modern Navigation Row */}
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-[68px] sm:h-[74px] items-center justify-between gap-4">
          {/* Temple Brand */}
          <Link
            to="/"
            className="flex items-center gap-2.5 sm:gap-3 min-w-0 group focus-visible:outline-champagne"
          >
            <img
              src={siteInfo.logo}
              alt={t(siteInfo.templeName)}
              className="h-11 w-11 sm:h-12 sm:w-12 shrink-0 rounded-full object-contain drop-shadow-sm transition-transform duration-300 group-hover:scale-105"
            />
            <span className="font-display text-[0.92rem] sm:text-[1.02rem] xl:text-[1.1rem] font-extrabold text-obsidian leading-[1.35] truncate group-hover:text-crimson transition-colors">
              {t(siteInfo.templeName)}
            </span>
          </Link>

          {/* Desktop Navigation — Floating Pill Track */}
          <nav
            className="hidden lg:flex items-center gap-0.5 rounded-full bg-stone/80 border border-hairline/80 p-1 shrink-0"
            aria-label={t({ ml: 'പ്രധാന മെനു', en: 'Primary navigation' })}
          >
            {navLinks.map((link) => {
              const isActive =
                link.path === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(link.path);

              return (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={`relative px-2.5 xl:px-3.5 py-2 text-[0.8rem] xl:text-[0.88rem] font-bold transition-colors leading-[1.4] whitespace-nowrap rounded-full ${
                    isActive
                      ? 'text-white'
                      : 'text-ink-secondary hover:text-obsidian'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-obsidian shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{t(link.label)}</span>
                </NavLink>
              );
            })}
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex lg:hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-hairline bg-white text-obsidian shadow-soft hover:bg-stone transition-colors"
            aria-expanded={mobileOpen}
            aria-label={t({ ml: 'മെനു തുറക്കുക', en: 'Toggle menu' })}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-hairline bg-porcelain/95 backdrop-blur-xl lg:hidden"
            aria-label={t({ ml: 'മൊബൈൽ മെനു', en: 'Mobile navigation' })}
          >
            <div className="temple-container py-4 flex flex-col gap-1.5">
              {navLinks.map((link, idx) => {
                const isActive =
                  link.path === '/'
                    ? location.pathname === '/'
                    : location.pathname.startsWith(link.path);

                return (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.035, duration: 0.22 }}
                  >
                    <NavLink
                      to={link.path}
                      className={`flex items-center justify-between rounded-2xl px-4 py-3 text-[0.98rem] font-bold leading-[1.55] transition-colors ${
                        isActive
                          ? 'bg-obsidian text-white shadow-soft'
                          : 'text-ink hover:bg-stone'
                      }`}
                    >
                      <span>{t(link.label)}</span>
                      {isActive && (
                        <span
                          className="h-2 w-2 rounded-full bg-champagne"
                          aria-hidden="true"
                        />
                      )}
                    </NavLink>
                  </motion.div>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
