import { Calendar, Camera } from 'lucide-react';
import { chomappanKothuData } from '../data/templeData';
import { useLanguage } from '../context/LanguageContext';
import RevealSection from '../components/RevealSection';
import OrnamentDivider from '../components/OrnamentDivider';

export default function ChomappanKothuSection() {
  const { lang, t } = useLanguage();

  return (
    <section
      id="chomappan-kothu"
      className="relative overflow-hidden bg-charcoal text-ivory py-24 sm:py-32 scroll-mt-28"
    >
      {/* Dramatic Vermilion & Antique Gold Sanctum Aura */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(56% 72% at 18% 50%, rgba(201, 75, 50, 0.24) 0%, rgba(25, 23, 21, 0) 70%), radial-gradient(50% 65% at 86% 40%, rgba(200, 164, 93, 0.16) 0%, rgba(25, 23, 21, 0) 68%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-vermilion/60 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent"
        aria-hidden="true"
      />

      <div className="site-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Distinctive Typographic & Ritual Narrative */}
          <RevealSection className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-vermilion/55 bg-vermilion/15 px-4 py-1.5 text-xs sm:text-sm font-semibold text-gold-light">
                <span className="h-2 w-2 rounded-full bg-vermilion" aria-hidden="true" />
                <span>
                  {lang === 'ml' ? 'സവിശേഷ അനുഷ്ഠാന ചടങ്ങ്' : 'Distinctive Sacred Ritual'}
                </span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/55 bg-gold/15 px-4 py-1.5 text-xs sm:text-sm font-bold text-gold-light">
                <Calendar className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                <span>{t(chomappanKothuData.dateBadge)}</span>
              </div>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.6rem] font-black text-ivory leading-[1.3]">
              {t(chomappanKothuData.title)}
            </h2>

            <p className="font-display text-xl sm:text-2xl font-bold text-gold-light leading-[1.6] border-l-2 border-vermilion pl-5">
              {t(chomappanKothuData.headline)}
            </p>

            <p className="text-base sm:text-lg text-ivory/85 leading-[1.9] max-w-[62ch]">
              {t(chomappanKothuData.description)}
            </p>

            <OrnamentDivider light className="!justify-start pt-2" />
          </RevealSection>

          {/* Right: Bespoke Komaram & Chomappan Architectural Motif (or Authentic Photo when supplied) */}
          <RevealSection delay={0.12} className="lg:col-span-5">
            {chomappanKothuData.authenticPhoto ? (
              <div className="overflow-hidden rounded-2xl border border-gold/45 shadow-sanctum">
                <img
                  src={chomappanKothuData.authenticPhoto}
                  alt={t(chomappanKothuData.title)}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
            ) : (
              <div className="relative overflow-hidden rounded-3xl border border-gold/35 bg-gradient-to-b from-[#261816] via-[#1C1614] to-[#141210] p-8 sm:p-10 text-center shadow-sanctum">
                <div
                  className="pointer-events-none absolute inset-3 rounded-2xl border border-gold/20"
                  aria-hidden="true"
                />

                {/* Abstract Ceremonial Twin-Arcs Motif representing Komaram and Chomappan in unison */}
                <svg
                  viewBox="0 0 280 220"
                  className="mx-auto w-56 sm:w-64 h-auto text-gold"
                  fill="none"
                  aria-hidden="true"
                >
                  {/* Interlocking sacred concentric circles symbolizing Komaram and Chomappan performing together */}
                  <circle
                    cx="106"
                    cy="110"
                    r="62"
                    stroke="url(#kothuGold)"
                    strokeWidth="1.4"
                    strokeDasharray="4 4"
                  />
                  <circle
                    cx="174"
                    cy="110"
                    r="62"
                    stroke="url(#kothuGold)"
                    strokeWidth="1.4"
                    strokeDasharray="4 4"
                  />
                  <circle cx="106" cy="110" r="46" stroke="#C94B32" strokeWidth="1.2" opacity="0.75" />
                  <circle cx="174" cy="110" r="46" stroke="#C94B32" strokeWidth="1.2" opacity="0.75" />

                  {/* Twin ceremonial flame drops */}
                  <path
                    d="M106 82C113 94 117 104 117 112C117 119 112 124 106 124C100 124 95 119 95 112C95 104 99 94 106 82Z"
                    fill="url(#flameGrad)"
                  />
                  <path
                    d="M174 82C181 94 185 104 185 112C185 119 180 124 174 124C168 124 163 119 163 112C163 104 167 94 174 82Z"
                    fill="url(#flameGrad)"
                  />

                  {/* Central harmony diamond */}
                  <path
                    d="M140 94L150 110L140 126L130 110L140 94Z"
                    stroke="#E6CA8E"
                    strokeWidth="1.2"
                    fill="rgba(200,164,93,0.18)"
                  />

                  <defs>
                    <linearGradient id="kothuGold" x1="40" y1="40" x2="240" y2="180" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#E6CA8E" />
                      <stop offset="1" stopColor="#8C6B2D" />
                    </linearGradient>
                    <linearGradient id="flameGrad" x1="0" y1="82" x2="0" y2="124" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#E6CA8E" />
                      <stop offset="0.6" stopColor="#C94B32" />
                      <stop offset="1" stopColor="#721B2B" />
                    </linearGradient>
                  </defs>
                </svg>

                <h3 className="mt-4 font-display text-xl sm:text-2xl font-bold text-gold-light">
                  {t(chomappanKothuData.title)}
                </h3>
                <p className="mt-1 font-serif text-sm tracking-[0.16em] text-ivory/70 uppercase">
                  Komaram &amp; Chomappan in Sacred Unison
                </p>

                <div className="mt-6 flex items-center justify-center gap-2 rounded-xl border border-gold/25 bg-black/30 px-4 py-3 text-xs text-ivory/75">
                  <Camera className="h-4 w-4 text-gold shrink-0" aria-hidden="true" />
                  <span>{t(chomappanKothuData.photoPendingNote)}</span>
                </div>
              </div>
            )}
          </RevealSection>
        </div>
      </div>
    </section>
  );
}
