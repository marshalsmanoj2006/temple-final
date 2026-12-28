import { Landmark, QrCode, ShieldAlert } from 'lucide-react';
import { donationData } from '../data/templeData';
import { useLanguage } from '../context/LanguageContext';
import RevealSection from '../components/RevealSection';

export default function DonationsSection() {
  const { lang, t } = useLanguage();

  return (
    <section
      id="donations"
      className="relative bg-ivory-warm py-20 sm:py-24 border-b border-sandstone/70 scroll-mt-20"
    >
      <div className="site-container">
        <RevealSection className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-ivory-pure px-4 py-1 text-xs sm:text-sm font-semibold text-gold-dark">
              <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {lang === 'ml' ? 'ഔദ്യോഗിക വിവരങ്ങൾ കാത്തിരിക്കുന്നു' : 'Pending Verified Details'}
              </span>
            </span>
            <h2 className="mt-4 font-display text-2xl sm:text-4xl font-extrabold text-maroon leading-[1.42]">
              {t(donationData.heading)}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-charcoal-soft max-w-2xl mx-auto">
              {t(donationData.pendingWarning)}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Bank & UPI Placeholders Ledger */}
            <div className="lg:col-span-8 rounded-3xl border border-sandstone bg-ivory-pure p-6 sm:p-8 shadow-editorial">
              <div className="flex items-center gap-3 border-b border-sandstone/70 pb-4 mb-5">
                <Landmark className="h-5 w-5 text-maroon" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold text-maroon">
                  {lang === 'ml' ? 'ബാങ്ക് / UPI വിവരങ്ങൾ' : 'Official Bank & UPI Details'}
                </h3>
              </div>

              <dl className="divide-y divide-sandstone/60">
                {donationData.fields.map((field) => (
                  <div
                    key={field.id}
                    className="grid grid-cols-1 sm:grid-cols-5 gap-1 sm:gap-4 py-3.5"
                  >
                    <dt className="sm:col-span-2 text-xs sm:text-sm font-semibold text-charcoal-muted">
                      {t(field.label)}
                    </dt>
                    <dd className="sm:col-span-3 text-sm sm:text-base font-semibold text-maroon">
                      {field.value || t(donationData.pendingStatus)}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Official UPI QR Placeholder Box */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center rounded-3xl border border-dashed border-gold/65 bg-ivory-pure p-7 text-center shadow-softCard">
              {donationData.published && donationData.verifiedQrImage ? (
                <img
                  src={donationData.verifiedQrImage}
                  alt={t(donationData.qrLabel)}
                  className="h-44 w-44 rounded-xl border border-sandstone object-contain"
                />
              ) : (
                <div className="flex h-36 w-36 items-center justify-center rounded-2xl border border-sandstone bg-ivory-warm text-gold-dark">
                  <QrCode className="h-14 w-14 opacity-60" aria-hidden="true" />
                </div>
              )}

              <h3 className="mt-5 font-display text-base font-bold text-maroon">
                {t(donationData.qrLabel)}
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-charcoal-muted leading-[1.75]">
                {t(donationData.pendingStatus)}
              </p>
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
