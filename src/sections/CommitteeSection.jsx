import { committeeData } from '../data/templeData';
import { useLanguage } from '../context/LanguageContext';
import RevealSection from '../components/RevealSection';
import OrnamentDivider from '../components/OrnamentDivider';

export default function CommitteeSection() {
  const { lang, t } = useLanguage();

  return (
    <section
      id="committee"
      className="relative overflow-hidden bg-temple-maroon text-ivory py-20 sm:py-28 scroll-mt-20"
    >
      <div className="temple-lattice pointer-events-none absolute inset-0 opacity-35" aria-hidden="true" />

      <div className="site-container relative z-10">
        <RevealSection className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <h2 className="font-display text-3xl sm:text-5xl font-black text-ivory leading-[1.35]">
            {t(committeeData.heading)}
          </h2>
          <OrnamentDivider light className="my-5" />
          <p className="text-sm sm:text-base text-gold-pale/90">
            {t(committeeData.subtitle)}
          </p>
        </RevealSection>

        {/* Three Refined Monogram Profile Cards (No Fake Portraits) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {committeeData.members.map((member, idx) => (
            <RevealSection key={member.id} delay={idx * 0.08}>
              <article className="relative h-full overflow-hidden rounded-3xl border border-gold/40 bg-maroon-dark/65 p-8 text-center backdrop-blur-md shadow-sanctum transition-transform duration-300 hover:-translate-y-1 hover:border-gold">
                <div
                  className="pointer-events-none absolute inset-2.5 rounded-2xl border border-gold/15"
                  aria-hidden="true"
                />

                {member.photo ? (
                  <img
                    src={member.photo}
                    alt={t(member.name)}
                    loading="lazy"
                    className="mx-auto h-24 w-24 rounded-full border-2 border-gold object-cover shadow-goldGlow"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border-2 border-gold/75 bg-gradient-to-b from-burgundy to-maroon-dark shadow-goldGlow"
                  >
                    <span className="font-serif text-3xl font-bold tracking-wider text-gold-light">
                      {lang === 'ml' ? member.malayalamInitial : member.initials}
                    </span>
                  </div>
                )}

                <span className="mt-6 inline-block rounded-full border border-gold/45 bg-gold/15 px-4 py-1 text-xs sm:text-sm font-bold text-gold-light">
                  {t(member.role)}
                </span>

                <h3 className="mt-3.5 font-display text-xl sm:text-2xl font-extrabold text-ivory leading-[1.45]">
                  {t(member.name)}
                </h3>

                <p className="mt-1 font-latin text-xs text-ivory/65">
                  {lang === 'ml' ? member.name.en : member.name.ml}
                </p>
              </article>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  );
}
