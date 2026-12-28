import { MapPin, Phone, Mail, Navigation, Train, Plane, Building2, Info } from 'lucide-react';
import { contactData, siteInfo } from '../data/templeData';
import { useLanguage } from '../context/LanguageContext';
import PageTransition from '../components/PageTransition';
import RevealSection from '../components/RevealSection';
import SectionHeading from '../components/SectionHeading';
import OrnamentDivider from '../components/OrnamentDivider';

const distanceIcons = [Building2, Train, Plane];

export default function ContactPage() {
  const { t } = useLanguage();

  return (
    <PageTransition>
      {/* Modern Ambient Obsidian Header */}
      <section className="ambient-obsidian text-white py-16 sm:py-24 relative overflow-hidden">
        <div className="temple-container relative z-10 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md px-4 py-1.5 text-xs sm:text-sm font-bold text-champagne-light mb-5">
            <MapPin className="h-4 w-4" />
            <span>{t(siteInfo.locationBadge)} — 673501</span>
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-black text-white leading-[1.35]">
            {t(contactData.heading)}
          </h1>
          <OrnamentDivider light className="my-5" />
          <p className="mx-auto max-w-2xl text-base sm:text-lg text-white/85 leading-[1.85]">
            {t(contactData.subtitle)}
          </p>
        </div>
      </section>

      {/* Embedded Map + Address Card */}
      <section className="py-16 sm:py-20 bg-porcelain">
        <div className="temple-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <RevealSection className="lg:col-span-8">
              <div className="modern-card relative z-0 isolate overflow-hidden h-full min-h-[360px] sm:min-h-[440px]">
                <iframe
                  title={t({
                    ml: 'ഓർക്കാട്ടേരി ശ്രീ ശിവ ഭഗവതി ക്ഷേത്രം ഗൂഗിൾ മാപ്പ്',
                    en: 'Orkkatteri Sree Shiva Bhagavathi Temple Google Map',
                  })}
                  src={contactData.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full min-h-[360px] sm:min-h-[440px] border-0"
                  allowFullScreen
                />
              </div>
            </RevealSection>

            <RevealSection delay={0.07} className="lg:col-span-4">
              <div className="modern-card h-full p-7 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-5">
                  <div>
                    <span className="inline-flex rounded-full bg-crimson/10 px-3 py-1 text-xs font-bold text-crimson">
                      {t({ ml: 'ക്ഷേത്ര വിലാസം', en: 'Location' })}
                    </span>
                    <h2 className="mt-3 font-display text-xl sm:text-2xl font-extrabold text-obsidian leading-[1.4]">
                      {t(siteInfo.templeName)}
                    </h2>
                    <div className="mt-4 flex items-start gap-3 text-sm sm:text-base text-ink-secondary leading-[1.85]">
                      <MapPin className="h-5 w-5 text-crimson shrink-0 mt-1" />
                      <span>{t(siteInfo.fullAddress)}</span>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-stone/80 border border-hairline p-4">
                    <div className="flex items-center gap-2 text-xs font-bold text-champagne-dark">
                      <Mail className="h-4 w-4" />
                      <span>{t(contactData.emailLabel)}</span>
                    </div>
                    <p className="mt-1.5 text-sm sm:text-[0.95rem] font-bold text-obsidian break-words">
                      {contactData.email}
                    </p>
                    {contactData.emailIsPlaceholder && (
                      <span className="mt-2 inline-block rounded-full bg-white border border-hairline px-2.5 py-0.5 text-[11px] font-bold text-champagne-dark whitespace-nowrap">
                        {t({ ml: 'താൽക്കാലിക വിലാസം', en: 'Placeholder' })}
                      </span>
                    )}
                  </div>
                </div>

                <a
                  href={contactData.googleMapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full"
                >
                  <Navigation className="h-4 w-4 shrink-0" />
                  <span>{t({ ml: 'ഗൂഗിൾ മാപ്പിൽ വഴി കാണുക', en: 'Open Directions' })}</span>
                </a>
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* Distance Bento Strip */}
      <section className="py-16 sm:py-20 bg-stone/65 border-y border-hairline">
        <div className="temple-container">
          <RevealSection>
            <SectionHeading
              eyebrow={t({ ml: 'യാത്രാ വിവരം', en: 'Getting Here' })}
              title={t(contactData.distancesHeading)}
            />
          </RevealSection>

          <div className="mt-11 grid grid-cols-1 md:grid-cols-3 gap-6">
            {contactData.distances.map((item, idx) => {
              const Icon = distanceIcons[idx] || MapPin;
              return (
                <RevealSection key={idx} delay={idx * 0.06}>
                  <div className="modern-card modern-card-hover h-full p-7 text-center flex flex-col items-center">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-obsidian text-champagne-light shadow-soft mb-5">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-lg sm:text-xl font-extrabold text-obsidian leading-[1.45]">
                      {t(item.place)}
                    </h3>
                    <p className="mt-2 font-display text-3xl sm:text-4xl font-black text-crimson leading-tight">
                      {t(item.distance)}
                    </p>
                    <p className="mt-2 text-sm text-ink-secondary leading-[1.7]">
                      {t(item.detail)}
                    </p>
                  </div>
                </RevealSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* Committees Directory */}
      <section className="py-16 sm:py-24 bg-porcelain">
        <div className="temple-container">
          {/* Official 2027 Festival Celebration Committee */}
          <RevealSection className="mb-16">
            <SectionHeading
              eyebrow={t({ ml: 'താലപ്പൊലി മഹോത്സവം 2027', en: 'Festival Committee' })}
              title={t(contactData.festivalCommitteeHeading)}
            />
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {contactData.festivalCommitteeMembers.map((member, idx) => (
                <RevealSection key={member.id} delay={idx * 0.05}>
                  <div className="ambient-obsidian text-white rounded-3xl p-7 text-center shadow-elevated border border-white/10 hover:-translate-y-1 transition-transform duration-300">
                    <span className="inline-flex rounded-full bg-champagne/20 border border-champagne/40 px-3.5 py-1 text-xs font-bold text-champagne-light">
                      {t(member.role)}
                    </span>
                    <h3 className="mt-4 font-display text-lg sm:text-xl font-extrabold text-white leading-[1.48]">
                      {t(member.name)}
                    </h3>
                  </div>
                </RevealSection>
              ))}
            </div>
          </RevealSection>

          <RevealSection>
            <SectionHeading
              eyebrow={t({ ml: 'ഓഫീസ് & അന്വേഷണങ്ങൾ', en: 'Temple Office' })}
              title={t(contactData.committeeHeading)}
            />
          </RevealSection>

          <RevealSection className="mt-7 mb-9 max-w-3xl mx-auto">
            <div className="rounded-2xl border border-champagne/50 bg-champagne/10 px-5 py-3.5 flex items-start gap-3 text-xs sm:text-sm text-ink-secondary">
              <Info className="h-5 w-5 text-crimson shrink-0 mt-0.5" />
              <p className="leading-[1.8]">{t(contactData.committeeNotice)}</p>
            </div>
          </RevealSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {contactData.committeeMembers.map((member, idx) => (
              <RevealSection key={member.id} delay={idx * 0.05}>
                <div className="modern-card modern-card-hover h-full p-6 flex flex-col justify-between">
                  <div>
                    <span className="inline-flex rounded-full bg-stone px-3 py-1 text-xs font-bold text-crimson">
                      {t(member.role)}
                    </span>
                    <h3 className="mt-3.5 text-base sm:text-lg font-extrabold text-obsidian leading-[1.5]">
                      {t(member.name)}
                    </h3>
                  </div>

                  <a
                    href={`tel:${member.phone.replace(/\s+/g, '')}`}
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-stone/80 px-4 py-2 text-sm font-bold text-obsidian hover:bg-obsidian hover:text-white transition-colors w-fit"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-crimson" />
                    <span className="tabular-nums">{member.phone}</span>
                  </a>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
