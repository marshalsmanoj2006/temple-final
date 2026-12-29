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
      <div
        className="grain-overlay pointer-events-none absolute inset-0 opacity-50"
        aria-hidden="true"
      />

      <div className="site-container relative z-10">
        <RevealSection className="text-center max-w-3xl mx-auto mb-14 sm:mb-20">
          <h2 className="font-display text-3xl sm:text-5xl font-black text-maroon leading-[1.38]">
            {t(legendData.heading)}
          </h2>
          <OrnamentDivider className="my-5" />
          <p className="text-base sm:text-lg text-charcoal-soft leading-[1.88]">
            {t(legendData.subtitle)}
          </p>
        </RevealSection>

        {/* Clean 4-Chapter Vertical Heritage Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Continuous Vertical Antique-Gold Spine */}
          <div
            className="absolute left-6 sm:left-8 top-6 bottom-6 w-[2px] bg-gradient-to-b from-gold via-gold-dark/70 to-gold/30"
            aria-hidden="true"
          />

          <div className="space-y-8 sm:space-y-10">
            {legendData.accounts.map((account, idx) => (
              <RevealSection key={account.id} delay={idx * 0.06}>
                <article className="relative pl-16 sm:pl-24">
                  {/* Numbered Brass Medallion Node */}
                  <div
                    aria-hidden="true"
                    className="absolute left-0 top-1 sm:top-2 flex h-12 w-12 sm:h-16 sm:w-16 items-center justify-center rounded-full border-2 border-gold bg-maroon text-gold-light shadow-sanctum"
                  >
                    <span className="font-serif text-lg sm:text-2xl font-bold leading-none">
                      {account.number}
                    </span>
                  </div>

                  {/* Story Card */}
                  <div className="relative overflow-hidden rounded-3xl border border-sandstone bg-ivory-pure p-6 sm:p-9 shadow-editorial transition-colors duration-300 hover:border-gold">
                    <div
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-gold/80 via-gold-light/60 to-transparent"
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-xl sm:text-2xl lg:text-[1.75rem] font-extrabold text-maroon leading-[1.45]">
                      {t(account.title)}
                    </h3>
                    <p className="mt-3.5 text-base sm:text-[1.06rem] text-charcoal-soft leading-[1.95]">
                      {t(account.text)}
                    </p>
                  </div>
                </article>
              </RevealSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
