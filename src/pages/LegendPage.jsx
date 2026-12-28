import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowRight, BookOpen } from 'lucide-react';
import { legendData } from '../data/templeData';
import { useLanguage } from '../context/LanguageContext';
import PageTransition from '../components/PageTransition';
import RevealSection from '../components/RevealSection';
import OrnamentDivider from '../components/OrnamentDivider';

export default function LegendPage() {
  const { t } = useLanguage();
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 60%'],
  });
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
  });

  return (
    <PageTransition>
      {/* Modern Ambient Obsidian Header */}
      <section className="ambient-obsidian text-white py-16 sm:py-24 relative overflow-hidden">
        <div className="temple-container relative z-10 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md px-4 py-1.5 text-xs sm:text-sm font-bold text-champagne-light mb-5">
            <BookOpen className="h-4 w-4" />
            <span>{t({ ml: 'ക്ഷേത്ര പാരമ്പര്യം', en: 'Temple Heritage' })}</span>
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-black text-white leading-[1.35]">
            {t(legendData.heading)}
          </h1>
          <OrnamentDivider light className="my-5" />
          <p className="mx-auto max-w-2xl text-base sm:text-lg text-white/85 leading-[1.85]">
            {t(legendData.subtitle)}
          </p>
        </div>
      </section>

      {/* Scroll-Linked Storytelling Timeline */}
      <section className="py-16 sm:py-24 bg-porcelain">
        <div className="temple-container max-w-5xl">
          <div ref={timelineRef} className="relative">
            {/* Static subtle track */}
            <div
              className="hidden md:block absolute left-8 top-4 bottom-4 w-[2px] bg-hairline rounded-full"
              aria-hidden="true"
            />
            {/* Animated scroll-progress spine */}
            <motion.div
              style={{ scaleY: lineScale }}
              className="hidden md:block absolute left-8 top-4 bottom-4 w-[2px] origin-top rounded-full bg-gradient-to-b from-crimson via-champagne to-crimson"
              aria-hidden="true"
            />

            <div className="space-y-12 sm:space-y-16">
              {legendData.chapters.map((chapter, idx) => (
                <RevealSection key={chapter.id} delay={idx * 0.06}>
                  <article className="relative md:pl-24 group">
                    {/* Chapter Node */}
                    <div
                      className="hidden md:flex absolute left-3 top-8 h-10 w-10 items-center justify-center rounded-full bg-obsidian text-champagne-light border-4 border-porcelain shadow-soft font-display font-extrabold text-sm transition-transform duration-300 group-hover:scale-110 group-hover:bg-crimson"
                      aria-hidden="true"
                    >
                      {idx + 1}
                    </div>

                    <div className="modern-card modern-card-hover overflow-hidden">
                      <div className="grid grid-cols-1 lg:grid-cols-12">
                        <div className="lg:col-span-5 h-60 sm:h-72 lg:h-full min-h-[280px] overflow-hidden bg-stone">
                          <img
                            src={chapter.image}
                            alt={t(chapter.title)}
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                        </div>
                        <div className="lg:col-span-7 p-7 sm:p-10">
                          <span className="inline-flex items-center rounded-full bg-crimson/10 border border-crimson/15 px-3.5 py-1 text-xs font-bold text-crimson">
                            {t(chapter.stepLabel)}
                          </span>
                          <h2 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-obsidian leading-[1.38]">
                            {t(chapter.title)}
                          </h2>
                          <div
                            className="my-4 h-[3px] w-12 rounded-full bg-gradient-to-r from-crimson to-champagne"
                            aria-hidden="true"
                          />
                          <div className="space-y-4">
                            {chapter.paragraphs.map((para, pIdx) => (
                              <p
                                key={pIdx}
                                className="text-sm sm:text-base text-ink-secondary leading-[1.92]"
                              >
                                {t(para)}
                              </p>
                            ))}
                          </div>

                          {chapter.highlightQuote && (
                            <blockquote className="mt-6 rounded-2xl bg-stone/85 border-l-4 border-crimson px-5 py-4 text-sm sm:text-base font-bold text-obsidian leading-[1.85]">
                              {t(chapter.highlightQuote)}
                            </blockquote>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                </RevealSection>
              ))}
            </div>
          </div>

          {/* Closing CTA Banner */}
          <RevealSection className="mt-16">
            <div className="ambient-obsidian text-white rounded-[2rem] p-8 sm:p-11 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left shadow-elevated">
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-extrabold text-white leading-[1.42]">
                  {t({
                    ml: 'താലപ്പൊലി മഹോത്സവം 2027 കാണുക',
                    en: 'Explore Thalappoli Mahotsavam 2027',
                  })}
                </h3>
                <p className="mt-1.5 text-sm sm:text-base text-white/80 leading-[1.8]">
                  {t({
                    ml: '2027 ജനുവരി 26 – 31 (മകരം 12 – 17) • ഓർക്കാട്ടേരി ചന്ത ഫിബ്രവരി 05 വരെ.',
                    en: 'January 26 – 31, 2027 (Makaram 12 – 17) • Chantha through February 5.',
                  })}
                </p>
              </div>
              <Link to="/thalappoli-2027" className="btn-champagne shrink-0">
                <span>{t({ ml: 'താലപ്പൊലി മഹോത്സവം', en: 'Thalappoli Mahotsavam' })}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </RevealSection>
        </div>
      </section>
    </PageTransition>
  );
}
