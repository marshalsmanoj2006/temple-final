import { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Calendar, Clock, Sparkles, Sun, LayoutGrid } from 'lucide-react';
import { festivalData } from '../data/templeData';
import { useLanguage } from '../context/LanguageContext';
import PageTransition from '../components/PageTransition';
import RevealSection from '../components/RevealSection';
import SectionHeading from '../components/SectionHeading';
import CountdownTimer from '../components/CountdownTimer';
import OrnamentDivider from '../components/OrnamentDivider';

export default function ThalappoliPage() {
  const { t } = useLanguage();
  const [selectedDay, setSelectedDay] = useState(0); // 0..5, or 'all'
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);

  const days = festivalData.scheduleDays;

  return (
    <PageTransition>
      {/* Parallax Festive Hero Banner */}
      <section
        ref={heroRef}
        className="relative overflow-hidden bg-obsidian text-white py-20 sm:py-28"
      >
        <motion.div
          style={{ y: bgY }}
          className="absolute inset-0 will-change-transform"
        >
          <img
            src={festivalData.bannerImage}
            alt={t(festivalData.title)}
            className="h-full w-full object-cover object-center hero-ken-burns"
          />
        </motion.div>
        <div
          className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/75 to-obsidian/60"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-br from-crimson/35 via-transparent to-obsidian/60"
          aria-hidden="true"
        />

        <div className="temple-container relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 rounded-full border border-champagne/45 bg-champagne/15 backdrop-blur-xl px-4 py-1.5 text-xs sm:text-sm font-bold text-champagne-light mb-6"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>{t({ ml: 'താലപ്പൊലി മഹോത്സവം', en: 'Thalappoli Mahotsavam' })}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="font-display text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.32]"
          >
            {t(festivalData.title)}
          </motion.h1>

          <OrnamentDivider light className="my-5" />

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="mx-auto max-w-2xl text-base sm:text-lg text-white/90 leading-[1.85]"
          >
            {t(festivalData.subtitle)}
          </motion.p>

          {/* Confirmed Festival Dates */}
          <div className="mt-8 flex flex-col items-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 px-5 py-2.5 text-sm sm:text-base font-extrabold text-champagne-light">
              <Calendar className="h-4 w-4 shrink-0" />
              <span>{t(festivalData.displayDateLabel)}</span>
            </div>
            <span className="inline-flex items-center rounded-full bg-crimson/85 backdrop-blur-md px-4 py-1.5 text-xs sm:text-sm font-bold text-white shadow-crimson">
              {t(festivalData.chanthaDateLabel)}
            </span>
          </div>

          <div className="mt-9">
            <CountdownTimer targetDate={festivalData.targetDate} />
          </div>
        </div>
      </section>

      {/* Official Poster & Programme Highlights Bento */}
      <section className="py-14 sm:py-20 bg-stone/65 border-b border-hairline">
        <div className="temple-container max-w-6xl">
          <RevealSection>
            <div className="overflow-hidden rounded-[2rem] bg-white border border-hairline shadow-elevated grid grid-cols-1 lg:grid-cols-12 items-center">
              <div className="lg:col-span-5 ambient-obsidian p-6 sm:p-10 flex items-center justify-center">
                <motion.img
                  whileHover={{ scale: 1.03, rotate: -0.5 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                  src={festivalData.posterImage}
                  alt={t({
                    ml: 'താലപ്പൊലി മഹോത്സവം 2027 ഔദ്യോഗിക പോസ്റ്റർ',
                    en: 'Thalappoli Mahotsavam 2027 Official Poster',
                  })}
                  className="w-full max-w-[300px] rounded-2xl border border-white/20 shadow-floating object-cover"
                />
              </div>

              <div className="lg:col-span-7 p-7 sm:p-11 space-y-6">
                <div>
                  <span className="inline-flex items-center rounded-full bg-crimson/10 border border-crimson/15 px-3.5 py-1 text-xs font-bold text-crimson">
                    {t({ ml: 'ഔദ്യോഗിക ഉത്സവ അറിയിപ്പ്', en: 'Official Festival Notice' })}
                  </span>
                  <h2 className="mt-4 font-display text-2xl sm:text-3xl font-extrabold text-obsidian leading-[1.38]">
                    {t(festivalData.displayDateLabel)}
                  </h2>
                  <p className="mt-2 text-base font-bold text-champagne-dark leading-[1.65]">
                    {t(festivalData.chanthaDateLabel)}
                  </p>
                </div>

                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-ink-subtle mb-3">
                    {t({ ml: 'പ്രധാന ഉത്സവ പരിപാടികൾ', en: 'Programme Highlights' })}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {festivalData.programmeHighlights.map((hl, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center rounded-full border border-hairline bg-stone/70 px-4 py-1.5 text-xs sm:text-sm font-bold text-obsidian transition-colors hover:bg-obsidian hover:text-white hover:border-obsidian"
                      >
                        {t(hl)}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="text-sm text-ink-secondary leading-[1.8]">
                  {t(festivalData.countdownNote)}
                </p>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Official Festival Invitation & Celebration Committee */}
      <section className="py-16 sm:py-24 bg-porcelain border-b border-hairline">
        <div className="temple-container max-w-4xl">
          <RevealSection>
            <div className="modern-card overflow-hidden">
              <div className="h-1.5 w-full bg-gradient-to-r from-crimson via-champagne to-crimson" />
              <div className="p-7 sm:p-11 lg:p-14">
                <div className="text-center max-w-2xl mx-auto">
                  <span className="inline-flex items-center rounded-full bg-stone border border-hairline px-4 py-1 text-xs sm:text-sm font-bold text-crimson">
                    {t(festivalData.invitation.badge)}
                  </span>
                  <h2 className="mt-4 font-display text-2xl sm:text-3xl font-extrabold text-obsidian leading-[1.4]">
                    {t(festivalData.invitation.title)}
                  </h2>
                  <p className="mt-2 text-sm sm:text-base font-bold text-champagne-dark">
                    {t(festivalData.displayDateLabel)}
                  </p>
                  <OrnamentDivider className="my-6" />
                </div>

                {/* Day 1 Opening Bento Strip */}
                <div className="mb-9 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-stone/85 border border-hairline p-5">
                    <div className="flex items-center gap-2 text-xs font-bold text-crimson">
                      <Sun className="h-4 w-4 text-champagne-dark" />
                      <span>
                        {t({ ml: 'ജനുവരി 26 (മകരം 12) • രാവിലെ', en: 'Jan 26 (Makaram 12) • Morning' })}
                      </span>
                    </div>
                    <p className="mt-2 text-sm sm:text-base font-bold text-obsidian leading-[1.6]">
                      {t({
                        ml: 'മുസ്ലിം തറവാട്ടിൽ നിന്നുള്ള പരമ്പരാഗത കാച്ചിമുണ്ട് സമർപ്പണം',
                        en: 'Traditional Kachi Mundu Offering from the Muslim Tharavadu',
                      })}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-obsidian text-white p-5">
                    <div className="flex items-center gap-2 text-xs font-bold text-champagne-light">
                      <Clock className="h-4 w-4" />
                      <span>
                        {t({ ml: 'ജനുവരി 26 (മകരം 12) • വൈകിട്ട് 3:30', en: 'Jan 26 (Makaram 12) • 3:30 PM' })}
                      </span>
                    </div>
                    <p className="mt-2 text-sm sm:text-base font-bold text-white leading-[1.6]">
                      {t({
                        ml: 'എടത്തിൽ തറവാട്ടിൽ നിന്നും കൊടിക്കൂറ എഴുന്നള്ളത്തും കൊടിയേറ്റവും',
                        en: 'Kodikkoora Ezhunnallathu from Edathil Tharavadu & Kodiyettam',
                      })}
                    </p>
                  </div>
                </div>

                {/* Invitation Letter Paragraphs */}
                <div className="space-y-5 text-[0.98rem] sm:text-[1.04rem] text-ink/90 leading-[1.95]">
                  {festivalData.invitation.paragraphs.map((para, idx) => (
                    <p key={idx}>{t(para)}</p>
                  ))}
                </div>

                {/* Signed Committee Block */}
                <div className="mt-10 pt-8 border-t border-hairline">
                  <p className="text-center text-xs sm:text-sm font-bold uppercase tracking-wider text-champagne-dark mb-6">
                    {t(festivalData.invitation.signOff)}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {festivalData.invitation.committee.map((member) => (
                      <div
                        key={member.id}
                        className="rounded-2xl bg-stone/75 border border-hairline px-5 py-4 text-center transition-colors hover:border-champagne/70"
                      >
                        <p className="font-display text-base sm:text-[1.05rem] font-extrabold text-obsidian leading-[1.5]">
                          {t(member.name)}
                        </p>
                        <p className="mt-1 text-xs sm:text-sm font-semibold text-crimson">
                          {t(member.role)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Interactive Day-by-Day Schedule (Modern App-Style Switcher) */}
      <section className="py-16 sm:py-24 bg-stone/65 border-b border-hairline">
        <div className="temple-container max-w-5xl">
          <RevealSection>
            <SectionHeading
              eyebrow={t({ ml: '6 ദിവസത്തെ ഉത്സവം', en: '6-Day Schedule' })}
              title={t(festivalData.scheduleHeading)}
              subtitle={t(festivalData.scheduleSubtitle)}
            />
          </RevealSection>

          {/* Animated Day Selector Tabs */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
            {days.map((day, idx) => {
              const isActive = selectedDay === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedDay(idx)}
                  className={`relative rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-colors leading-[1.5] ${
                    isActive
                      ? 'text-white'
                      : 'bg-white border border-hairline text-ink-secondary hover:text-obsidian hover:border-champagne'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="festival-day-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-obsidian shadow-soft"
                    />
                  )}
                  <span className="relative z-10">{t(day.dayLabel)}</span>
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setSelectedDay('all')}
              className={`relative inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-colors leading-[1.5] ${
                selectedDay === 'all'
                  ? 'text-white'
                  : 'bg-white border border-hairline text-crimson hover:border-crimson'
              }`}
            >
              {selectedDay === 'all' && (
                <motion.span
                  layoutId="festival-day-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-crimson shadow-crimson"
                />
              )}
              <LayoutGrid className="relative z-10 h-3.5 w-3.5" />
              <span className="relative z-10">
                {t({ ml: 'എല്ലാ ദിവസങ്ങളും', en: 'All Days' })}
              </span>
            </button>
          </div>

          {/* Animated Schedule View */}
          <div className="mt-8">
            <AnimatePresence mode="wait">
              {selectedDay === 'all' ? (
                <motion.div
                  key="all-days"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                  {days.map((day, idx) => (
                    <div key={idx} className="modern-card p-6 sm:p-7 flex flex-col">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-hairline">
                        <span className="rounded-full bg-obsidian px-3.5 py-1 text-xs font-bold text-champagne-light">
                          {t(day.dayLabel)}
                        </span>
                        <span className="text-xs font-bold text-crimson">
                          {t(day.datePlaceholder)}
                        </span>
                      </div>
                      <h3 className="mt-4 font-display text-xl font-extrabold text-obsidian leading-[1.45]">
                        {t(day.title)}
                      </h3>
                      <ul className="mt-5 space-y-3 flex-1">
                        {day.events.map((ev, eIdx) => (
                          <li
                            key={eIdx}
                            className="flex flex-col sm:flex-row sm:items-start gap-1.5 sm:gap-4 rounded-2xl bg-stone/70 px-4 py-3.5"
                          >
                            <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-champagne-dark shrink-0 sm:min-w-[8.75rem] whitespace-nowrap pt-0.5">
                              <Clock className="h-3.5 w-3.5 shrink-0" />
                              {t(ev.time)}
                            </span>
                            <span className="text-sm text-ink leading-[1.75]">
                              {t(ev.name)}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  key={`day-${selectedDay}`}
                  initial={{ opacity: 0, y: 16, scale: 0.99 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.99 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="modern-card p-7 sm:p-10"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-hairline">
                    <span className="inline-flex items-center rounded-full bg-obsidian px-4 py-1.5 text-sm font-bold text-champagne-light">
                      {t(days[selectedDay].dayLabel)}
                    </span>
                    <span className="rounded-full bg-crimson/10 border border-crimson/15 px-4 py-1.5 text-xs sm:text-sm font-bold text-crimson">
                      {t(days[selectedDay].datePlaceholder)}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl sm:text-3xl font-extrabold text-obsidian leading-[1.4]">
                    {t(days[selectedDay].title)}
                  </h3>

                  <ul className="mt-6 space-y-3.5">
                    {days[selectedDay].events.map((ev, eIdx) => (
                      <motion.li
                        key={eIdx}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: eIdx * 0.06, duration: 0.28 }}
                        className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-5 rounded-2xl bg-stone/75 border border-hairline/70 px-5 py-4"
                      >
                        <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-champagne-dark shrink-0 sm:min-w-[9rem] whitespace-nowrap pt-0.5">
                          <Clock className="h-4 w-4 shrink-0" />
                          {t(ev.time)}
                        </span>
                        <span className="text-sm sm:text-base font-medium text-ink leading-[1.8]">
                          {t(ev.name)}
                        </span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Signature Attractions (Modern Alternating Spreads) */}
      <section className="py-16 sm:py-24 bg-porcelain">
        <div className="temple-container">
          <RevealSection>
            <SectionHeading
              eyebrow={t({ ml: 'സവിശേഷതകൾ', en: 'Highlights' })}
              title={t(festivalData.attractionsHeading)}
              subtitle={t({
                ml: 'ഓർക്കാട്ടേരിയുടെ സാംസ്കാരികവും ആത്മീയവുമായ പാരമ്പര്യത്തെ ഉജ്ജ്വലമാക്കുന്ന പ്രധാന ചടങ്ങുകളും ആകർഷണങ്ങളും.',
                en: 'The iconic fair, processions, percussion, and sacred rituals that define Orkkatteri’s annual celebration.',
              })}
            />
          </RevealSection>

          <div className="mt-14 space-y-10 sm:space-y-14">
            {festivalData.attractions.map((item, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <RevealSection key={item.id} delay={0.04}>
                  <article className="modern-card modern-card-hover overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center group">
                    <div
                      className={`lg:col-span-6 h-64 sm:h-80 lg:h-full min-h-[300px] overflow-hidden bg-stone ${
                        reversed ? 'lg:order-2' : ''
                      }`}
                    >
                      <img
                        src={item.image}
                        alt={t(item.title)}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div
                      className={`lg:col-span-6 p-7 sm:p-10 lg:p-12 ${
                        reversed ? 'lg:order-1' : ''
                      }`}
                    >
                      <span className="inline-flex items-center rounded-full bg-crimson/10 border border-crimson/15 px-3.5 py-1 text-xs sm:text-sm font-bold text-crimson">
                        {t(item.tag)}
                      </span>
                      <h3 className="mt-4 font-display text-2xl sm:text-3xl font-extrabold text-obsidian leading-[1.38]">
                        {t(item.title)}
                      </h3>
                      <div
                        className="my-4 h-[3px] w-12 rounded-full bg-gradient-to-r from-crimson to-champagne"
                        aria-hidden="true"
                      />
                      <p className="text-sm sm:text-base text-ink-secondary leading-[1.9]">
                        {t(item.description)}
                      </p>
                    </div>
                  </article>
                </RevealSection>
              );
            })}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
