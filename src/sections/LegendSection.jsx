import { legendData } from '../data/templeData';
import { useLanguage } from '../context/LanguageContext';
import RevealSection from '../components/RevealSection';
import OrnamentDivider from '../components/OrnamentDivider';

export default function LegendSection() {
  const { t } = useLanguage();

  return (
    <section
      id="legend"
      className="relative overflow-hidden bg-ivory py-20 sm:py-28 scroll-mt-28"
    >
      <div className="grain-overlay pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />

      <div className="site-container relative z-10">
        <RevealSection className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <h2 className="font-display text-3xl sm:text-5xl font-black text-maroon leading-[1.35]">
            {t(legendData.heading)}
          </h2>
          <OrnamentDivider className="my-5" />
          <p className="text-base sm:text-lg text-charcoal-soft leading-[1.85]">
            {t(legendData.subtitle)}
          </p>
        </RevealSection>

        {/* Three Editorial Museum-Book Chapters */}
        <div className="space-y-16 sm:space-y-24">
          {legendData.accounts.map((account, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <RevealSection key={account.id}>
                <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                  {/* Visual Plate */}
                  <div
                    className={`lg:col-span-5 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}
                  >
                    <div className="relative">
                      <div
                        className="pointer-events-none absolute -inset-2.5 rounded-2xl border border-gold/40"
                        aria-hidden="true"
                      />
                      <div className="relative overflow-hidden rounded-xl bg-maroon-dark shadow-editorial">
                        <img
                          src={account.image}
                          alt={t(account.title)}
                          loading="lazy"
                          className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Narrative Column */}
                  <div
                    className={`lg:col-span-7 space-y-5 ${
                      reversed ? 'lg:order-1 lg:pr-4' : 'lg:order-2 lg:pl-4'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-serif text-3xl sm:text-4xl font-bold text-gold-dark/80 leading-none">
                        0{idx + 1}
                      </span>
                      <span className="h-px flex-1 max-w-[100px] bg-gold/60" aria-hidden="true" />
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl lg:text-[2.15rem] font-extrabold text-maroon leading-[1.4]">
                      {t(account.title)}
                    </h3>

                    <div className="space-y-4 text-base sm:text-[1.06rem] text-charcoal-soft leading-[1.92] max-w-[64ch]">
                      {account.paragraphs.map((paragraph, pIdx) => (
                        <p key={pIdx}>{t(paragraph)}</p>
                      ))}
                    </div>
                  </div>
                </article>
              </RevealSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
