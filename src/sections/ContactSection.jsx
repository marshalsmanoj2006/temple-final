import { Building2, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { contactData, locationData, siteInfo } from '../data/templeData';
import { useLanguage } from '../context/LanguageContext';
import RevealSection from '../components/RevealSection';
import OrnamentDivider from '../components/OrnamentDivider';

const channelIcons = {
  Phone,
  Building2,
  Mail,
};

export default function ContactSection() {
  const { lang, t } = useLanguage();

  return (
    <section
      id="contact"
      className="relative bg-ivory py-20 sm:py-28 scroll-mt-20"
    >
      <div className="site-container">
        <RevealSection className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-display text-3xl sm:text-5xl font-black text-maroon leading-[1.35]">
            {t(contactData.heading)}
          </h2>
          <OrnamentDivider className="my-5" />
          <p className="font-display text-base sm:text-lg font-semibold text-burgundy">
            {t(contactData.pendingNotice)}
          </p>
        </RevealSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-6xl mx-auto">
          {contactData.channels.map((channel) => {
            const Icon = channelIcons[channel.icon] || Phone;
            return (
              <RevealSection key={channel.id}>
                <div className="h-full rounded-2xl border border-sandstone bg-ivory-pure p-6 shadow-softCard">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-maroon/10 text-maroon mb-4">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-base font-bold text-maroon leading-[1.45]">
                    {t(channel.label)}
                  </h3>
                  <p className="mt-2 text-sm text-charcoal-muted leading-[1.8]">
                    {channel.value || t(contactData.pendingNotice)}
                  </p>
                </div>
              </RevealSection>
            );
          })}

          {/* Verified Address & Map Card */}
          <RevealSection delay={0.1}>
            <div className="h-full flex flex-col justify-between rounded-2xl border border-gold/55 bg-maroon p-6 text-ivory shadow-sanctum">
              <div>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold/20 text-gold-light mb-4">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-display text-base font-bold text-gold-light leading-[1.45]">
                  {lang === 'ml' ? 'ക്ഷേത്ര വിലാസം' : 'Temple Address'}
                </h3>
                <p className="mt-2 text-sm text-ivory/90 leading-[1.8]">
                  {siteInfo.templeName.ml}
                </p>
                <p className="text-xs sm:text-sm text-ivory/80 mt-0.5">
                  {t(siteInfo.fullAddress)}
                </p>
              </div>

              <a
                href={locationData.googleMapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-gold-light hover:underline"
              >
                <span>{lang === 'ml' ? 'മാപ്പിൽ കാണുക' : 'View on Map'}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </RevealSection>
        </div>
      </div>
    </section>
  );
}
