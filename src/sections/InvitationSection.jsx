import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Printer, X } from 'lucide-react';
import { committeeData, festivalData, invitationData, siteInfo } from '../data/templeData';
import { useLanguage } from '../context/LanguageContext';
import RevealSection from '../components/RevealSection';
import OrnamentDivider from '../components/OrnamentDivider';

function InvitationLetterBody({ t, lang }) {
  return (
    <div className="invitation-print-sheet relative overflow-hidden rounded-2xl border-2 border-gold/70 bg-ivory-pure p-6 sm:p-12 lg:p-14 shadow-editorial text-charcoal">
      {/* Traditional Double Inner Gold Border */}
      <div
        className="pointer-events-none absolute inset-3 sm:inset-4 rounded-xl border border-gold/40"
        aria-hidden="true"
      />

      <div className="relative z-10">
        {/* Crown Emblem & Temple Header */}
        <div className="flex flex-col items-center text-center">
          <div className="h-20 w-20 sm:h-24 sm:w-24 rounded-full p-[2.5px] bg-gradient-to-b from-gold-light via-gold to-gold-dark shadow-goldGlow">
            <img
              src={siteInfo.emblemImage}
              alt={t(siteInfo.templeName)}
              className="h-full w-full rounded-full object-cover"
            />
          </div>

          <h3 className="mt-5 font-display text-2xl sm:text-3xl font-black text-maroon leading-[1.4]">
            {siteInfo.templeName.ml}
          </h3>
          <p className="mt-1 font-serif text-xs sm:text-sm tracking-[0.18em] text-gold-dark uppercase">
            {siteInfo.templeNameUpperEn}
          </p>
          <p className="mt-1.5 text-xs sm:text-sm text-charcoal-muted">
            {t(siteInfo.fullAddress)}
          </p>

          <div className="mt-5 inline-flex flex-col items-center rounded-xl border border-gold/45 bg-ivory-warm/80 px-6 py-3">
            <span className="font-display text-lg sm:text-xl font-extrabold text-maroon">
              {t(festivalData.title)}
            </span>
            <span className="text-xs sm:text-sm font-semibold text-burgundy mt-0.5">
              {festivalData.datesMalayalam} ({festivalData.malayalamCalendarDates})
            </span>
          </div>
        </div>

        <OrnamentDivider className="my-8" />

        {/* Verbatim Official Festival Invitation Paragraphs */}
        <div className="space-y-6 text-[0.98rem] sm:text-[1.08rem] text-charcoal leading-[2.0] max-w-[68ch] mx-auto text-left">
          {invitationData.paragraphs.map((paragraph, idx) => (
            <p key={idx} className="indent-6 sm:indent-8">
              {t(paragraph)}
            </p>
          ))}
        </div>

        <OrnamentDivider className="my-8" />

        {/* Official Sign-off & Committee Signatures */}
        <div className="text-center">
          <p className="font-display text-base sm:text-lg font-bold text-maroon">
            {t(invitationData.signOff)}
          </p>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
            {committeeData.members.map((member) => (
              <div
                key={member.id}
                className="rounded-xl border border-sandstone bg-ivory/80 px-4 py-3.5"
              >
                <p className="font-display text-base font-extrabold text-maroon leading-[1.45]">
                  {t(member.name)}
                </p>
                <p className="text-xs sm:text-sm font-semibold text-gold-dark mt-0.5">
                  {t(member.role)}
                </p>
              </div>
            ))}
          </div>

          {lang === 'en' && (
            <p className="mt-6 text-xs text-charcoal-muted italic">
              Switch language to മലയാളം in the top bar to read or print the verbatim official Malayalam invitation.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default function InvitationSection() {
  const { lang, t } = useLanguage();
  const [readerOpen, setReaderOpen] = useState(false);

  const handlePrint = () => {
    document.body.classList.add('printing-invitation');
    window.print();
    window.setTimeout(() => {
      document.body.classList.remove('printing-invitation');
    }, 600);
  };

  useEffect(() => {
    if (!readerOpen) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setReaderOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [readerOpen]);

  return (
    <section
      id="invitation"
      className="relative bg-ivory-warm py-20 sm:py-28 border-y border-sandstone/70 scroll-mt-20"
    >
      <div className="site-container">
        <RevealSection className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-maroon leading-[1.38]">
            {t(invitationData.heading)}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-charcoal-soft">
            {t(invitationData.subheading)}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3.5 no-print">
            <button
              type="button"
              onClick={() => setReaderOpen(true)}
              className="btn-maroon"
            >
              <BookOpen className="h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />
              <span>{t(invitationData.readButtonLabel)}</span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="btn-outline-maroon"
            >
              <Printer className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t(invitationData.printButtonLabel)}</span>
            </button>
          </div>
        </RevealSection>

        {/* Full Heirloom Invitation Display Directly on Page (Verbatim) */}
        <RevealSection delay={0.08} className="max-w-4xl mx-auto">
          <InvitationLetterBody t={t} lang={lang} />
        </RevealSection>
      </div>

      {/* Dedicated Distraction-Free Reader & Print Modal */}
      <AnimatePresence>
        {readerOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={t(invitationData.heading)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="print-invitation-portal fixed inset-0 z-[95] overflow-y-auto bg-maroon-dark/90 backdrop-blur-md p-4 sm:p-8"
          >
            <div className="mx-auto max-w-4xl">
              <div className="no-print mb-4 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="btn-gold !py-2.5 !px-5 text-xs sm:text-sm"
                >
                  <Printer className="h-4 w-4" aria-hidden="true" />
                  <span>{t(invitationData.printButtonLabel)}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setReaderOpen(false)}
                  aria-label={lang === 'ml' ? 'അടയ്ക്കുക' : 'Close reader'}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 bg-maroon text-gold-light hover:bg-burgundy"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <InvitationLetterBody t={t} lang={lang} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
