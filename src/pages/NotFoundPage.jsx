import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import { siteInfo } from '../data/templeData';
import { useLanguage } from '../context/LanguageContext';
import PageTransition from '../components/PageTransition';

export default function NotFoundPage() {
  const { lang, t } = useLanguage();

  return (
    <PageTransition>
      <section className="min-h-[82vh] flex items-center justify-center bg-ivory px-4 pt-28 pb-20 text-center">
        <div className="max-w-lg space-y-5">
          <img
            src={siteInfo.emblemImage}
            alt={t(siteInfo.templeName)}
            className="mx-auto h-20 w-20 rounded-full border-2 border-gold object-cover shadow-goldGlow"
          />
          <p className="font-serif text-5xl font-bold text-gold-dark">404</p>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-maroon">
            {lang === 'ml' ? 'ഈ പേജ് കണ്ടെത്താനായില്ല' : 'Page Not Found'}
          </h1>
          <p className="text-sm sm:text-base text-charcoal-soft leading-[1.85]">
            {lang === 'ml'
              ? 'നിങ്ങൾ തിരയുന്ന പേജ് ലഭ്യമല്ല. പ്രധാന പേജിലേക്ക് തിരികെ പോകാം.'
              : 'The page you are looking for is unavailable. Return to the main temple sanctuary.'}
          </p>
          <div className="pt-2">
            <Link to="/" className="btn-maroon">
              <Home className="h-4 w-4 text-gold-light" aria-hidden="true" />
              <span>{lang === 'ml' ? 'ഹോം പേജിലേക്ക്' : 'Return Home'}</span>
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
