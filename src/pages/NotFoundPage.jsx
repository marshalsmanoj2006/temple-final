import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import PageTransition from '../components/PageTransition';
import OrnamentDivider from '../components/OrnamentDivider';

export default function NotFoundPage() {
  const { t } = useLanguage();

  return (
    <PageTransition>
      <section className="py-24 sm:py-32 bg-porcelain text-center">
        <div className="temple-container max-w-xl">
          <p className="font-display text-6xl sm:text-7xl font-black text-crimson">404</p>
          <h1 className="mt-4 font-display text-2xl sm:text-3xl font-extrabold text-obsidian leading-[1.42]">
            {t({
              ml: 'ഈ പേജ് കണ്ടെത്താനായില്ല',
              en: 'Page Not Found',
            })}
          </h1>
          <OrnamentDivider className="my-5" />
          <p className="text-base text-ink-secondary leading-[1.85]">
            {t({
              ml: 'താങ്കൾ തിരഞ്ഞ പേജ് ലഭ്യമല്ല. പ്രധാന ഹോം പേജിലേക്ക് മടങ്ങി പോകുക.',
              en: 'The page you are looking for is unavailable. Please return to the home page.',
            })}
          </p>
          <div className="mt-8">
            <Link to="/" className="btn-primary">
              <Home className="h-4 w-4" />
              <span>{t({ ml: 'ഹോം പേജിലേക്ക് മടങ്ങുക', en: 'Return Home' })}</span>
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
