import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const TICKER_ITEMS = [
  {
    id: 'renovation',
    badge: { ml: 'പുനർനിർമ്മാണം', en: 'RENOVATION' },
    liveDot: false,
    text: {
      ml: 'പുനർനിർമ്മാണ നിധി ആരംഭിച്ചു — ഓർക്കാട്ടേരി ശ്രീ ശിവ ഭഗവതി ക്ഷേത്ര പുനർനിർമ്മാണത്തിൽ പങ്കാളികളാകൂ!',
      en: 'Punarnirmana Fund is Live — Be a part of the grand Orkkatteri Shiva-Bhagavathi Temple Renovation!',
    },
  },
  {
    id: 'koori',
    badge: { ml: '3 മാസത്തെ കുറി', en: '3-MONTH KOORI' },
    liveDot: true,
    text: {
      ml: 'മാസം ₹2,000 നിക്ഷേപിക്കൂ — മാരുതി ആൾട്ടോ K10 കാർ, 5 പവൻ സ്വർണം, ₹10 ലക്ഷം, അല്ലെങ്കിൽ ₹6,800 ഗൃഹോപകരണങ്ങൾ സ്വന്തമാക്കൂ!',
      en: 'Join for ₹2,000/month — Win a Maruti Alto K10, 5 Sovereigns of Gold, ₹10 Lakh, or ₹6,800 Home Appliances!',
    },
  },
  {
    id: 'lucky-draw',
    badge: { ml: 'ലക്കി ഡ്രോ', en: 'LUCKY DRAW' },
    liveDot: true,
    text: {
      ml: 'ഐഫോണും 50 ഇലക്ട്രിക് കെറ്റിലുകളും നേടൂ! ഫെബ്രുവരി 1 വൈകിട്ട് 5 മണിക്ക് കച്ചേരി മൈതാനിയിൽ നറുക്കെടുപ്പ്.',
      en: 'Win an iPhone & 50 Electric Kettles! Coupon drop closes Feb 1, 5 PM at Kacheri Maidan.',
    },
  },
  {
    id: 'contribute',
    badge: { ml: 'സഹകരിക്കൂ', en: 'CONTRIBUTE' },
    liveDot: false,
    text: {
      ml: 'ക്ഷേത്ര പുനർനിർമ്മാണ സംഭാവനകൾക്കും കുറിയിൽ ചേരാനും ഔദ്യോഗിക ക്ഷേത്ര ഭാരവാഹികളുമായി നേരിട്ട് ബന്ധപ്പെടുക.',
      en: 'Contact authorized temple representatives directly to donate for temple works and participate in the Koori.',
    },
  },
];

function TickerGroup({ items, t, groupIndex }) {
  return (
    <div
      className="flex shrink-0 items-center"
      aria-hidden={groupIndex === 1 ? 'true' : undefined}
    >
      {items.map((item) => (
        <div
          key={`${groupIndex}-${item.id}`}
          className="flex shrink-0 items-center gap-3 pr-6 sm:pr-8"
        >
          {/* Styled Pill Badge with Optional Live Pulsing Dot */}
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#f5c542]/75 bg-[#f5c542]/18 px-3 py-0.5 text-[11px] sm:text-xs font-extrabold tracking-wide text-[#f5c542] shadow-[0_0_12px_rgba(245,197,66,0.2)]">
            {item.liveDot && (
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#f5c542] opacity-80" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#f5c542]" />
              </span>
            )}
            <span>{t(item.badge)}</span>
          </span>

          {/* Crisp White Marquee Text */}
          <span className="whitespace-nowrap text-xs sm:text-[0.86rem] font-semibold text-white tracking-[0.01em]">
            {t(item.text)}
          </span>

          {/* Glowing Gold Star Separator */}
          <span
            aria-hidden="true"
            className="ml-2 sm:ml-3 text-[#f5c542] text-sm leading-none drop-shadow-[0_0_8px_rgba(245,197,66,0.85)]"
          >
            ✦
          </span>
        </div>
      ))}
    </div>
  );
}

export default function PunarnirmanaTicker() {
  const { lang, t } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const [touchPaused, setTouchPaused] = useState(false);

  const handleBarClick = () => {
    if (location.pathname === '/') {
      const target = document.getElementById('punarnirmana');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    navigate('/punarnirmanam');
  };

  return (
    <div
      className="no-print relative z-30 w-full overflow-x-hidden border-y border-[#f5c542]/45 shadow-[0_8px_28px_-10px_rgba(43,7,7,0.7)]"
      style={{
        background: 'linear-gradient(90deg, #4a0e0e 0%, #3a0909 52%, #2b0707 100%)',
      }}
    >
      <div className="relative flex items-center">
        {/* Clickable Infinite Scrolling Marquee Track */}
        <button
          type="button"
          onClick={handleBarClick}
          onTouchStart={() => setTouchPaused(true)}
          onTouchEnd={() => setTouchPaused(false)}
          onTouchCancel={() => setTouchPaused(false)}
          data-paused={touchPaused ? 'true' : 'false'}
          aria-label={
            lang === 'ml'
              ? 'ശിവക്ഷേത്ര പുനർനിർമ്മാണവും കുറി വിവരങ്ങളും കാണുക'
              : 'View Orkkatteri Temple Punarnirmana Fund and Koori details'
          }
          className="temple-marquee-wrapper relative flex-1 min-w-0 overflow-hidden py-2.5 sm:py-3 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#f5c542]"
        >
          {/* Left Soft Edge Fade */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 sm:w-10 bg-gradient-to-r from-[#4a0e0e] to-transparent"
          />

          <div className="temple-marquee-track">
            <TickerGroup items={TICKER_ITEMS} t={t} groupIndex={0} />
            <TickerGroup items={TICKER_ITEMS} t={t} groupIndex={1} />
          </div>

          {/* Right Soft Edge Fade */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 sm:w-14 bg-gradient-to-l from-[#2b0707] to-transparent"
          />
        </button>

        {/* Desktop Anchored Compact Gold Action Button (Hidden on Mobile) */}
        <div className="hidden lg:flex shrink-0 items-center bg-gradient-to-l from-[#2b0707] via-[#2b0707] to-transparent pl-3 pr-5 py-1.5 border-l border-[#f5c542]/25">
          <Link
            to="/punarnirmanam"
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#f5c542] via-[#ffe07d] to-[#f5c542] px-4 py-1.5 text-xs font-extrabold text-[#2b0707] shadow-[0_4px_16px_rgba(245,197,66,0.38)] transition-all duration-200 hover:brightness-105 hover:-translate-y-0.5 whitespace-nowrap"
          >
            <span>
              {lang === 'ml' ? 'സംഭാവന / കുറിയിൽ ചേരൂ' : 'Donate / Join Koori'}
            </span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
