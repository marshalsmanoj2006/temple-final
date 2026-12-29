import { Compass, ExternalLink, MapPin, Plane, TrainFront } from 'lucide-react';
import { locationData, siteInfo } from '../data/templeData';
import { useLanguage } from '../context/LanguageContext';
import RevealSection from '../components/RevealSection';

const iconMap = {
  Compass,
  TrainFront,
  Plane,
};

export default function TempleInfoSection() {
  const { lang, t } = useLanguage();

  return (
    <section
      id="location"
      className="relative bg-ivory-warm py-20 sm:py-28 border-t border-sandstone/70 scroll-mt-28"
    >
      <div className="site-container">
        <RevealSection className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-maroon leading-[1.38]">
            {t(locationData.heading)}
          </h2>
          <p className="mt-3 text-base text-charcoal-soft">
            {siteInfo.templeName.ml} • {t(siteInfo.fullAddress)}
          </p>
        </RevealSection>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left: Official Address & Verified Distances */}
          <RevealSection className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div className="rounded-3xl border border-sandstone bg-ivory-pure p-6 sm:p-8 shadow-editorial">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-maroon text-gold-light">
                  <MapPin className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-gold-dark">
                    {t(locationData.addressLabel)}
                  </span>
                  <h3 className="mt-1 font-display text-xl sm:text-2xl font-extrabold text-maroon leading-[1.4]">
                    {siteInfo.templeName.ml}
                  </h3>
                  <p className="mt-1.5 text-base font-medium text-charcoal">
                    {siteInfo.fullAddress.ml}
                  </p>
                  <p className="mt-0.5 font-latin text-sm text-charcoal-muted">
                    {siteInfo.fullAddress.en}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-sandstone bg-ivory-pure p-6 sm:p-8 shadow-editorial flex-1">
              <h3 className="font-display text-lg sm:text-xl font-bold text-maroon mb-5">
                {t(locationData.distancesHeading)}
              </h3>
              <div className="space-y-4">
                {locationData.distances.map((item) => {
                  const Icon = iconMap[item.icon] || Compass;
                  return (
                    <div
                      key={item.id}
                      className="flex items-start justify-between gap-4 rounded-2xl border border-sandstone/70 bg-ivory/75 p-4"
                    >
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-maroon/10 text-maroon">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div>
                          <p className="font-display text-sm sm:text-base font-bold text-charcoal leading-[1.45]">
                            {t(item.place)}
                          </p>
                          <p className="text-xs sm:text-sm text-charcoal-muted">
                            {t(item.note)}
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0 rounded-full border border-gold/45 bg-ivory-pure px-3 py-1 text-xs sm:text-sm font-bold text-maroon whitespace-nowrap">
                        {t(item.distance)}
                      </span>
                    </div>
                  );
                })}
              </div>
              {locationData.routeNote && (
                <p className="mt-4 text-xs text-charcoal-muted">
                  * {t(locationData.routeNote)}
                </p>
              )}
            </div>
          </RevealSection>

          {/* Right: Verified Map Slot / Architectural Location Map Placeholder (No Guessed Coordinates) */}
          <RevealSection delay={0.1} className="lg:col-span-6">
            {locationData.verifiedMapEmbedUrl ? (
              <div className="h-full min-h-[380px] overflow-hidden rounded-3xl border border-sandstone shadow-editorial">
                <iframe
                  title={t(siteInfo.templeName)}
                  src={locationData.verifiedMapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full min-h-[380px] border-0"
                />
              </div>
            ) : (
              <div className="relative flex h-full min-h-[380px] flex-col justify-between overflow-hidden rounded-3xl border border-gold/45 bg-temple-maroon p-7 sm:p-10 text-ivory shadow-sanctum">
                <div
                  className="temple-lattice pointer-events-none absolute inset-0 opacity-45"
                  aria-hidden="true"
                />

                {/* Stylized Kerala Landmark Compass Graphic */}
                <div className="relative z-10 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-maroon-dark/65 px-3.5 py-1 text-xs font-semibold text-gold-light">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{siteInfo.locationShort.ml} — {siteInfo.pincode}</span>
                  </span>
                  <span className="font-serif text-xs tracking-[0.18em] text-gold/80 uppercase">
                    Kerala, India
                  </span>
                </div>

                {/* Central Pin Graphic */}
                <div className="relative z-10 my-8 flex flex-col items-center text-center">
                  <div className="relative flex h-24 w-24 items-center justify-center">
                    <span
                      className="absolute inset-0 rounded-full border border-gold/30 animate-ping"
                      style={{ animationDuration: '3.4s' }}
                      aria-hidden="true"
                    />
                    <span
                      className="absolute inset-2 rounded-full border border-gold/55"
                      aria-hidden="true"
                    />
                    <div className="relative h-14 w-14 rounded-full p-0.5 bg-gradient-to-b from-gold-light to-gold shadow-goldGlow">
                      <img
                        src={siteInfo.emblemImage}
                        alt={t(siteInfo.templeName)}
                        className="h-full w-full rounded-full object-cover"
                      />
                    </div>
                  </div>

                  <h3 className="mt-5 font-display text-xl sm:text-2xl font-extrabold text-ivory leading-[1.4]">
                    {siteInfo.templeName.ml}
                  </h3>
                  <p className="mt-1 text-sm text-gold-pale/90">
                    {lang === 'ml'
                      ? 'ഓർക്കാട്ടേരി ടൗണിന് തൊട്ടുമുൻപിൽ • വടകര, കേരളം 673501'
                      : 'Directly in front of Orkkatteri Town • Vadakara, Kerala 673501'}
                  </p>
                  <p className="mt-4 max-w-md text-xs sm:text-sm text-ivory/75 leading-[1.8]">
                    {t(locationData.mapPendingNote)}
                  </p>
                </div>

                <div className="relative z-10 flex justify-center">
                  <a
                    href={locationData.googleMapsSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold"
                  >
                    <span>
                      {lang === 'ml' ? 'ഗൂഗിൾ മാപ്പിൽ തിരയുക' : 'Open Location in Google Maps'}
                    </span>
                    <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            )}
          </RevealSection>
        </div>
      </div>
    </section>
  );
}
