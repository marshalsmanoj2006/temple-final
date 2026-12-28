import { Link } from 'react-router-dom';
import { MapPin, Mail, ArrowUpRight } from 'lucide-react';
import { contactData, navLinks, siteInfo } from '../data/templeData';
import { useLanguage } from '../context/LanguageContext';
import OrnamentDivider from './OrnamentDivider';

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto ambient-obsidian text-white relative overflow-hidden">
      {/* Subtle top hairline glow */}
      <div
        className="h-px w-full bg-gradient-to-r from-transparent via-champagne/60 to-transparent"
        aria-hidden="true"
      />

      <div className="temple-container relative z-10 py-14 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Temple Identity */}
          <div className="md:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-3.5">
              <img
                src={siteInfo.logo}
                alt={t(siteInfo.templeName)}
                className="h-14 w-14 shrink-0 rounded-full object-contain drop-shadow-md"
              />
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-white leading-[1.35]">
                {t(siteInfo.templeName)}
              </h2>
            </div>

            <p className="text-sm sm:text-[0.96rem] text-white/75 leading-[1.85] max-w-md">
              {t(siteInfo.heroTagline)}
            </p>

            <div className="space-y-2.5 pt-1 text-sm text-white/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 mt-1 text-champagne" />
                <span className="leading-[1.75]">{t(siteInfo.fullAddress)}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-champagne" />
                <span className="break-words">{contactData.email}</span>
              </div>
            </div>
          </div>

          {/* Quick Pages */}
          <div className="md:col-span-4 space-y-5">
            <h3 className="text-sm font-bold uppercase tracking-wider text-champagne-light">
              {t({ ml: 'പ്രധാന പേജുകൾ', en: 'Explore' })}
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-2.5">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="group inline-flex items-center gap-1.5 text-sm sm:text-[0.95rem] font-medium text-white/75 hover:text-white transition-colors leading-[1.6]"
                  >
                    <span>{t(link.label)}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-champagne/0 group-hover:text-champagne transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit Card */}
          <div className="md:col-span-3 space-y-4">
            <div className="rounded-3xl bg-white/5 border border-white/10 p-6 backdrop-blur-md space-y-4">
              <h3 className="text-base font-bold text-champagne-light leading-[1.5]">
                {t({ ml: 'സന്ദർശന വിവരം', en: 'Visit Us' })}
              </h3>
              <p className="text-sm text-white/75 leading-[1.8]">
                {t({
                  ml: 'വടകരയിൽ നിന്ന് ഏകദേശം 12 കി.മീ. അകലെ ഓർക്കാട്ടേരിയിൽ സ്ഥിതിചെയ്യുന്നു.',
                  en: 'Located at Orkkatteri, approximately 12 km from Vadakara, Kerala.',
                })}
              </p>
              <a
                href={contactData.googleMapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-champagne w-full text-xs sm:text-sm py-3"
              >
                <MapPin className="h-4 w-4" />
                <span>{t({ ml: 'Google മാപ്പിൽ കാണുക', en: 'Open in Maps' })}</span>
              </a>
            </div>
          </div>
        </div>

        <OrnamentDivider light className="my-10 opacity-60" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left text-xs sm:text-sm text-white/60 leading-[1.75]">
          <p>
            © {year} {t(siteInfo.copyright)}
          </p>
          <p className="text-champagne-light/90 font-semibold">
            {t(siteInfo.locationBadge)} — 673501
          </p>
        </div>
      </div>
    </footer>
  );
}
