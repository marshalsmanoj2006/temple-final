/**
 * ============================================================================
 *  ഓർക്കാട്ടേരി ശ്രീ ശിവ ഭഗവതി ക്ഷേത്രം — കേന്ദ്രീകൃത ഡാറ്റാ ഫയൽ
 *  ORKKATTERI SREE SHIVA BHAGAVATHI TEMPLE — STRUCTURED CONTENT LAYER
 * ============================================================================
 *
 *  CONTENT ACCURACY & FUTURE UPDATES GUIDE:
 *  --------------------------------------------------------------------------
 *  All verified temple information, festival details, committee details,
 *  programmes, pooja timings, offerings, gallery items, donation placeholders,
 *  and contact details are separated cleanly from UI components here.
 *
 *  To update information when confirmed by the Temple Committee:
 *  - Official announcements -> `announcements`
 *  - Festival Day 2–6 schedules -> `festivalData.days[1..5].events`
 *  - Pooja timings -> `poojaData` (set `published: true` & fill `morning`/`evening`)
 *  - Vazhipadu offerings & rates -> `vazhipaduData.categories[i].items` (set `published: true`)
 *  - Donations / Bank / UPI -> `donationData` (set `published: true` & replace placeholders)
 *  - Contact numbers & email -> `contactData` (set `published: true` & replace placeholders)
 *  - Verified Google Maps embed URL -> `locationData.verifiedMapEmbedUrl`
 *  - Authentic temple photos -> drop into `/public/images/` and register in `galleryData.items`
 * ============================================================================
 */

// ---------------------------------------------------------------------------
// 1. OFFICIAL TEMPLE IDENTITY & METADATA
// ---------------------------------------------------------------------------
export const siteInfo = {
  templeName: {
    ml: 'ഓർക്കാട്ടേരി ശ്രീ ശിവ ഭഗവതി ക്ഷേത്രം',
    en: 'Orkkatteri Sree Shiva Bhagavathi Temple',
  },
  templeNameUpperEn: 'ORKKATTERI SREE SHIVA BHAGAVATHI TEMPLE',
  shortName: {
    ml: 'ഓർക്കാട്ടേരി ക്ഷേത്രം',
    en: 'Orkkatteri Temple',
  },
  locationShort: {
    ml: 'ഓർക്കാട്ടേരി, വടകര',
    en: 'Orkkatteri, Vadakara',
  },
  fullAddress: {
    ml: 'ഓർക്കാട്ടേരി, വടകര, കേരളം — 673501',
    en: 'Orkkatteri, Vadakara, Kerala — 673501',
  },
  pincode: '673501',
  heroSupportLine: {
    ml: 'ഭക്തിയുടെയും പാരമ്പര്യത്തിന്റെയും മതസൗഹാർദ്ദത്തിന്റെയും പുണ്യസംഗമം.',
    en: 'A sacred confluence of devotion, heritage, and communal harmony.',
  },
  footerClosingLine: {
    ml: 'ഭക്തിയുടെയും പാരമ്പര്യത്തിന്റെയും മതസൗഹാർദ്ദത്തിന്റെയും സംഗമം.',
    en: 'A confluence of devotion, heritage, and communal harmony.',
  },
  copyright: '© 2027 Orkkatteri Sree Shiva Bhagavathi Temple. All Rights Reserved.',
  emblemImage: '/images/temple-logo.png',
  heroImage: '/images/temple-hero.jpg',
  exteriorImage: '/images/temple-exterior.jpg',
  templeAudio: '/audio/temple-song.mp3',
};

// ---------------------------------------------------------------------------
// 2. NAVIGATION (8 OFFICIAL ITEMS)
// ---------------------------------------------------------------------------
export const navItems = [
  { id: 'home', path: '/', label: { ml: 'ഹോം', en: 'Home' } },
  { id: 'about', path: '/#about', label: { ml: 'ക്ഷേത്രത്തെക്കുറിച്ച്', en: 'About' } },
  { id: 'legend', path: '/#legend', label: { ml: 'ഐതിഹ്യം', en: 'Legend' } },
  {
    id: 'festival',
    path: '/#festival',
    label: { ml: 'താലപ്പൊലി മഹോത്സവം 2027', en: 'Thalappoli 2027' },
  },
  { id: 'programmes', path: '/#programmes', label: { ml: 'പരിപാടികൾ', en: 'Programmes' } },
  { id: 'gallery', path: '/#gallery', label: { ml: 'ഗാലറി', en: 'Gallery' } },
  { id: 'offerings', path: '/#offerings', label: { ml: 'വഴിപാടുകൾ', en: 'Offerings' } },
  { id: 'contact', path: '/#contact', label: { ml: 'ബന്ധപ്പെടുക', en: 'Contact' } },
];

// ---------------------------------------------------------------------------
// 3. OFFICIAL ANNOUNCEMENTS (FUTURE-READY)
// ---------------------------------------------------------------------------
export const announcements = [
  {
    id: 'thalappoli-2027',
    active: true,
    label: {
      ml: 'താലപ്പൊലി മഹോത്സവം 2027 — ജനുവരി 26 മുതൽ 31 വരെ (മകരം 12 – 17) • ഓർക്കാട്ടേരി ചന്ത: ജനുവരി 26 – ഫിബ്രവരി 05',
      en: 'Thalappoli Mahotsavam 2027 — January 26 to 31 (Makaram 12 – 17) • Orkkatteri Chantha: Jan 26 – Feb 5',
    },
    targetSection: 'festival',
  },
];

// ---------------------------------------------------------------------------
// 4. ABOUT THE TEMPLE SECTION
// ---------------------------------------------------------------------------
export const aboutData = {
  heading: {
    ml: 'ക്ഷേത്രത്തെക്കുറിച്ച്',
    en: 'About the Temple',
  },
  lead: {
    ml: 'ശ്രീ ശിവനും ഭഗവതിയും ഒരേ പുണ്യസന്നിധിയിൽ കുടികൊള്ളുന്ന ഓർക്കാട്ടേരിയുടെ ആത്മീയ ഹൃദയം.',
    en: 'The spiritual heart of Orkkatteri, where Lord Shiva and Goddess Bhagavathi abide together in sacred harmony.',
  },
  paragraphs: [
    {
      ml: 'കോഴിക്കോട് ജില്ലയിലെ വടകരയിൽ സ്ഥിതി ചെയ്യുന്ന ഓർക്കാട്ടേരി ശ്രീ ശിവ ഭഗവതി ക്ഷേത്രം ഭക്തിയുടെയും പൈതൃകത്തിന്റെയും പുണ്യസന്നിധിയാണ്. ഇടത്തിൽ തറവാട്ടിലെ ഭക്തയായ അമ്മയുമായി ബന്ധപ്പെട്ട ശിവക്ഷേത്ര ഉത്ഭവവും, കൊടുങ്ങല്ലൂരിൽ നിന്നെത്തിയ ഭഗവതിയുടെ മതമൈത്രി പാരമ്പര്യവും ഈ ക്ഷേത്രത്തെ കേരളത്തിന്റെ സാംസ്കാരിക പൈതൃകത്തിൽ വേറിട്ടതാക്കുന്നു.',
      en: 'Located in Orkkatteri, Vadakara, Kozhikode (673501), Orkkatteri Sree Shiva Bhagavathi Temple is a revered sanctuary of devotion and heritage. The origin legend of Lord Shiva linked with Idathil Tharavadu and the cherished tradition of Goddess Bhagavathi from Kodungallur give this temple a singular place in Kerala’s living cultural legacy.',
    },
    {
      ml: 'ജാതിമത ഭേദമന്യേ നാടൊന്നാകെ പങ്കുചേരുന്ന താലപ്പൊലി മഹോത്സവവും, കായക്കൊടി മുസ്ലിം തറവാട്ടിൽ നിന്നുള്ള പരമ്പരാഗത കാച്ചിമുണ്ട് സമർപ്പണവും, ചരിത്രപ്രസിദ്ധമായ ഓർക്കാട്ടേരി ചന്തയും, കോമരവും ചോമപ്പനും ചേർന്നാടുന്ന ചോമപ്പൻ കൊത്തും ഈ പുണ്യഭൂമിയുടെ അതുല്യമായ അടയാളങ്ങളാണ്.',
      en: 'Thalappoli Mahotsavam celebrated by the entire community beyond caste or creed, the traditional Kachi Mundu offering from Kayakkodi Muslim Tharavadu, the historic Orkkatteri Chantha, and the rare Chomappan Kothu ritual performed together by the Komaram and Chomappan define the enduring spirit of this sacred shrine.',
    },
  ],
  pillars: [
    {
      title: { ml: 'ശിവ-ഭഗവതി ചൈതന്യം', en: 'Shiva & Bhagavathi Sanctum' },
      detail: {
        ml: 'ശ്രീ ശിവനും ഭഗവതിയും ഒന്നിച്ച് ആരാധിക്കപ്പെടുന്ന പുണ്യസന്നിധി.',
        en: 'Dual sacred presence of Lord Shiva and Goddess Bhagavathi.',
      },
    },
    {
      title: { ml: 'മതസൗഹാർദ്ദ പാരമ്പര്യം', en: 'Enduring Communal Harmony' },
      detail: {
        ml: 'കായക്കൊടി മുസ്ലിം തറവാടുമായുള്ള കാലാതീതമായ സാഹോദര്യ ബന്ധം.',
        en: 'Timeless brotherhood shared with Kayakkodi Muslim Tharavadu.',
      },
    },
    {
      title: { ml: 'ഓർക്കാട്ടേരി, വടകര', en: 'Orkkatteri, Vadakara' },
      detail: {
        ml: 'ഓർക്കാട്ടേരി, വടകര, കേരളം — 673501.',
        en: 'Orkkatteri, Vadakara, Kerala — 673501.',
      },
    },
  ],
};

// ---------------------------------------------------------------------------
// 5. THALAPPOLI MAHOTSAVAM 2027 (FEATURED FESTIVAL EXPERIENCE)
// ---------------------------------------------------------------------------
export const festivalData = {
  title: {
    ml: 'താലപ്പൊലി മഹോത്സവം 2027',
    en: 'Thalappoli Mahotsavam 2027',
  },
  datesMalayalam: '2027 ജനുവരി 26 മുതൽ 31 വരെ',
  malayalamCalendarDates: 'മകരം 12 മുതൽ 17 വരെ',
  datesEnglish: 'January 26 – 31, 2027',
  tagline: {
    ml: 'ഓർക്കാട്ടേരിയുടെ ആത്മീയ പൈതൃകവും മതസൗഹാർദ്ദവും ആഘോഷിക്കുന്ന മഹോത്സവം.',
    en: 'The grand festival celebrating Orkkatteri’s spiritual heritage and communal harmony.',
  },
  posterImage: '/images/thalappoli-poster-2027.jpg',
  bannerImage: '/images/festival-banner.jpg',

  // IST (+05:30) boundaries for live status calculation (no negative countdowns)
  startIso: '2027-01-26T00:00:00+05:30',
  endIso: '2027-01-31T23:59:59+05:30',

  // Sub-section 1: Core Temple Rituals (ക്ഷേത്ര ചടങ്ങുകൾ)
  ritualHighlights: {
    title: { ml: 'ക്ഷേത്ര ചടങ്ങുകൾ', en: 'Temple Rituals' },
    subtitle: {
      ml: 'പൂർവ്വാചാരപ്രകാരം അനുഷ്ഠിക്കുന്ന പ്രധാന ക്ഷേത്ര ചടങ്ങുകൾ',
      en: 'Core traditional temple rituals observed during the Mahotsavam',
    },
    items: [
      {
        id: 'kachimundu',
        icon: 'Handshake',
        title: { ml: 'കാച്ചിമുണ്ട് സമർപ്പണം', en: 'Kachi Mundu Samarpanam' },
        note: {
          ml: 'മതസൗഹാർദ്ദത്തിന്റെ പ്രതീകമായി മുസ്ലീം തറവാട്ടിൽ നിന്നുള്ള സമർപ്പണം',
          en: 'Traditional offering from the Muslim Tharavadu symbolizing communal harmony',
        },
      },
      {
        id: 'kodikkoora',
        icon: 'Flag',
        title: { ml: 'കൊടിക്കൂറ എഴുന്നള്ളത്ത്', en: 'Kodikkoora Ezhunnallathu' },
        note: {
          ml: 'എടത്തിൽ തറവാട്ടിൽ നിന്നുള്ള ഭക്തിനിർഭരമായ കൊടിക്കൂറ വരവ്',
          en: 'Devotional ceremonial bringing of the sacred flag from Edathil Tharavadu',
        },
      },
      {
        id: 'kodiyettam',
        icon: 'Sparkles',
        title: { ml: 'കൊടിയേറ്റം', en: 'Kodiyettam' },
        note: {
          ml: 'താലപ്പൊലി മഹോത്സവത്തിന് പൂർവ്വാചാരപ്രകാരമുള്ള ശുഭാരംഭം',
          en: 'Auspicious ceremonial flag hoisting inaugurating Thalappoli Mahotsavam',
        },
      },
      {
        id: 'thalappoli',
        icon: 'Flame',
        title: { ml: 'താലപ്പൊലി', en: 'Thalappoli' },
        note: {
          ml: 'പ്രധാന ദിവസങ്ങളിൽ അമ്മമാരും, മറ്റു ദിവസങ്ങളിൽ കുഞ്ഞുകുട്ടികളും കോമരത്തിന്റെയും ചുമപ്പന്റെയും കൂടെയെടുക്കുന്ന താലപ്പൊലി.',
          en: 'Sacred Thalappoli offered alongside the Komaram and Chumappan—by mothers on the main days and by young children on the other days.',
        },
      },
      {
        id: 'chomappan-kothu-ritual',
        icon: 'Star',
        featured: true,
        targetSection: 'chomappan-kothu',
        dateBadge: {
          ml: 'പ്രധാന ഉത്സവ ദിനം • 2027 ജനുവരി 30 (മകരം 16)',
          en: 'Main Festival Day • January 30, 2027 (Makaram 16)',
        },
        title: { ml: 'ചോമപ്പൻ കൊത്ത്', en: 'Chomappan Kothu' },
        note: {
          ml: 'താലപ്പൊലി മഹോത്സവത്തിലെ ഏറ്റവും പ്രധാന ചടങ്ങ് — ജനുവരി 30 (മകരം 16)-ന് കോമരവും ചോമപ്പനും ചേർന്നാടുന്ന അപൂർവ്വവും ചരിത്രപരവുമായ അനുഷ്ഠാനം.',
          en: 'The main centerpiece ritual of Thalappoli Mahotsavam — performed on January 30 (Makaram 16) in sacred unison by the Komaram and Chomappan.',
        },
      },
    ],
  },

  // Sub-section 2: Stage & Cultural Programs (സ്റ്റേജ് & കലാപരിപാടികൾ)
  // Add more stage events cleanly to this `items` array whenever needed.
  stageHighlights: {
    title: { ml: 'സ്റ്റേജ് & കലാപരിപാടികൾ', en: 'Stage & Cultural Programs' },
    subtitle: {
      ml: 'മഹോത്സവത്തോടനുബന്ധിച്ച് നടക്കുന്ന സാംസ്കാരിക സദസ്സുകളും കലാവിരുന്നുകളും',
      en: 'Cultural assemblies, stage performances, and community gatherings',
    },
    items: [
      {
        id: 'samskarika-sadass',
        icon: 'Landmark',
        title: { ml: 'സാംസ്കാരിക സദസ്സ്', en: 'Cultural Assembly' },
        note: {
          ml: 'നാടിന്റെ പൈതൃകവും സൗഹാർദ്ദവും പങ്കുവെക്കുന്ന സാംസ്കാരിക സംഗമം',
          en: 'Community cultural gathering celebrating heritage and harmony',
        },
      },
      {
        id: 'prabhashanam',
        icon: 'BookOpen',
        title: { ml: 'പ്രഭാഷണം', en: 'Spiritual Discourse' },
        note: {
          ml: 'ആത്മീയവും സാംസ്കാരികവുമായ പ്രഭാഷണങ്ങൾ',
          en: 'Enlightening spiritual and cultural discourses',
        },
      },
      {
        id: 'mimicry-comedy',
        icon: 'Mic2',
        title: { ml: 'മിമിക്രി & കോമഡി ഷോ', en: 'Mimicry & Comedy Show' },
        note: {
          ml: 'പ്രശസ്ത കലാകാരന്മാർ അണിനിരക്കുന്ന ഹാസ്യവിരുന്നും മിമിക്രിയും',
          en: 'Lively comedy feast and mimicry performances by renowned artists',
        },
      },
      {
        id: 'kalaparipadikal',
        icon: 'Music',
        title: { ml: 'കലാപരിപാടികൾ', en: 'Cultural Programs' },
        note: {
          ml: 'ഉത്സവരാവുകളെ വർണ്ണാഭമാക്കുന്ന വൈവിധ്യമാർന്ന കലാവിരുന്നുകൾ',
          en: 'Vibrant artistic and cultural performances across festival evenings',
        },
      },
      {
        id: 'prasada-oottu',
        icon: 'Utensils',
        title: { ml: 'പ്രസാദ ഊട്ട്', en: 'Prasada Oottu' },
        note: {
          ml: 'ഭക്തജനങ്ങൾക്കായി ഒരുക്കുന്ന പവിത്രമായ പ്രസാദ ഊട്ട്',
          en: 'Sacred temple meal offered to devotees in fellowship',
        },
      },
      {
        id: 'aadaravu',
        icon: 'Award',
        title: { ml: 'ആദരവ്', en: 'Felicitation' },
        note: {
          ml: 'നാടിന്റെയും സമൂഹത്തിന്റെയും പ്രതിഭകളെ ആദരിക്കുന്ന ചടങ്ങ്',
          en: 'Ceremony honouring distinguished contributors of the community',
        },
      },
      {
        id: 'samapana-sadass',
        icon: 'Sun',
        title: { ml: 'സമാപന സദസ്സ്', en: 'Concluding Assembly' },
        note: {
          ml: 'മഹോത്സവത്തിന് മംഗളപൂർവ്വമായ സമാപനം കുറിക്കുന്ന സദസ്സ്',
          en: 'The formal concluding assembly of Thalappoli Mahotsavam 2027',
        },
      },
    ],
  },

  // Separate Historic Orkkatteri Chantha Feature
  chantha: {
    title: {
      ml: 'ചരിത്രപ്രസിദ്ധമായ ഓർക്കാട്ടേരി ചന്ത',
      en: 'Historic Orkkatteri Chantha',
    },
    datesMalayalam: '2027 ജനുവരി 26 മുതൽ ഫിബ്രവരി 05 വരെ',
    datesEnglish: 'January 26 – February 5, 2027',
    image: '/images/chantha-heritage.jpg',
    description: {
      ml: 'താലപ്പൊലി മഹോത്സവത്തോടനുബന്ധിച്ച് നടക്കുന്ന ചരിത്രപ്രസിദ്ധമായ ഓർക്കാട്ടേരി ചന്തയും കന്നുകാലിച്ചന്തയും വടക്കൻ കേരളത്തിന്റെ കാർഷിക-വ്യാപാര ചരിത്രത്തിലെ ശ്രദ്ധേയമായ അധ്യായമാണ്. ജനുവരി 26 മുതൽ ഫിബ്രവരി 05 വരെ നീണ്ടുനിൽക്കുന്ന ഈ ചന്ത വിവിധ ദേശങ്ങളിൽ നിന്നുള്ള കർഷകരെയും കച്ചവടക്കാരെയും നാട്ടുകാരെയും ഒന്നിപ്പിക്കുന്ന മതസൗഹാർദ്ദത്തിന്റെയും പാരമ്പര്യത്തിന്റെയും കൂട്ടായ്മയാണ്.',
      en: 'Held alongside Thalappoli Mahotsavam from January 26 to February 5, 2027, the historic Orkkatteri Chantha and its renowned cattle market (Kannukali Chantha) form a living chapter of North Kerala’s agrarian and cultural heritage—bringing farmers, traders, and families together in brotherhood and enduring tradition.',
    },
  },

  // Opening Day Timeline (January 26, 2027 / മകരം 12) — ONLY CONFIRMED DETAILS
  openingDay: {
    heading: {
      ml: 'ഉത്സവാരംഭ ദിനം — 2027 ജനുവരി 26',
      en: 'Festival Opening Day — January 26, 2027',
    },
    malayalamDate: 'മകരം 12',
    milestones: [
      {
        id: 'morning-kachimundu',
        time: { ml: 'രാവിലെ', en: 'Morning' },
        title: { ml: 'കാച്ചിമുണ്ട് സമർപ്പണം', en: 'Kachi Mundu Samarpanam' },
        description: {
          ml: 'മുസ്ലിം തറവാട്ടിൽ നിന്നുള്ള പരമ്പരാഗതമായ കാച്ചിമുണ്ട് സമർപ്പണം.',
          en: 'Traditional Kachi Mundu offering brought from the Muslim Tharavadu.',
        },
      },
      {
        id: 'afternoon-kodiyettam',
        time: { ml: 'വൈകിട്ട് 3:30', en: '3:30 PM' },
        title: {
          ml: 'കൊടിക്കൂറ എഴുന്നള്ളത്തും കൊടിയേറ്റവും',
          en: 'Kodikkoora Ezhunnallathu & Kodiyettam',
        },
        description: {
          ml: 'എടത്തിൽ തറവാട്ടിൽ നിന്നും കൊടിക്കൂറ എഴുന്നള്ളത്തും കൊടിയേറ്റവും.',
          en: 'Ceremonial Kodikkoora procession from Edathil Tharavadu followed by Kodiyettam.',
        },
      },
    ],
  },

  // Six-Day Festival Programme Selector
  // IMPORTANT: Only January 26 opening details are confirmed.
  // January 27–31 strictly display "പരിപാടി വിവരങ്ങൾ ഉടൻ ചേർക്കുന്നതാണ്."
  programmePendingText: {
    ml: 'പരിപാടി വിവരങ്ങൾ ഉടൻ ചേർക്കുന്നതാണ്.',
    en: 'Programme details will be updated soon.',
  },
  days: [
    {
      id: 'day-1',
      dayNumber: 1,
      gregorian: { ml: 'ജനുവരി 26', en: 'January 26' },
      malayalamMonth: { ml: 'മകരം 12', en: 'Makaram 12' },
      confirmed: true,
      events: [
        {
          time: { ml: 'രാവിലെ', en: 'Morning' },
          description: {
            ml: 'മുസ്ലിം തറവാട്ടിൽ നിന്നുള്ള പരമ്പരാഗതമായ കാച്ചിമുണ്ട് സമർപ്പണം.',
            en: 'Traditional Kachi Mundu offering from the Muslim Tharavadu.',
          },
        },
        {
          time: { ml: 'വൈകിട്ട് 3:30', en: '3:30 PM' },
          description: {
            ml: 'എടത്തിൽ തറവാട്ടിൽ നിന്നും കൊടിക്കൂറ എഴുന്നള്ളത്തും കൊടിയേറ്റവും.',
            en: 'Kodikkoora Ezhunnallathu from Edathil Tharavadu and Kodiyettam.',
          },
        },
      ],
    },
    {
      id: 'day-2',
      dayNumber: 2,
      gregorian: { ml: 'ജനുവരി 27', en: 'January 27' },
      malayalamMonth: { ml: 'മകരം 13', en: 'Makaram 13' },
      confirmed: false,
      events: [],
    },
    {
      id: 'day-3',
      dayNumber: 3,
      gregorian: { ml: 'ജനുവരി 28', en: 'January 28' },
      malayalamMonth: { ml: 'മകരം 14', en: 'Makaram 14' },
      confirmed: false,
      events: [],
    },
    {
      id: 'day-4',
      dayNumber: 4,
      gregorian: { ml: 'ജനുവരി 29', en: 'January 29' },
      malayalamMonth: { ml: 'മകരം 15', en: 'Makaram 15' },
      confirmed: false,
      events: [],
    },
    {
      id: 'day-5',
      dayNumber: 5,
      isMainDay: true,
      gregorian: { ml: 'ജനുവരി 30', en: 'January 30' },
      malayalamMonth: { ml: 'മകരം 16', en: 'Makaram 16' },
      confirmed: true,
      events: [
        {
          time: { ml: 'പ്രധാന ഉത്സവ ദിനം', en: 'Main Festival Day' },
          description: {
            ml: 'ചോമപ്പൻ കൊത്ത് — കോമരവും ചോമപ്പനും ചേർന്നാടുന്ന മഹോത്സവത്തിലെ പ്രധാന ചടങ്ങ്. (സമയവിവരം ഉടൻ ചേർക്കുന്നതാണ്.)',
            en: 'Chomappan Kothu — The main ritual of the festival performed together by the Komaram and Chomappan. (Exact timing will be updated soon.)',
          },
        },
      ],
    },
    {
      id: 'day-6',
      dayNumber: 6,
      gregorian: { ml: 'ജനുവരി 31', en: 'January 31' },
      malayalamMonth: { ml: 'മകരം 17', en: 'Makaram 17' },
      confirmed: false,
      events: [],
    },
  ],
};

// ---------------------------------------------------------------------------
// 6. TEMPLE HISTORY & LEGEND (ഐതിഹ്യം)
// ---------------------------------------------------------------------------
export const legendData = {
  heading: {
    ml: 'ഐതിഹ്യം',
    en: 'Temple History & Legend',
  },
  subtitle: {
    ml: 'തലമുറകളിലൂടെ കൈമാറി വന്ന ഓർക്കാട്ടേരിയുടെ ഭക്തിയുടെയും മതമൈത്രിയുടെയും പവിത്ര ചരിത്രം.',
    en: 'Sacred traditions of devotion, revelation, and communal unity passed across generations of Orkkatteri.',
  },
  accounts: [
    {
      id: 'shiva-origin',
      title: {
        ml: 'ശിവക്ഷേത്ര ഉത്ഭവം',
        en: 'Origin of the Shiva Shrine',
      },
      image: '/images/temple-exterior.jpg',
      paragraphs: [
        {
          ml: 'പണ്ട് ഇടത്തിൽ തറവാട്ടിലെ ശിവഭക്തയായ ഒരു അമ്മ കൂവ കിളച്ചപ്പോൾ ഒരു കല്ല് കണ്ടതായും, തുമ്പ തട്ടിയ ആ കല്ലിൽ നിന്ന് രക്തം പ്രവഹിച്ചതായുമാണ് ഐതിഹ്യം.',
          en: 'According to revered oral tradition, long ago a devout Shiva-worshipping mother from the Idathil Tharavadu discovered a stone while digging for arrowroot (koova), and sacred blood flowed from the spot where her tool struck it.',
        },
        {
          ml: 'ദിവ്യസാന്നിധ്യം തിരിച്ചറിഞ്ഞ തറവാട്ടുകാരും നാട്ടുകാരും ഭക്തിപൂർവ്വം അവിടെ ആരാധന ആരംഭിക്കുകയും, ആ പുണ്യഭൂമി ഓർക്കാട്ടേരി ശ്രീ ശിവ ഭഗവതി ക്ഷേത്രത്തിന്റെ ആത്മീയ കേന്ദ്രമായി പരിണമിക്കുകയും ചെയ്തു.',
          en: 'Recognizing the divine presence of Lord Shiva, the family and community began worshipping at that sacred spot, laying the spiritual foundation of Orkkatteri Sree Shiva Bhagavathi Temple.',
        },
      ],
    },
    {
      id: 'bhagavathi-harmony',
      title: {
        ml: 'ഭഗവതിയും മതമൈത്രിയും',
        en: 'Bhagavathi and Communal Harmony',
      },
      image: '/images/vilakku-evening.jpg',
      paragraphs: [
        {
          ml: 'കൊടുങ്ങല്ലൂരിൽ നിന്നെത്തിയ ഭഗവതി പുതുക്കുളങ്ങരയിൽ വെച്ച് കായക്കൊടി മുസ്ലിം തറവാട്ടിലെ പാത്തുമ്മയ്ക്ക് ദർശനം നൽകിയെന്നും, ഇതിന്റെ സ്മരണയ്ക്കായി പള്ളി നിർമ്മിക്കാൻ സ്ഥലം നൽകിയെന്നും ഐതിഹ്യമുണ്ട്.',
          en: 'Legend recounts that Goddess Bhagavathi, arriving from Kodungallur, granted a divine vision to Pathumma of the Kayakkodi Muslim Tharavadu at Puthukkulangara, and in sacred remembrance of this blessing, land was gifted to build a mosque.',
        },
        {
          ml: 'ഇന്നും ഉത്സവകാലത്ത് ഭഗവതിക്ക് ചാർത്താനുള്ള പട്ടും കാച്ചി മുണ്ടും കായക്കൊടി മുസ്ലിം തറവാട്ടിൽ നിന്നാണ് കൊണ്ടുവരുന്നത്.',
          en: 'To this very day, during the festival season, the ceremonial silk (pattu) and kachi mundu offered to Goddess Bhagavathi are brought from the Kayakkodi Muslim Tharavadu—preserving an inspiring legacy of mutual respect and faith.',
        },
      ],
    },
    {
      id: 'chantha-thalappoli',
      title: {
        ml: 'ചരിത്രപ്രസിദ്ധമായ ഓർക്കാട്ടേരി ചന്തയും താലപ്പൊലിയും',
        en: 'Historic Orkkatteri Chantha & Thalappoli',
      },
      image: '/images/chantha-heritage.jpg',
      paragraphs: [
        {
          ml: 'ചരിത്രപ്രസിദ്ധമായ ഓർക്കാട്ടേരി ചന്തയും കന്നുകാലിച്ചന്തയും, താലപ്പൊലി മഹോത്സവവും ഓർക്കാട്ടേരിയുടെ സാംസ്കാരിക പൈതൃകത്തിന്റെ അവിഭാജ്യ ഘടകങ്ങളാണ്. മതസൗഹാർദ്ദവും നാടിന്റെ പാരമ്പര്യവും കൂട്ടായ്മയും ഒത്തുചേരുന്ന ഈ കാലം പ്രദേശത്തിന്റെയാകെ ഉത്സവമായി മാറുന്നു.',
          en: 'The historic Orkkatteri Chantha, its traditional cattle market (Kannukali Chantha), and Thalappoli Mahotsavam stand at the heart of Orkkatteri’s cultural identity—uniting communal harmony, local heritage, and shared fellowship across the entire region.',
        },
        {
          ml: 'ഈ ഉത്സവത്തിലെ ഏറ്റവും അപൂർവ്വവും ശ്രദ്ധേയവുമായ ചടങ്ങുകളിലൊന്നാണ് കോമരവും ചോമപ്പനും ചേർന്നാടുന്ന ചോമപ്പൻ കൊത്ത്. പാരമ്പര്യവും ഭക്തിയും സമന്വയിക്കുന്ന ഈ ആചാരം ഓർക്കാട്ടേരിയുടെ സാംസ്കാരിക തനിമയ്ക്ക് വേറിട്ട മുഖം നൽകുന്നു.',
          en: 'Among the festival’s most distinctive traditions is Chomappan Kothu, an extraordinary sacred ritual performed together by the Komaram and Chomappan, giving Orkkatteri’s festival an unmistakable heritage identity.',
        },
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// 7. CHOMAPPAN KOTHU — SPECIAL FEATURE
// ---------------------------------------------------------------------------
export const chomappanKothuData = {
  dateBadge: {
    ml: 'പ്രധാന ഉത്സവ ദിനം • 2027 ജനുവരി 30 (മകരം 16)',
    en: 'Main Festival Day • January 30, 2027 (Makaram 16)',
  },
  title: {
    ml: 'ചോമപ്പൻ കൊത്ത്',
    en: 'Chomappan Kothu',
  },
  headline: {
    ml: 'കോമരവും ചോമപ്പനും ചേർന്നാടുന്ന അപൂർവ്വവും ചരിത്രപരവുമായ ചടങ്ങ്.',
    en: 'A rare and historic sacred ritual performed together by the Komaram and Chomappan.',
  },
  description: {
    ml: 'ഓർക്കാട്ടേരി ശ്രീ ശിവ ഭഗവതി ക്ഷേത്രത്തിലെ താലപ്പൊലി മഹോത്സവത്തിലെ ഏറ്റവും പ്രധാന ചടങ്ങാണ് ജനുവരി 30 (മകരം 16)-ന് നടക്കുന്ന ചോമപ്പൻ കൊത്ത്. കോമരവും ചോമപ്പനും ഒന്നിച്ച് അണിനിരന്ന് അനുഷ്ഠിക്കുന്ന ഈ അപൂർവ്വ പാരമ്പര്യ ചടങ്ങിൽ, ചോമപ്പൻ കൊത്തിനായി എഴുന്നള്ളുന്ന കോമരത്തിന് ഭക്തർ പരമ്പരാഗതമായ തോട്ടിയുമായി അകമ്പടി സേവിക്കുന്നു.',
    en: 'Celebrated on the main festival day of January 30 (Makaram 16), Chomappan Kothu is the defining ritual highlight of Thalappoli Mahotsavam at Orkkatteri Sree Shiva Bhagavathi Temple. Performed in sacred unison by the Komaram and Chomappan, the procession is accompanied by devotees bearing traditional Thotti alongside the Komaram.',
  },
  photos: [
    {
      id: 'ck-komaram',
      src: '/images/komaram.jpg',
      role: 'portrait',
      title: { ml: 'കോമരം', en: 'Komaram' },
      caption: {
        ml: 'ചോമപ്പൻ കൊത്ത് അനുഷ്ഠാനത്തിന്റെ ഭാഗമായുള്ള കോമരം.',
        en: 'The Komaram during the sacred Chomappan Kothu tradition.',
      },
    },
    {
      id: 'ck-chomappan',
      src: '/images/chomappan.jpg',
      role: 'portrait',
      title: { ml: 'ചോമപ്പൻ', en: 'Chomappan' },
      caption: {
        ml: 'ഓർക്കാട്ടേരി താലപ്പൊലി മഹോത്സവത്തിലെ ചോമപ്പൻ.',
        en: 'Chomappan during Orkkatteri Thalappoli Mahotsavam.',
      },
    },
    {
      id: 'ck-thotti',
      src: '/images/thotti.jpg',
      role: 'wide',
      title: { ml: 'തോട്ടി', en: 'Thotti' },
      caption: {
        ml: 'ചോമപ്പൻ കൊത്തിനായി എഴുന്നള്ളുന്ന കോമരത്തിന് അകമ്പടിയായി തോട്ടി എടുക്കുന്ന ഭക്തർ.',
        en: 'Devotees carrying the traditional Thotti accompanying the Komaram on the way to Chomappan Kothu.',
      },
    },
  ],
};

// ---------------------------------------------------------------------------
// 8. RELIGIOUS & CULTURAL HARMONY SECTION
// ---------------------------------------------------------------------------
export const harmonyData = {
  heading: {
    ml: 'മതസൗഹാർദ്ദത്തിന്റെ പുണ്യപാരമ്പര്യം',
    en: 'Sacred Tradition of Religious & Cultural Harmony',
  },
  quote: {
    ml: '“ജാതിമത ഭേദമന്യേ എല്ലാവരെയും ഒരുമയുടെ കണ്ണികളിൽ കോർത്തിണക്കുന്ന പാരമ്പര്യം.”',
    en: '“A timeless tradition weaving everyone together in bonds of unity beyond caste or creed.”',
  },
  narrative: [
    {
      ml: 'ഓർക്കാട്ടേരി ശ്രീ ശിവ ഭഗവതി ക്ഷേത്രവും കായക്കൊടി മുസ്ലിം തറവാടും തമ്മിലുള്ള ബന്ധം കേരളത്തിന്റെ മതസൗഹാർദ്ദ ചരിത്രത്തിലെ ഹൃദയസ്പർശിയായ അധ്യായമാണ്. പുതുക്കുളങ്ങരയിൽ വെച്ച് കായക്കൊടി മുസ്ലിം തറവാട്ടിലെ പാത്തുമ്മയ്ക്ക് ഭഗവതി ദർശനം നൽകിയതിന്റെ സ്മരണയും, പള്ളി നിർമ്മിക്കാൻ സ്ഥലം നൽകിയ പാരമ്പര്യവും തലമുറകളിലൂടെ ഇന്നും ജീവിക്കുന്നു.',
      en: 'The sacred bond between Orkkatteri Sree Shiva Bhagavathi Temple and the Kayakkodi Muslim Tharavadu stands as a deeply moving testament to Kerala’s communal harmony. Rooted in Bhagavathi’s darshan to Pathumma at Puthukkulangara and the gifting of land for a mosque, this bond lives vibrantly across generations.',
    },
    {
      ml: 'ഓരോ ഉത്സവകാലത്തും ജനുവരി 26 രാവിലെ മുസ്ലിം തറവാട്ടിൽ നിന്നുള്ള പരമ്പരാഗതമായ കാച്ചിമുണ്ട് സമർപ്പണത്തോടെയാണ് താലപ്പൊലി മഹോത്സവത്തിന് തുടക്കം കുറിക്കുന്നത്. പരസ്പര വിശ്വാസവും സാഹോദര്യവും നാടിന്റെ ഐക്യവും പ്രകാശിപ്പിക്കുന്ന ഈ ചടങ്ങ് ഓർക്കാട്ടേരിയുടെ അഭിമാനമാണ്.',
      en: 'Each festival season opens on the morning of January 26 with the traditional Kachi Mundu offering from the Muslim Tharavadu—a cherished rite radiating mutual trust, brotherhood, and the undivided unity of Orkkatteri.',
    },
  ],
  values: [
    { ml: 'കാച്ചിമുണ്ട് സമർപ്പണം', en: 'Kachi Mundu Samarpanam' },
    { ml: 'പരസ്പര വിശ്വാസം', en: 'Mutual Trust' },
    { ml: 'സാഹോദര്യം', en: 'Brotherhood' },
    { ml: 'മതസൗഹാർദ്ദം', en: 'Communal Harmony' },
    { ml: 'നാടിന്റെ ഐക്യം', en: 'Unity of the Land' },
  ],
};

// ---------------------------------------------------------------------------
// 9. OFFICIAL FESTIVAL INVITATION (VERBATIM — DO NOT ALTER MALAYALAM TEXT)
// ---------------------------------------------------------------------------
export const invitationData = {
  heading: {
    ml: 'ഔദ്യോഗിക ഉത്സവ ക്ഷണക്കത്ത്',
    en: 'Official Festival Invitation',
  },
  subheading: {
    ml: 'ഓർക്കാട്ടേരി ശ്രീ ശിവ ഭഗവതി ക്ഷേത്രം — താലപ്പൊലി മഹോത്സവം 2027',
    en: 'Orkkatteri Sree Shiva Bhagavathi Temple — Thalappoli Mahotsavam 2027',
  },
  readButtonLabel: {
    ml: 'ക്ഷണക്കത്ത് വായിക്കുക',
    en: 'Read Invitation',
  },
  printButtonLabel: {
    ml: 'പ്രിന്റ് / PDF സേവ് ചെയ്യുക',
    en: 'Print / Save as PDF',
  },
  // VERBATIM OFFICIAL MALAYALAM TEXT
  paragraphs: [
    {
      ml: 'ഓർക്കാട്ടേരി ശ്രീ ശിവ ഭഗവതി ക്ഷേത്രത്തിലെ ഈ വർഷത്തെ താലപ്പൊലി മഹോത്സവം 2027 ജനുവരി 26 മുതൽ 31 വരെ (മകരം 12 മുതൽ 17 വരെ) പൂർവാചാരപ്രകാരമുള്ള കർമ്മങ്ങളോടെ ഭക്തിനിർഭരമായും ആഘോഷപൂർവമായും നടത്തപ്പെടുകയാണ്. നാടിന്റെ ഐതിഹ്യവും പാരമ്പര്യവും ആചാരാനുഷ്ഠാനങ്ങളും മതസൗഹാർദ്ദവും ഒത്തുചേരുന്ന ഈ മഹോത്സവം ഓർക്കാട്ടേരിയുടെ സാംസ്കാരികവും ആത്മീയവുമായ പൈതൃകത്തിന്റെ ഭാഗമാണ്.',
      en: 'This year’s Thalappoli Mahotsavam at Orkkatteri Sree Shiva Bhagavathi Temple will be celebrated with deep devotion and traditional splendour from January 26 to 31, 2027 (Makaram 12 to 17), following time-honoured rituals. Uniting legend, heritage, sacred customs, and communal harmony, this grand festival stands at the heart of Orkkatteri’s cultural and spiritual legacy.',
    },
    {
      ml: 'ജനുവരി 26-ാം തീയതി മകരം 12-ന് രാവിലെ മുസ്ലിം തറവാട്ടിൽ നിന്നുള്ള പരമ്പരാഗതമായ കാച്ചിമുണ്ട് സമർപ്പണത്തോടെയും വൈകുന്നേരം 3 30ന് എടത്തിൽ തറവാട്ടിൽ നിന്നും കൊടിക്കൂറ എഴുന്നള്ളത്തോടുകൂടിയും കൊടിയേറ്റത്തോടെയും താലപ്പൊലി മഹോത്സവത്തിന് തുടക്കം കുറിക്കുകയാണ്. കാലങ്ങളായി നമ്മുടെ നാട് കാത്തുസൂക്ഷിക്കുന്ന മതസൗഹാർദ്ദത്തിന്റെയും സാഹോദര്യത്തിന്റെയും പരസ്പര സ്നേഹത്തിന്റെയും ഉത്തമ ഉദാഹരണമാണ് ഈ കാച്ചിമുണ്ട് സമർപ്പണ ചടങ്ങ്. ജാതിമത ഭേദമന്യേ എല്ലാ വിഭാഗം ജനങ്ങളെയും ഒരുമയുടെ കണ്ണികളിൽ കോർത്തിണക്കുന്ന ഈ ഉത്സവം ഒരു ക്ഷേത്രത്തിന്റെ മാത്രം ആഘോഷമല്ല, മറിച്ച് നാടിന്റെ മുഴുവൻ ജനങ്ങളുടെയും സ്വന്തം ആഘോഷമാണ്.',
      en: 'On January 26 (Makaram 12), the festival begins with the traditional offering of Kachi Mundu from the Muslim Tharavadu in the morning, followed at 3:30 PM by the ceremonial Kodikkoora Ezhunnallathu from Edathil Tharavadu and Kodiyettam. This Kachi Mundu Samarpanam endures as a shining example of communal harmony, brotherhood, and mutual love cherished by our land. Uniting people across all communities beyond caste or creed, this festival is not the celebration of a temple alone, but the shared festival of the entire village.',
    },
    {
      ml: 'മഹോത്സവത്തിലെ പ്രധാന ചടങ്ങുകളിലൊന്നായ താലപ്പൊലി വരവുകൾ ഭക്തിനിർഭരമായ അന്തരീക്ഷത്തിൽ ക്ഷേത്രസന്നിധിയിലേക്ക് എത്തിച്ചേരുന്നത് ഉത്സവത്തിന് പ്രത്യേക ചാരുതയും പകിട്ടും പകരുന്നതാണ്. താലപ്പൊലി വരവുകളും വാദ്യമേളങ്ങളും ക്ഷേത്രാചാരങ്ങളും ഭക്തജനങ്ങളുടെ പങ്കാളിത്തവും ചേർന്ന് മഹോത്സവത്തെ കൂടുതൽ വർണാഭമാക്കുന്നു. മഹോത്സവത്തോടനുബന്ധിച്ച് വിവിധ കലാപരിപാടികൾ, സാംസ്കാരിക സദസ്സ്, പ്രഭാഷണങ്ങൾ, പ്രസാദ ഊട്ട് തുടങ്ങി വൈവിധ്യമാർന്ന പരിപാടികളും സംഘടിപ്പിക്കുന്നതാണ്.',
      en: 'One of the festival’s central highlights, the devotional Thalappoli processions arriving at the temple premises, lends special grace and radiance to the celebration. Together, the Thalappoli processions, traditional percussion, temple rites, and the active participation of devotees make the Mahotsavam truly vibrant. Alongside the rituals, diverse cultural programmes, a cultural assembly, spiritual discourses, and Prasada Oottu will also be organised.',
    },
    {
      ml: 'ഭക്തിയുടെയും ആഘോഷത്തിന്റെയും സാംസ്കാരിക പൈതൃകത്തിന്റെയും സംഗമമായി മാറുന്ന ഈ മഹോത്സവം നാടിന്റെ ഉത്സവമായി മാറ്റാൻ ഓരോ നാട്ടുകാരന്റെയും പങ്കാളിത്തവും സഹകരണവും അനിവാര്യമാണ്. നമ്മുടെ നാടിന്റെ മതസൗഹാർദ്ദവും ഐക്യവും കൂടുതൽ ശക്തിപ്പെടുത്തിക്കൊണ്ട് ഈ വർഷത്തെ താലപ്പൊലി മഹോത്സവം എല്ലാവരുടെയും കൂട്ടായ്മയുടെയും സഹകരണത്തിന്റെയും ആഘോഷമായി മാറ്റാം. എല്ലാ ഭക്തജനങ്ങളെയും നാട്ടുകാരെയും ക്ഷേത്രസന്നിധിയിലേക്ക് ഹൃദയപൂർവം ക്ഷണിക്കുന്നതോടൊപ്പം ഉത്സവത്തിന്റെ തുടക്കം മുതൽ സമാപനം വരെ എല്ലാ ദിവസങ്ങളിലും എല്ലാ പരിപാടികളിലും സജീവമായി പങ്കെടുത്ത് ഈ മഹോത്സവം വിജയിപ്പിക്കണമെന്നും ഏവരുടെയും നിറഞ്ഞ സാന്നിധ്യവും ആത്മാർത്ഥമായ സഹകരണവും ഉണ്ടാകണമെന്നും സ്നേഹപൂർവം അഭ്യർത്ഥിക്കുന്നു.',
      en: 'To make this confluence of devotion, celebration, and cultural heritage a true festival of the land, the participation and cooperation of every villager is indispensable. Strengthening our communal harmony and unity, let us celebrate this year’s Thalappoli Mahotsavam together in fellowship. We warmly invite all devotees and neighbours to the temple premises and affectionately request your gracious presence and wholehearted participation across every day and every programme from start to finish.',
    },
  ],
  signOff: {
    ml: 'സ്നേഹപൂർവ്വം, ഉത്സവാഘോഷ കമ്മിറ്റിക്ക് വേണ്ടി',
    en: 'Warmly, For the Festival Celebration Committee',
  },
};

// ---------------------------------------------------------------------------
// 10. FESTIVAL CELEBRATION COMMITTEE (ഉത്സവാഘോഷ കമ്മിറ്റി)
// ---------------------------------------------------------------------------
export const committeeData = {
  heading: {
    ml: 'ഉത്സവാഘോഷ കമ്മിറ്റി',
    en: 'Festival Celebration Committee',
  },
  subtitle: {
    ml: 'താലപ്പൊലി മഹോത്സവം 2027 ഭാരവാഹികൾ',
    en: 'Office Bearers — Thalappoli Mahotsavam 2027',
  },
  members: [
    {
      id: 'chairman',
      initials: 'TP',
      malayalamInitial: 'പ്ര',
      name: { ml: 'ടി. എൻ. കെ. പ്രഭാകരൻ', en: 'T. N. K. Prabhakaran' },
      role: { ml: 'ചെയർമാൻ', en: 'Chairman' },
      photo: null, // Replace with authentic portrait path when provided
    },
    {
      id: 'general-secretary',
      initials: 'CR',
      malayalamInitial: 'രാ',
      name: { ml: 'സി. കെ. രാജീവൻ', en: 'C. K. Rajeevan' },
      role: { ml: 'ജനറൽ സെക്രട്ടറി', en: 'General Secretary' },
      photo: null,
    },
    {
      id: 'treasurer',
      initials: 'ON',
      malayalamInitial: 'ന',
      name: { ml: 'ഒ. കെ. നന്ദകുമാർ', en: 'O. K. Nandakumar' },
      role: { ml: 'ട്രഷറർ', en: 'Treasurer' },
      photo: null,
    },
  ],
};

// ---------------------------------------------------------------------------
// 11. TEMPLE GALLERY
// ---------------------------------------------------------------------------
export const galleryData = {
  heading: {
    ml: 'ഗാലറി',
    en: 'Temple Gallery',
  },
  subtitle: {
    ml: 'ഓർക്കാട്ടേരി ശ്രീ ശിവ ഭഗവതി ക്ഷേത്രത്തിന്റെയും താലപ്പൊലി മഹോത്സവത്തിന്റെയും ദൃശ്യശേഖരം.',
    en: 'Visual chronicle of Orkkatteri Sree Shiva Bhagavathi Temple and Thalappoli Mahotsavam.',
  },
  categories: [
    { id: 'all', label: { ml: 'എല്ലാം', en: 'All' } },
    { id: 'temple', label: { ml: 'ക്ഷേത്രം', en: 'Temple' } },
    { id: 'thalappoli', label: { ml: 'താലപ്പൊലി', en: 'Thalappoli' } },
    { id: 'rituals', label: { ml: 'ചടങ്ങുകൾ', en: 'Rituals' } },
  ],
  items: [
    {
      id: 'poster-2027',
      src: '/images/thalappoli-poster-2027.jpg',
      category: 'thalappoli',
      isPlaceholder: false,
      aspect: 'portrait',
      title: {
        ml: 'താലപ്പൊലി മഹോത്സവം 2027 — ഔദ്യോഗിക പോസ്റ്റർ',
        en: 'Thalappoli Mahotsavam 2027 — Official Poster',
      },
      caption: {
        ml: '2027 ജനുവരി 26 മുതൽ 31 വരെ (മകരം 12 – 17) • ചന്ത: ജനുവരി 26 – ഫിബ്രവരി 05.',
        en: 'January 26 – 31, 2027 (Makaram 12 – 17) • Chantha: January 26 – February 5.',
      },
    },
    {
      id: 'temple-dusk',
      src: '/images/temple-hero.jpg',
      category: 'temple',
      isPlaceholder: false,
      aspect: 'landscape',
      title: {
        ml: 'സന്ധ്യാദീപങ്ങളിൽ ക്ഷേത്രസന്നിധി',
        en: 'Temple Courtyard at Twilight',
      },
      caption: {
        ml: 'പാരമ്പര്യ കേരളീയ ക്ഷേത്ര വാസ്തുശൈലിയും സന്ധ്യാദീപ പ്രഭയും.',
        en: 'Traditional Kerala temple architecture illuminated by brass lamps at dusk.',
      },
    },
    {
      id: 'festival-procession',
      src: '/images/festival-banner.jpg',
      category: 'thalappoli',
      isPlaceholder: false,
      aspect: 'landscape',
      title: {
        ml: 'താലപ്പൊലി വരവുകളുടെ സായാഹ്നം',
        en: 'Thalappoli Procession Evening',
      },
      caption: {
        ml: 'വിളക്കുകളും പൂമാലകളും അലങ്കരിച്ച ഭക്തിനിർഭരമായ താലപ്പൊലി വരവ്.',
        en: 'Devotional Thalappoli lamp procession adorning the temple courtyard.',
      },
    },
    {
      id: 'temple-padippura',
      src: '/images/temple-exterior.jpg',
      category: 'temple',
      isPlaceholder: false,
      aspect: 'standard',
      title: {
        ml: 'പ്രഭാത വെളിച്ചത്തിൽ ക്ഷേത്രകവാടം',
        en: 'Temple Gateway in Morning Light',
      },
      caption: {
        ml: 'ഓർക്കാട്ടേരിയുടെ ശാന്തമായ പ്രഭാത അന്തരീക്ഷത്തിൽ പടിപ്പുര കവാടം.',
        en: 'Traditional padippura entrance framed in serene morning light.',
      },
    },
    {
      id: 'vilakku-night',
      src: '/images/vilakku-evening.jpg',
      category: 'temple',
      isPlaceholder: false,
      aspect: 'standard',
      title: {
        ml: 'ദീപാലങ്കൃതമായ ചുറ്റുവിളക്ക്',
        en: 'Illuminated Chuttuvilakku',
      },
      caption: {
        ml: 'ദീപാരാധന നേരത്ത് പ്രകാശിക്കുന്ന വിളക്കുമാടം.',
        en: 'Rows of brass oil lamps glowing along the temple walls.',
      },
    },
    {
      id: 'thalappoli-lamps',
      src: '/images/thalappoli-1.jpg',
      category: 'thalappoli',
      isPlaceholder: false,
      aspect: 'standard',
      title: {
        ml: 'താലപ്പൊലി വരവ്',
        en: 'Sacred Thalappoli Arrival',
      },
      caption: {
        ml: 'ഭക്തിയും ആഘോഷവും സമന്വയിക്കുന്ന താലപ്പൊലി മുഹൂർത്തം.',
        en: 'Graceful moments of devotees carrying lit thalappoli lamps.',
      },
    },
    {
      id: 'chantha-scene',
      src: '/images/chantha-heritage.jpg',
      category: 'thalappoli',
      isPlaceholder: false,
      aspect: 'standard',
      title: {
        ml: 'ചരിത്രപ്രസിദ്ധമായ ഓർക്കാട്ടേരി ചന്ത',
        en: 'Historic Orkkatteri Chantha',
      },
      caption: {
        ml: 'ഉത്സവരാവുകളിൽ വർണ്ണവെളിച്ചത്തിൽ തിളങ്ങുന്ന ചരിത്രപ്രസിദ്ധമായ ഓർക്കാട്ടേരി ചന്ത.',
        en: 'The historic Orkkatteri Chantha illuminated in festive lights.',
      },
    },
    {
      id: 'ritual-komaram',
      src: '/images/komaram.jpg',
      category: 'rituals',
      isPlaceholder: false,
      aspect: 'portrait',
      title: {
        ml: 'കോമരം — ചോമപ്പൻ കൊത്ത്',
        en: 'Komaram — Chomappan Kothu',
      },
      caption: {
        ml: 'താലപ്പൊലി മഹോത്സവത്തിലെ പ്രധാന ചടങ്ങായ ചോമപ്പൻ കൊത്തിലെ കോമരം.',
        en: 'The Komaram during the sacred Chomappan Kothu ritual.',
      },
    },
    {
      id: 'ritual-chomappan',
      src: '/images/chomappan.jpg',
      category: 'rituals',
      isPlaceholder: false,
      aspect: 'portrait',
      title: {
        ml: 'ചോമപ്പൻ — ചോമപ്പൻ കൊത്ത്',
        en: 'Chomappan — Chomappan Kothu',
      },
      caption: {
        ml: 'ജനുവരി 30 (മകരം 16) പ്രധാന ഉത്സവ ദിനത്തിലെ ചോമപ്പൻ.',
        en: 'Chomappan on the main festival day of January 30 (Makaram 16).',
      },
    },
    {
      id: 'ritual-thotti',
      src: '/images/thotti.jpg',
      category: 'rituals',
      isPlaceholder: false,
      aspect: 'landscape',
      title: {
        ml: 'തോട്ടി — കോമരത്തിനുള്ള അകമ്പടി',
        en: 'Thotti — Accompaniment to the Komaram',
      },
      caption: {
        ml: 'ചോമപ്പൻ കൊത്തിനായി എഴുന്നള്ളുന്ന കോമരത്തിന് അകമ്പടിയായി തോട്ടി എടുക്കുന്ന ഭക്തർ.',
        en: 'Devotees bearing the traditional Thotti accompanying the Komaram for Chomappan Kothu.',
      },
    },
    {
      id: 'ritual-kachimundu-placeholder',
      src: null,
      category: 'rituals',
      isPlaceholder: true,
      aspect: 'standard',
      title: {
        ml: 'കാച്ചിമുണ്ട് സമർപ്പണവും കൊടിയേറ്റവും',
        en: 'Kachi Mundu Samarpanam & Kodiyettam',
      },
      caption: {
        ml: 'മതസൗഹാർദ്ദത്തിന്റെ പ്രതീകമായ ഉത്സവാരംഭ ചടങ്ങുകളുടെ ഔദ്യോഗിക ചിത്രങ്ങൾ ഉടൻ ചേർക്കുന്നതാണ്.',
        en: 'Official photographs of the opening day rituals will be uploaded soon.',
      },
    },
  ],
};

// ---------------------------------------------------------------------------
// 12. TEMPLE INFORMATION & LOCATION
// ---------------------------------------------------------------------------
export const locationData = {
  heading: {
    ml: 'ക്ഷേത്ര വിവരങ്ങളും വഴിയും',
    en: 'Temple Information & Location',
  },
  addressLabel: { ml: 'വിലാസം', en: 'Official Address' },
  // Do NOT invent coordinates. Add verified Google Maps embed URL here once confirmed.
  verifiedMapEmbedUrl: null,
  googleMapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=Orkkatteri+Sree+Shiva+Bhagavathi+Temple+Orkkatteri+Vadakara+Kerala+673501',
  mapPendingNote: {
    ml: 'കൃത്യമായ മാപ്പ് ലൊക്കേഷൻ കോർഡിനേറ്റുകൾ സ്ഥിരീകരിച്ച ശേഷം ഇന്ററാക്ടീവ് മാപ്പ് ഇവിടെ അപ്ഡേറ്റ് ചെയ്യുന്നതാണ്.',
    en: 'Interactive pinned map will be embedded here once exact verified coordinates are supplied.',
  },
  distancesHeading: {
    ml: 'പ്രധാന കേന്ദ്രങ്ങളിൽ നിന്നുള്ള ദൂരം',
    en: 'Distances from Key Landmarks',
  },
  distances: [
    {
      id: 'orkkatteri-town',
      icon: 'Compass',
      place: { ml: 'ഓർക്കാട്ടേരി ടൗൺ', en: 'Orkkatteri Town' },
      distance: { ml: 'ചില മീറ്ററുകൾ', en: 'A few metres' },
      note: {
        ml: 'ടൗണിന് തൊട്ടുമുൻപിൽ',
        en: 'Directly in front of the town',
      },
    },
    {
      id: 'vadakara-station',
      icon: 'TrainFront',
      place: { ml: 'വടകര റെയിൽവേ സ്റ്റേഷൻ', en: 'Vadakara Railway Station' },
      distance: { ml: 'ഏകദേശം 12 km', en: 'Approx. 12 km' },
      note: {
        ml: 'ഏകദേശം 25 മിനിറ്റ് യാത്ര',
        en: 'Approximately 25 minutes',
      },
    },
    {
      id: 'calicut-airport',
      icon: 'Plane',
      place: { ml: 'കോഴിക്കോട് അന്താരാഷ്ട്ര വിമാനത്താവളം', en: 'Calicut International Airport' },
      distance: { ml: 'ഏകദേശം 78 km', en: 'Approx. 78 km' },
      note: {
        ml: 'ഏകദേശം 2 മണിക്കൂർ യാത്ര',
        en: 'Approximately 2 hours',
      },
    },
  ],
};

// ---------------------------------------------------------------------------
// 13. POOJA TIMINGS (NO INVENTED TIMINGS)
// ---------------------------------------------------------------------------
export const poojaData = {
  heading: {
    ml: 'പൂജാ സമയങ്ങൾ',
    en: 'Pooja Timings',
  },
  published: false,
  morning: {
    label: { ml: 'രാവിലെ', en: 'Morning' },
    status: { ml: 'ഉടൻ ചേർക്കുന്നതാണ്.', en: 'Timings will be updated soon.' },
    slots: [], // Add { name: { ml, en }, time: { ml, en } } when confirmed
  },
  evening: {
    label: { ml: 'വൈകുന്നേരം', en: 'Evening' },
    status: { ml: 'ഉടൻ ചേർക്കുന്നതാണ്.', en: 'Timings will be updated soon.' },
    slots: [],
  },
};

// ---------------------------------------------------------------------------
// 14. VAZHIPADU / OFFERINGS (NO INVENTED OFFERINGS OR PRICES)
// ---------------------------------------------------------------------------
export const vazhipaduData = {
  heading: {
    ml: 'വഴിപാടുകൾ',
    en: 'Vazhipadu / Offerings',
  },
  published: false,
  ratePlaceholder: {
    ml: 'നിരക്കുകൾ ഉടൻ ചേർക്കുന്നതാണ്.',
    en: 'Rates will be updated soon.',
  },
  emptyCategoryNote: {
    ml: 'ഈ വിഭാഗത്തിലെ ഔദ്യോഗിക വഴിപാട് പട്ടികയും നിരക്കുകളും ക്ഷേത്ര കമ്മിറ്റി സ്ഥിരീകരിച്ച ശേഷം ഇവിടെ ചേർക്കുന്നതാണ്.',
    en: 'Official offerings and rates for this category will be published here once confirmed by the temple committee.',
  },
  categories: [
    {
      id: 'shiva',
      title: { ml: 'ശിവക്ഷേത്ര വഴിപാടുകൾ', en: 'Shiva Shrine Offerings' },
      items: [], // Admin-ready structure: { id, name: { ml, en }, rate: '₹...' }
    },
    {
      id: 'bhagavathi',
      title: { ml: 'ഭഗവതി ക്ഷേത്ര വഴിപാടുകൾ', en: 'Bhagavathi Shrine Offerings' },
      items: [],
    },
    {
      id: 'general',
      title: { ml: 'പൊതുവായ വഴിപാടുകൾ', en: 'General Temple Offerings' },
      items: [],
    },
  ],
};

// ---------------------------------------------------------------------------
// 15. DONATIONS (FUTURE-READY — NO INVENTED BANK / UPI DETAILS)
// ---------------------------------------------------------------------------
export const donationData = {
  heading: {
    ml: 'ക്ഷേത്ര വികസനത്തിനും പ്രവർത്തനങ്ങൾക്കും നിങ്ങളുടെ സഹകരണം.',
    en: 'Your Support for Temple Development & Sacred Activities.',
  },
  published: false,
  pendingStatus: {
    ml: 'ഔദ്യോഗിക വിവരങ്ങൾ ഉടൻ ചേർക്കുന്നതാണ്.',
    en: 'Official details will be updated soon.',
  },
  pendingWarning: {
    ml: 'ഔദ്യോഗിക ബാങ്ക്, UPI വിവരങ്ങൾ ക്ഷേത്ര കമ്മിറ്റി സ്ഥിരീകരിച്ച് പ്രസിദ്ധീകരിക്കുന്നത് വരെ ഓൺലൈൻ പണമിടപാടുകൾ ലഭ്യമല്ല.',
    en: 'Online transfers are not yet enabled. Verified banking and UPI details will be published here once approved by the Temple Committee.',
  },
  fields: [
    { id: 'accountName', label: { ml: 'അക്കൗണ്ട് പേര്', en: 'Account Name' }, value: null },
    { id: 'bankName', label: { ml: 'ബാങ്ക്', en: 'Bank Name' }, value: null },
    { id: 'branch', label: { ml: 'ശാഖ', en: 'Branch' }, value: null },
    { id: 'accountNumber', label: { ml: 'അക്കൗണ്ട് നമ്പർ', en: 'Account Number' }, value: null },
    { id: 'ifsc', label: { ml: 'IFSC കോഡ്', en: 'IFSC' }, value: null },
    { id: 'upiId', label: { ml: 'UPI ഐഡി', en: 'UPI ID' }, value: null },
  ],
  qrLabel: { ml: 'ഔദ്യോഗിക UPI QR കോഡ്', en: 'Official UPI QR Code' },
  verifiedQrImage: null,
};

// ---------------------------------------------------------------------------
// 16. CONTACT SECTION (NO INVENTED NUMBERS OR EMAIL)
// ---------------------------------------------------------------------------
export const contactData = {
  heading: {
    ml: 'ബന്ധപ്പെടുക',
    en: 'Contact',
  },
  published: false,
  pendingNotice: {
    ml: 'ബന്ധപ്പെടാനുള്ള വിവരങ്ങൾ ഉടൻ ചേർക്കുന്നതാണ്.',
    en: 'Contact information will be updated soon.',
  },
  channels: [
    {
      id: 'committee-phone',
      icon: 'Phone',
      label: { ml: 'ക്ഷേത്ര കമ്മിറ്റി ഫോൺ നമ്പർ', en: 'Temple Committee Phone' },
      value: null,
    },
    {
      id: 'office-phone',
      icon: 'Building2',
      label: { ml: 'ക്ഷേത്രം ഓഫീസ് ഫോൺ നമ്പർ', en: 'Temple Office Phone' },
      value: null,
    },
    {
      id: 'official-email',
      icon: 'Mail',
      label: { ml: 'ഔദ്യോഗിക ഇമെയിൽ വിലാസം', en: 'Official Email Address' },
      value: null,
    },
  ],
};
