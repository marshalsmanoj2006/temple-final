import { Flame, MapPin, Phone, RotateCcw } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { contactData, festivalData, navItems, siteInfo } from '../data/templeData';
import { useLanguage } from '../context/LanguageContext';
import OrnamentDivider from './OrnamentDivider';

export default function Footer({ onReplayIntro }) {
  const { lang, t } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();

  const jumpTo = (item, e) => {
    e.preventDefault();
    if (item.isRoute) {
      navigate(item.path);
      return;
    }
    const sectionId = item.id;
    if (location.pathname !== '/') {
      navigate(sectionId === 'home' ? '/' : `/#${sectionId}`);
      return;
    }
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="no-print relative overflow-hidden bg-temple-maroon text-ivory border-t border-gold/30">
      {/* Decorative subtle top brass accent line */}
      <div
        className="h-1 w-full bg-gradient-to-r from-maroon via-gold to-maroon"
        aria-hidden="true"
      />

      <div className="site-container py-16 sm:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Column 1: Temple Emblem & Sacred Identity */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 shrink-0 rounded-full p-[2px] bg-gradient-to-b from-gold-light via-gold to-gold-dark shadow-goldGlow">
                <img
                  src={siteInfo.emblemImage}
                  alt={t(siteInfo.templeName)}
                  className="h-full w-full rounded-full object-cover"
                />
              </div>
              <div>
                <h2 className="font-display text-lg sm:text-xl font-extrabold text-ivory leading-[1.4]">
                  {siteInfo.templeName.ml}
                </h2>
                <p className="font-serif text-xs sm:text-sm tracking-[0.12em] text-gold-light uppercase mt-0.5">
                  {siteInfo.templeName.en}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5 text-sm text-ivory/85">
              <MapPin className="h-4 w-4 shrink-0 text-gold mt-1" aria-hidden="true" />
              <div>
                <p>{siteInfo.fullAddress.ml}</p>
                <p className="text-ivory/70 text-xs font-latin mt-0.5">
                  {siteInfo.fullAddress.en}
                </p>
              </div>
            </div>

            <p className="font-display text-base text-gold-light/95 border-l-2 border-gold/60 pl-4 py-1 leading-[1.75]">
              “{t(siteInfo.footerClosingLine)}”
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-base font-bold text-gold-light mb-4">
              {lang === 'ml' ? 'പ്രധാന വിഭാഗങ്ങൾ' : 'Quick Links'}
            </h3>
            <ul className="grid grid-cols-2 lg:grid-cols-1 gap-y-2.5 gap-x-4 text-sm">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.isRoute ? item.path : `#${item.id}`}
                    onClick={(e) => jumpTo(item, e)}
                    className="text-ivory/80 transition-colors hover:text-gold-light"
                  >
                    {t(item.label)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Festival 2027 & Contact Placeholder */}
          <div className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl border border-gold/30 bg-maroon-dark/50 p-5">
              <div className="flex items-center gap-2 text-gold-light font-display font-bold text-base">
                <Flame className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span>{t(festivalData.title)}</span>
              </div>
              <p className="mt-2 text-sm text-ivory/90 font-semibold">
                {festivalData.datesMalayalam}
              </p>
              <p className="text-xs text-gold-light/85">
                {festivalData.malayalamCalendarDates} • {festivalData.datesEnglish}
              </p>
              <p className="mt-2.5 text-xs text-ivory/75 border-t border-gold/15 pt-2.5">
                {lang === 'ml'
                  ? `ഓർക്കാട്ടേരി ചന്ത: ${festivalData.chantha.datesMalayalam}`
                  : `Orkkatteri Chantha: ${festivalData.chantha.datesEnglish}`}
              </p>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 font-display font-bold text-gold-light">
                <Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span>{lang === 'ml' ? 'ബന്ധപ്പെടാൻ' : 'Contact Information'}</span>
              </div>
              <p className="text-ivory/75 text-sm">{t(contactData.pendingNotice)}</p>
            </div>
          </div>
        </div>

        <OrnamentDivider light className="my-10" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-ivory/70">
          <p className="font-latin text-center md:text-left">{siteInfo.copyright}</p>

          <p className="text-center text-ivory/65">
            {lang === 'ml' ? (
              <>
                ക്ഷേത്രത്തിനായി നിർമ്മിച്ചത് —{' '}
                <span className="font-latin font-semibold text-gold-light/90">
                  Marshal S Manoj
                </span>
              </>
            ) : (
              <>
                Developed for the temple by{' '}
                <span className="font-latin font-semibold text-gold-light/90">
                  Marshal S Manoj
                </span>
              </>
            )}
          </p>

          {onReplayIntro && (
            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex items-center gap-1.5 text-gold-light/85 hover:text-gold-light transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{lang === 'ml' ? 'സ്വാഗത ദൃശ്യം വീണ്ടും കാണുക' : 'Replay Opening'}</span>
            </button>
          )}
        </div>
      </div>
    </footer>
  );
}
