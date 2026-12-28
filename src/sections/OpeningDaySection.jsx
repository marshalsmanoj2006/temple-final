import { Clock, Flag, Handshake } from 'lucide-react';
import { festivalData } from '../data/templeData';
import { useLanguage } from '../context/LanguageContext';
import RevealSection from '../components/RevealSection';

export default function OpeningDaySection() {
  const { lang, t } = useLanguage();
  const { openingDay } = festivalData;
  const icons = [Handshake, Flag];

  return (
    <section
      id="opening-day"
      className="relative bg-ivory-warm py-20 sm:py-24 border-y border-sandstone/70 scroll-mt-28"
    >
      <div className="site-container">
        <RevealSection className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-ivory-pure px-4 py-1 text-xs sm:text-sm font-semibold text-maroon">
            <Clock className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
            <span>
              {openingDay.malayalamDate} •{' '}
              {lang === 'ml' ? '2027 ജനുവരി 26' : 'January 26, 2027'}
            </span>
          </span>
          <h2 className="mt-4 font-display text-2xl sm:text-4xl font-extrabold text-maroon leading-[1.4]">
            {t(openingDay.heading)}
          </h2>
        </RevealSection>

        {/* Horizontal Timeline on Desktop (md+) | Vertical Timeline on Mobile */}
        <div className="relative max-w-5xl mx-auto">
          {/* Desktop Horizontal Brass Rail */}
          <div
            className="hidden md:block absolute left-16 right-16 top-10 h-[2px] bg-gradient-to-r from-gold-dark/30 via-gold to-gold-dark/30"
            aria-hidden="true"
          />
          {/* Mobile Vertical Brass Rail */}
          <div
            className="md:hidden absolute left-6 top-6 bottom-6 w-[2px] bg-gradient-to-b from-gold via-gold-dark to-gold/30"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {openingDay.milestones.map((item, idx) => {
              const Icon = icons[idx] || Flag;
              return (
                <RevealSection key={item.id} delay={idx * 0.12}>
                  <div className="relative pl-16 md:pl-0 md:pt-20">
                    {/* Brass Timeline Medallion */}
                    <div className="absolute left-0 top-1 md:left-1/2 md:top-0 md:-translate-x-1/2 flex h-12 w-12 md:h-20 md:w-20 items-center justify-center rounded-full border-2 border-gold bg-maroon text-gold-light shadow-sanctum">
                      <Icon className="h-5 w-5 md:h-7 md:w-7" aria-hidden="true" />
                    </div>

                    <div className="rounded-2xl border border-sandstone bg-ivory-pure p-6 sm:p-8 shadow-editorial md:text-center">
                      <p className="inline-block rounded-full bg-maroon/10 px-4 py-1 font-display text-sm sm:text-base font-extrabold text-maroon">
                        {t(item.time)}
                      </p>
                      <h3 className="mt-4 font-display text-xl sm:text-2xl font-bold text-charcoal leading-[1.45]">
                        {t(item.title)}
                      </h3>
                      <p className="mt-3 text-sm sm:text-base text-charcoal-soft leading-[1.85]">
                        {t(item.description)}
                      </p>
                    </div>
                  </div>
                </RevealSection>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
