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
    id: 'reconstruction',
    path: '/punarnirmanam',
    isRoute: true,
    label: { ml: 'പുനർനിർമ്മാണം', en: 'Reconstruction' },
  },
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
      ml: 'കോഴിക്കോട് ജില്ലയിലെ വടകരയിൽ സ്ഥിതി ചെയ്യുന്ന ഓർക്കാട്ടേരി ശ്രീ ശിവ ഭഗവതി ക്ഷേത്രം ഭക്തിയുടെയും പൈതൃകത്തിന്റെയും പുണ്യസന്നിധിയാണ്. വെറും 200 മീറ്റർ മാത്രം അകലത്തിൽ സ്ഥിതി ചെയ്യുന്ന ശിവക്ഷേത്രവും ഭഗവതി ക്ഷേത്രവും രണ്ട് ക്ഷേത്രങ്ങളാണെങ്കിലും, എല്ലാ ആചാരാനുഷ്ഠാനങ്ങളും പരസ്പരം അഭേദ്യമായി ബന്ധപ്പെട്ടിരിക്കുന്നതിനാൽ ഒറ്റ ക്ഷേത്രമായാണ് അറിയപ്പെടുന്നത്.',
      en: 'Located in Orkkatteri, Vadakara, Kozhikode (673501), Orkkatteri Sree Shiva Bhagavathi Temple is a revered sanctuary of devotion and heritage. Although the Shiva Temple and Bhagavathi Temple are two sanctuaries situated just 200 metres apart, every ritual is so deeply interwoven that both are always cherished and spoken of together as one unified temple.',
    },
    {
      ml: 'ജാതിമത ഭേദമന്യേ നാടൊന്നാകെ പങ്കുചേരുന്ന താലപ്പൊലി മഹോത്സവവും, കായക്കടി മുസ്ലിം തറവാട്ടിൽ നിന്നുള്ള പരമ്പരാഗത കാച്ചിമുണ്ട് സമർപ്പണവും, ചരിത്രപ്രസിദ്ധമായ ഓർക്കാട്ടേരി ചന്തയും, കോമരവും ചോമപ്പനും ചേർന്നാടുന്ന ചോമപ്പൻ കൊത്തും ഈ പുണ്യഭൂമിയുടെ അതുല്യമായ അടയാളങ്ങളാണ്.',
      en: 'Thalappoli Mahotsavam celebrated by the entire community beyond caste or creed, the traditional Kachi Mundu offering from Kayakkadi Muslim Tharavadu, the historic Orkkatteri Chanda, and the rare Chomappan Kothu ritual performed together by the Komaram and Chomappan define the enduring spirit of this sacred shrine.',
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
        ml: 'കായക്കടി മുസ്ലിം തറവാടുമായുള്ള കാലാതീതമായ സാഹോദര്യ ബന്ധം.',
        en: 'Timeless brotherhood shared with Kayakkadi Muslim Tharavadu.',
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

  // Separate Historic Orkkatteri Chanda Complete History Feature
  chantha: {
    title: {
      ml: 'ഓർക്കാട്ടേരി ചന്ത (ജനുവരി 26 – ഫെബ്രുവരി 5)',
      en: 'Orkkatteri Chanda (January 26 – February 5)',
    },
    subtitle: {
      ml: 'ഓർക്കാട്ടേരി ശ്രീ ശിവ ഭഗവതി ക്ഷേത്ര താലപ്പൊലി മഹോത്സവത്തോടനുബന്ധിച്ചുള്ള ചന്ത',
      en: 'The historic fair held alongside Orkkatteri Sree Shiva Bhagavathi Temple Thalappoli Mahotsavam',
    },
    datesMalayalam: '2027 ജനുവരി 26 – ഫെബ്രുവരി 5',
    datesEnglish: 'January 26 – February 5, 2027',
    image: '/images/chantha-heritage.jpg',
    historyPoints: [
      {
        id: 'cattle-fair-origin',
        badge: { ml: 'ചരിത്രപരമായ തുടക്കം', en: 'Historic Origin' },
        title: {
          ml: 'തുടക്കം (കന്നുകാലി ചന്ത)',
          en: 'Origins as a Cattle Fair',
        },
        text: {
          ml: 'ഇടത്തിൽ തറവാട് ക്ഷേത്രഭരണം നടത്തിയിരുന്ന കാലത്ത്, ക്ഷേത്രത്തിന്റെയും ഉത്സവത്തിന്റെയും ധനസമാഹരണത്തിനായി അന്നത്തെ മലബാർ കളക്ടർക്ക് അപേക്ഷ നൽകി നേടിയ അനുമതിയോടെ തുടങ്ങിയ ഒരു കന്നുകാലി ചന്തയായിരുന്നു ഇത്. കാളവണ്ടികളും കൃഷിക്ക് കാളകളും ഉപയോഗിച്ചിരുന്ന കാലത്തെ പ്രശസ്തമായ ഒരു ചന്തയായിരുന്നു ഓർക്കാട്ടേരി.',
          en: 'During the era when the Edathil Tharavadu administered the temple, this fair was established as a cattle market with official permission obtained by petitioning the then Malabar Collector to raise funds for the temple and its festival. In the age of bullock carts and plough-based farming, Orkkatteri was renowned across the region for its cattle fair.',
        },
      },
      {
        id: 'panchayat-revival',
        badge: { ml: 'പുനരുദ്ധാരണം', en: 'Revival & Governance' },
        title: {
          ml: 'ഏറാമല ഗ്രാമപഞ്ചായത്തിന്റെ പുനരുദ്ധാരണവും 28.5% വരുമാന വിഹിതവും',
          en: 'Eramala Grama Panchayat Revival & 28.5% Revenue Share',
        },
        text: {
          ml: 'കാലക്രമേണ ചന്തയിലെ വരുമാനം ക്ഷേത്രത്തിന് ലഭിക്കാതായ സാഹചര്യത്തിൽ, അന്നത്തെ ഏറാമല ഗ്രാമപഞ്ചായത്ത് പ്രസിഡന്റ് വി.കെ.കെ. നമ്പ്യാർ, വിവിധ രാഷ്ട്രീയ പാർട്ടികൾ, ക്ഷേത്രസമിതി അംഗങ്ങൾ, നാട്ടുകാർ എന്നിവർ ചേർന്ന് നടത്തിയ യോഗത്തിന്റെ തീരുമാനപ്രകാരമാണ് ചന്ത പുനരുജ്ജീവിപ്പിച്ചത്. നിലവിൽ ഏറാമല ഗ്രാമപഞ്ചായത്തിന്റെ നേതൃത്വത്തിലാണ് ചന്ത നടക്കുന്നത്; ഇതിന്റെ വരുമാനത്തിന്റെ 28.5% വർഷം തോറും ക്ഷേത്ര കമ്മിറ്റിക്ക് ലഭിക്കുന്നു.',
          en: 'When revenue from the fair gradually stopped reaching the temple, it was revived through a joint meeting led by then Eramala Grama Panchayat President V. K. K. Nambiar along with political parties, temple committee members, and local residents. Today, the fair is organized under the leadership of Eramala Grama Panchayat, and 28.5% of its annual revenue is remitted to the temple committee.',
        },
      },
      {
        id: 'modern-fair-evolution',
        badge: { ml: 'ആധുനിക പരിണാമം', en: 'Modern Evolution' },
        title: {
          ml: 'കന്നുകാലി ചന്തയിൽ നിന്ന് പ്രദർശന-വിനോദ മേളയിലേക്ക്',
          en: 'From Cattle Fair to Exhibition & Amusement Fair',
        },
        text: {
          ml: 'യന്ത്രവൽക്കരണത്തോടെ കന്നുകാലികളുടെ ആവശ്യം കുറഞ്ഞതോടെ കന്നുകാലി വ്യാപാരം പതുക്കെ ഇല്ലാതായി. കഴിഞ്ഞ വർഷങ്ങളിൽ കുറഞ്ഞ തോതിലേ കന്നുകാലി കച്ചവടം ഉണ്ടായിരുന്നുള്ളൂവെങ്കിലും, ഇന്ന് വിവിധ വ്യാപാര സ്റ്റാളുകളും വിനോദോപാധികളും നിറഞ്ഞ വടക്കൻ കേരളത്തിലെ പ്രശസ്തമായ പ്രദർശന-വിനോദ മേളയായി ഓർക്കാട്ടേരി ചന്ത വളർന്നിരിക്കുന്നു.',
          en: 'With agricultural mechanization reducing the need for livestock, cattle trading gradually declined. Though only minimal livestock trade remained in recent years, Orkkatteri Chanda has evolved into a vibrant exhibition, trade, and amusement fair drawing thousands of visitors during the festival season.',
        },
      },
    ],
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
// 6. TEMPLE HISTORY & COMPLETE LEGENDS (ക്ഷേത്ര ഐതിഹ്യം)
// ---------------------------------------------------------------------------
export const legendData = {
  heading: {
    ml: 'ക്ഷേത്ര ഐതിഹ്യം',
    en: 'Temple History & Complete Legends',
  },
  subtitle: {
    ml: 'ശിവലിംഗത്തിന്റെ ഉത്ഭവം മുതൽ ഭഗവതിയുടെ ആഗമനവും കായക്കടി തറവാട്ടിലെ കാച്ചിമുണ്ട് സമർപ്പണവും വരെ നീളുന്ന ഓർക്കാട്ടേരിയുടെ പവിത്ര ചരിത്രം.',
    en: 'The complete sacred chronicle of Orkkatteri—from the self-manifested Shiva Lingam and the Kadathanad King’s dream to Goddess Bhagavathi’s arrival and the Kayakkadi Tharavadu tradition.',
  },
  accounts: [
    {
      id: 'shiva-lingam-discovery',
      number: '01',
      title: {
        ml: 'ശിവലിംഗത്തിന്റെ ഉത്ഭവം',
        en: 'Discovery of the Shiva Lingam',
      },
      text: {
        ml: 'ആയിരക്കണക്കിന് വർഷങ്ങൾക്ക് മുമ്പ് ഇന്നത്തെ ശിവക്ഷേത്രം സ്ഥിതി ചെയ്യുന്ന സ്ഥലം പൂവക്കാടുകളാൽ നിബിഡമായിരുന്നു. ഇടത്തിൽ തറവാട്ടിലെ ഒരു നായർ സ്ത്രീ അവിടെ പൂവ കിളയ്ക്കാൻ എത്തിയപ്പോൾ അവരുടെ തുമ്പ ഒരു ശിലയിൽ തട്ടുകയും, ശിലയിൽ നിന്ന് രക്തം ഒഴുകുകയും ചെയ്തു. രക്തപ്രവാഹം നിലയ്ക്കാതെ വന്നതോടെ സ്ത്രീ ബോധരഹിതയായി. ഇതുകണ്ട ഒരു വഴിപോക്കൻ സമീപത്തെ കുളത്തിൽ നിന്ന് കയ്യിൽ ജലം എടുത്ത് ശിലയിൽ ഒഴിച്ചതോടെയാണ് രക്തപ്രവാഹം നിന്നത്.',
        en: 'Centuries ago, the site of the present-day Shiva temple was covered in dense foliage. A Nair woman from the Edathil Tharavadu arrived there to dig, and her spade struck a stone, causing blood to flow continuously. When she fainted, a passerby fetched water in his hands from a nearby pond and poured it over the stone, immediately stopping the flow.',
      },
    },
    {
      id: 'ashtamangalya-kings-dream',
      number: '02',
      title: {
        ml: 'അഷ്ടമംഗല്യ പ്രശ്നവും കടത്തനാട് രാജാവിന്റെ സ്വപ്നവും',
        en: 'Ashtamangalya Prasnam & The King’s Dream',
      },
      text: {
        ml: 'തുടർന്ന് നടന്ന അഷ്ടമംഗല്യ പ്രശ്നത്തിൽ ആ ശില സ്വയംഭൂവായ ശിവലിംഗമാണെന്നും അവിടെ ക്ഷേത്രം പണിയണമെന്നും തെളിഞ്ഞു. അരുളപ്പാട് ലഭിച്ച ഇടത്തിൽ തറവാട്ടിലെ അമ്മ, തന്റെ കുട്ടിയെ കടത്തനാട് രാജാവിന്റെ അടുത്തേക്ക് അയച്ചു. തലേദിവസം ഇതേ സ്വപ്നം കണ്ടിരുന്ന രാജാവ്, ഈ പ്രദേശത്തിന്റെ വാഴുന്നസ്ഥാനവും ക്ഷേത്രനിർമ്മാണത്തിനും പരിപാലനത്തിനുമായി വേണ്ട സ്ഥലവും ധനവും ഇടത്തിൽ തറവാടിനെ ഏൽപ്പിച്ചു. അങ്ങനെയാണ് ഇവിടെ ശിവക്ഷേത്രം ഉയർന്നത്.',
        en: 'An Ashtamangalya Prasnam held afterward revealed the stone to be a self-manifested Shiva Lingam requiring a temple. Receiving a divine oracle, the elder mother of Edathil Tharavadu sent her child to the Kadathanad King. Having seen the exact same dream the previous night, the King granted the Edathil Tharavadu the land, funds, and regional authority (vazhunnasthanam) to build and maintain the temple.',
      },
    },
    {
      id: 'bhagavathi-arrival',
      number: '03',
      title: {
        ml: 'ഭഗവതിയുടെ ആഗമനവും പുതുക്കുളങ്ങരയും',
        en: 'Arrival of Goddess Bhagavathi',
      },
      text: {
        ml: 'ശിവക്ഷേത്ര നിർമ്മാണത്തിന് ശേഷം, ഓർക്കാട്ടേരിയിലെ ശിവചൈതന്യവും സാമീപ്യവും അറിഞ്ഞ് കൊടുങ്ങല്ലൂരിൽ നിന്നും ഭഗവതി ഇവിടേക്ക് എഴുന്നള്ളി. ഇന്ന് പ്രധാന എഴുന്നള്ളത്ത് നടക്കുന്ന പുതുക്കുളങ്ങരയിലാണ് ദേവി എത്തിയത്.',
        en: 'After the Shiva temple was established, Goddess Bhagavathi traveled from Kodungallur, drawn by the divine presence of Shiva in Orkkatteri. She arrived at Puthukulangara—the sacred place where the main festival procession takes place today.',
      },
    },
    {
      id: 'kayakkadi-kachimundu',
      number: '04',
      title: {
        ml: 'കായക്കടി തറവാടും കാച്ചിമുണ്ട് സമർപ്പണവും',
        en: 'Kayakkadi Tharavadu & Kachimundu Offering',
      },
      text: {
        ml: 'പുതുക്കുളങ്ങരയിലെ കുളത്തിൽ കുളിക്കാനിറങ്ങിയ ദേവി ഉടുതുണിക്ക് മറുതുണിയില്ലാതെ നിൽക്കുമ്പോൾ, സമീപത്തെ കായക്കടി മുസ്ലീം തറവാട്ടിലെ ഒരു സ്ത്രീ താൻ ഉപയോഗിക്കുന്ന കാച്ചിമുണ്ട് ദേവിക്ക് നൽകി. പ്രീതയായ ദേവി വിശ്വരൂപം കാണിച്ച് അനുഗ്രഹിക്കുകയും, ആ ഉപകാരസ്മരണയ്ക്കായി തന്റെ ഉത്സവവേളകളിൽ പ്രതീകാത്മകമായി കാച്ചിമുണ്ട് സമർപ്പിക്കണമെന്ന് അരുളപ്പാട് നൽകുകയും ചെയ്തു. ഇതിന്റെ ഭാഗമായി ഇന്നും മകരം 12-ന് കൊടിയേറ്റ ദിവസം രാവിലെ കായക്കടി തറവാട്ടിൽ നിന്ന് കാച്ചിമുണ്ട് ദേവിക്ക് സമർപ്പിക്കുന്നു.',
        en: 'When the Goddess stepped into the Puthukulangara pond to bathe with no spare cloth to wear, a Muslim woman from the nearby Kayakkadi Tharavadu offered her own kachimundu. Pleased, the Goddess revealed her divine form (vishwaroopam) and instructed that a symbolic kachimundu offering be presented during her festival in remembrance of this kindness. Honoring this legend, the kachimundu is still brought from the Kayakkadi Tharavadu on the morning of Makaram 12 (the day of Kodiyettam).',
      },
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
// 8. COMMUNAL HARMONY & PARTICIPATING COMMUNITIES (മതസൗഹാർദ്ദവും സമൂഹപങ്കാളിത്തവും)
// ---------------------------------------------------------------------------
export const harmonyData = {
  heading: {
    ml: 'മതസൗഹാർദ്ദവും സമൂഹപങ്കാളിത്തവും',
    en: 'Communal Harmony & Participating Communities',
  },
  subtitle: {
    ml: 'ജാതിമതഭേദമന്യേ, ഹിന്ദുമതത്തിലെ ഉച്ചനീചത്വങ്ങൾ നിറഞ്ഞുനിന്ന കാലഘട്ടത്തിൽ പോലും എല്ലാ വിഭാഗങ്ങൾക്കും സഹോദര മതത്തിനും പ്രാതിനിധ്യം നൽകിക്കൊണ്ട് തുടങ്ങിയ ഈ ഉത്സവം ഒരു നാടിന്റെ മുഴുവൻ വികാരമാണ്.',
    en: 'Started during an era of rigid social hierarchies, the Thalappoli Mahotsavam has always given equal representation to all communities and sister faiths—making it the shared emotion of the entire region.',
  },
  quote: {
    ml: '“ജാതിമത ഭേദമന്യേ എല്ലാവരെയും ഒരുമയുടെ കണ്ണികളിൽ കോർത്തിണക്കുന്ന പാരമ്പര്യം.”',
    en: '“A timeless tradition weaving everyone together in bonds of unity beyond caste or creed.”',
  },
  values: [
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
  routeNote: {
    ml: 'യാത്ര പുറപ്പെടുന്നതിന് മുമ്പ് പ്രാദേശിക വഴികൾ പരിശോധിക്കുക.',
    en: 'Check local routes before traveling.',
  },
  distances: [
    {
      id: 'orkkatteri-bus-stop',
      icon: 'Compass',
      place: { ml: 'ഓർക്കാട്ടേരി ബസ് സ്റ്റോപ്പ്', en: 'Orkkatteri Bus Stop' },
      distance: { ml: 'ഏകദേശം 230 m', en: '~230 m' },
      note: {
        ml: 'ഓർക്കാട്ടേരി ബസ് സ്റ്റോപ്പിൽ നിന്നും ഏകദേശം 230 മീറ്റർ',
        en: 'Around 230 metres from Orkkatteri Bus Stop',
      },
    },
    {
      id: 'vatakara-station',
      icon: 'TrainFront',
      place: { ml: 'വടകര റെയിൽവേ സ്റ്റേഷൻ', en: 'Vatakara Railway Station' },
      distance: { ml: 'ഏകദേശം 8.8 km', en: '~8.8 km' },
      note: {
        ml: 'വടകര റെയിൽവേ സ്റ്റേഷനിൽ നിന്നും',
        en: 'From Vatakara Railway Station',
      },
    },
    {
      id: 'kannur-airport',
      icon: 'Plane',
      place: { ml: 'കണ്ണൂർ അന്താരാഷ്ട്ര വിമാനത്താവളം', en: 'Kannur International Airport' },
      distance: { ml: 'ഏകദേശം 42.7 km', en: '~42.7 km' },
      note: {
        ml: 'സമീപത്തെ അന്താരാഷ്ട്ര വിമാനത്താവളം',
        en: 'Nearest international airport',
      },
    },
    {
      id: 'calicut-airport',
      icon: 'Plane',
      place: { ml: 'കോഴിക്കോട് അന്താരാഷ്ട്ര വിമാനത്താവളം', en: 'Calicut International Airport' },
      distance: { ml: 'ഏകദേശം 78.4 km', en: '~78.4 km' },
      note: {
        ml: 'കോഴിക്കോട് വിമാനത്താവളത്തിൽ നിന്നും',
        en: 'From Calicut International Airport',
      },
    },
  ],
};

// ---------------------------------------------------------------------------
// 13. POOJA & DARSHAN TIMINGS
// ---------------------------------------------------------------------------
export const poojaData = {
  heading: {
    ml: 'ദർശന & പൂജാ സമയങ്ങൾ',
    en: 'Daily Temple Timings',
  },
  subtitle: {
    ml: 'ദിവസേനയുള്ള ക്ഷേത്ര ദർശന സമയക്രമം',
    en: 'Daily temple opening & darshan hours',
  },
  published: true,
  morning: {
    label: { ml: 'രാവിലെ', en: 'Morning' },
    hours: '5:30 AM – 11:00 AM',
    status: {
      ml: 'രാവിലെ 5:30 മുതൽ 11:00 വരെ',
      en: '5:30 AM – 11:00 AM',
    },
    slots: [], // Optional individual pooja slots can be added here later
  },
  evening: {
    label: { ml: 'വൈകുന്നേരം', en: 'Evening' },
    hours: '5:00 PM – 8:00 PM',
    status: {
      ml: 'വൈകുന്നേരം 5:00 മുതൽ 8:00 വരെ',
      en: '5:00 PM – 8:00 PM',
    },
    slots: [],
  },
};

// ---------------------------------------------------------------------------
// 14. VAZHIPADU / OFFERINGS (OFFICIAL TEMPLE RATE BOARD — SHIVA & BHAGAVATHI)
// ---------------------------------------------------------------------------
export const vazhipaduData = {
  heading: {
    ml: 'വഴിപാടുകൾ',
    en: 'Vazhipadu / Offerings',
  },
  twinShrineNote: {
    ml: 'ശിവക്ഷേത്രവും ഭഗവതി ക്ഷേത്രവും തമ്മിൽ വെറും 200 മീറ്റർ മാത്രം അകലമാണുള്ളത്. രണ്ട് ക്ഷേത്രങ്ങളാണെങ്കിലും എല്ലാ ആചാരാനുഷ്ഠാനങ്ങളും പരസ്പരം അഭേദ്യമായി ബന്ധപ്പെട്ടിരിക്കുന്നതിനാൽ ഒറ്റ ക്ഷേത്രമായാണ് അറിയപ്പെടുന്നത്.',
    en: 'The Shiva Temple and Bhagavathi Temple are two sanctuaries situated just 200 metres apart—yet every ritual is so closely connected that both are always revered together as one single temple.',
  },
  published: true,
  ratePlaceholder: {
    ml: 'ഔദ്യോഗിക വഴിപാട് നിരക്കുകൾ',
    en: 'Official Vazhipadu Rates',
  },
  pendingCategoryRate: {
    ml: 'നിരക്കുകൾ ഉടൻ ചേർക്കുന്നതാണ്.',
    en: 'Rates will be updated soon.',
  },
  emptyCategoryNote: {
    ml: 'ഈ വിഭാഗത്തിലെ അധിക വഴിപാട് വിവരങ്ങൾ ഉടൻ ചേർക്കുന്നതാണ്. ശിവക്ഷേത്രത്തിലെയും ഭഗവതി ക്ഷേത്രത്തിലെയും പ്രധാന വഴിപാടുകൾ അതത് വിഭാഗങ്ങളിൽ നൽകിയിട്ടുണ്ട്.',
    en: 'Additional general offerings will be updated here soon. All main offerings for the Shiva and Bhagavathi shrines are listed under their respective tabs.',
  },
  categories: [
    {
      id: 'shiva',
      title: { ml: 'ശിവക്ഷേത്ര വഴിപാടുകൾ', en: 'Shiva Temple Offerings' },
      items: [
        { id: 'sh-deeparadhana', name: { ml: 'ദീപാരാധന', en: 'Deeparadhana' }, rate: '₹200' },
        { id: 'sh-mahaganapathi-homam', name: { ml: 'മഹാഗണപതി ഹോമം', en: 'Maha Ganapathi Homam' }, rate: '₹200' },
        { id: 'sh-mrithyunjaya-homam', name: { ml: 'മൃത്യുഞ്ജയ ഹോമം', en: 'Mrithyunjaya Homam' }, rate: '₹250' },
        { id: 'sh-ganapathi-homam', name: { ml: 'ഗണപതി ഹോമം', en: 'Ganapathi Homam' }, rate: '₹150' },
        { id: 'sh-dhara', name: { ml: 'ധാര', en: 'Dhara' }, rate: '₹10' },
        { id: 'sh-karuka-homam', name: { ml: 'കറുകഹോമം', en: 'Karuka Homam' }, rate: '₹80' },
        { id: 'sh-koovala-mala', name: { ml: 'കൂവള മാല', en: 'Koovala Mala' }, rate: '₹30' },
        { id: 'sh-nei-vilakku', name: { ml: 'നെയ്യ്‌വിളക്ക്', en: 'Nei Vilakku (Ghee Lamp)' }, rate: '₹30' },
        { id: 'sh-vadyam-koottayma', name: { ml: 'വാദ്യംകൂട്ടായ്മ', en: 'Vadyam Koottayma' }, rate: '₹1,000' },
        { id: 'sh-nei-payasam', name: { ml: 'നെയ്യ് പായസം', en: 'Nei Payasam' }, rate: '₹150' },
        { id: 'sh-iratti-payasam', name: { ml: 'ഇരട്ടിപായസം', en: 'Iratti Payasam' }, rate: '₹200' },
        { id: 'sh-payasam', name: { ml: 'പായസം', en: 'Payasam' }, rate: '₹150' },
        { id: 'sh-vella-nivedyam', name: { ml: 'വെള്ളനിവേദ്യം', en: 'Vella Nivedyam' }, rate: '₹100' },
        { id: 'sh-pushpanjali', name: { ml: 'പുഷ്പാഞ്ജലി', en: 'Pushpanjali' }, rate: '₹10' },
        { id: 'sh-aikyamathya-pushpanjali', name: { ml: 'ഐക്യമത്യസൂക്ത പുഷ്പാഞ്ജലി', en: 'Aikyamathya Sooktha Pushpanjali' }, rate: '₹20' },
        { id: 'sh-bhagya-pushpanjali', name: { ml: 'ഭാഗ്യസൂക്ത പുഷ്പാഞ്ജലി', en: 'Bhagya Sooktha Pushpanjali' }, rate: '₹30' },
        { id: 'sh-vidya-pushpanjali', name: { ml: 'വിദ്യാസൂക്ത പുഷ്പാഞ്ജലി', en: 'Vidya Sooktha Pushpanjali' }, rate: '₹30' },
        { id: 'sh-mrithyunjaya-pushpanjali', name: { ml: 'മൃത്യുഞ്ജയ പുഷ്പാഞ്ജലി', en: 'Mrithyunjaya Pushpanjali' }, rate: '₹20' },
        { id: 'sh-swayamvara-pushpanjali', name: { ml: 'സ്വയംവര പുഷ്പാഞ്ജലി', en: 'Swayamvara Pushpanjali' }, rate: '₹20' },
        { id: 'sh-aghora-pushpanjali', name: { ml: 'അഘോരസൂക്ത പുഷ്പാഞ്ജലി', en: 'Aghora Sooktha Pushpanjali' }, rate: '₹20' },
        { id: 'sh-purusha-pushpanjali', name: { ml: 'പുരുഷസൂക്ത പുഷ്പാഞ്ജലി', en: 'Purusha Sooktha Pushpanjali' }, rate: '₹20' },
        {
          id: 'sh-thenga-muttu',
          name: { ml: 'തേങ്ങ മുട്ട്', en: 'Thenga Muttu' },
          note: { ml: 'തേങ്ങ കൊണ്ടുവരണം', en: 'Bring coconut' },
          rate: '₹5',
        },
        {
          id: 'sh-rudrabhishekam',
          name: { ml: 'രുദ്രാഭിഷേകം', en: 'Rudrabhishekam' },
          note: { ml: 'സാധനങ്ങൾ കൊണ്ടുവരണം', en: 'Bring items' },
          rate: '₹50',
        },
        {
          id: 'sh-chuttuvilakku',
          name: { ml: 'ചുറ്റുവിളക്ക്', en: 'Chuttuvilakku' },
          note: { ml: 'സാധനങ്ങൾ കൊണ്ടുവരണം', en: 'Bring items' },
          rate: '₹1,560',
        },
        {
          id: 'sh-thulabharam',
          name: { ml: 'തുലാഭാരം', en: 'Thulabharam' },
          note: { ml: 'സാധനങ്ങൾ കൊണ്ടുവരണം', en: 'Bring items' },
          rate: '₹100',
        },
        { id: 'sh-bhagavathi-seva', name: { ml: 'ഭഗവതിസേവ', en: 'Bhagavathi Seva' }, rate: '₹200' },
        { id: 'sh-shiva-pooja', name: { ml: 'ശിവപൂജ', en: 'Shiva Pooja' }, rate: '₹150' },
        { id: 'sh-choroonu', name: { ml: 'ചോറൂണ്', en: 'Choroonu' }, rate: '₹200' },
        { id: 'sh-ezhuthiniruthu', name: { ml: 'എഴുത്തിനിരുത്ത്', en: 'Ezhuthiniruthu' }, rate: '₹100' },
        { id: 'sh-mudradharanam', name: { ml: 'മുദ്രധാരണം', en: 'Mudradharanam' }, rate: '₹10' },
        { id: 'sh-vahana-pooja', name: { ml: 'വാഹന പൂജ', en: 'Vahana Pooja' }, rate: '₹100' },
        { id: 'sh-sathru-samhara-pooja', name: { ml: 'ശത്രു സംഹാര പൂജ', en: 'Sathru Samhara Pooja' }, rate: '₹300' },
        { id: 'sh-oru-divasathe-pooja', name: { ml: 'ഒരു ദിവസത്തെ പൂജ', en: 'One Day Full Pooja' }, rate: '₹300' },
        { id: 'sh-trimadhuram', name: { ml: 'തൃമധുരം', en: 'Trimadhuram' }, rate: '₹30' },
        { id: 'sh-malar-nivedyam', name: { ml: 'മലർ നിവേദ്യം', en: 'Malar Nivedyam' }, rate: '₹20' },
        { id: 'sh-pinvilakku', name: { ml: 'പിൻവിളക്ക്', en: 'Pinvilakku' }, rate: '₹30' },
        { id: 'sh-uma-maheshwara-pooja', name: { ml: 'ഉമാ മഹേശ്വര പൂജ', en: 'Uma Maheshwara Pooja' }, rate: '₹300' },
        { id: 'sh-palpayasam', name: { ml: 'പാൽപായസം', en: 'Palpayasam' }, rate: '₹200' },
      ],
    },
    {
      id: 'bhagavathi',
      title: { ml: 'ഭഗവതി ക്ഷേത്ര വഴിപാടുകൾ', en: 'Bhagavathi Temple Offerings' },
      items: [
        { id: 'bh-raktha-pushpanjali', name: { ml: 'രക്ത പുഷ്പാഞ്ജലി', en: 'Raktha Pushpanjali' }, rate: '₹30' },
        { id: 'bh-nei-vilakku', name: { ml: 'നെയ്യ് വിളക്ക്', en: 'Nei Vilakku (Ghee Lamp)' }, rate: '₹30' },
        { id: 'bh-karpooram', name: { ml: 'കർപ്പൂരം', en: 'Karpooram (Camphor)' }, rate: '₹20' },
        { id: 'bh-manjalpodi-charthal', name: { ml: 'മഞ്ഞൾപ്പൊടി ചാർത്തൽ', en: 'Manjalpodi Charthal (Turmeric Offering)' }, rate: '₹30' },
        {
          id: 'bh-thenga-muttu',
          name: { ml: 'തേങ്ങമുട്ട്', en: 'Thenga Muttu' },
          note: { ml: 'തേങ്ങ കൊണ്ടു വരണം', en: 'Bring coconut' },
          rate: '₹10',
        },
        {
          id: 'bh-ilaneer-abhishekam',
          name: { ml: 'ഇളനീർ അഭിഷേകം', en: 'Ilaneer Abhishekam (Tender Coconut)' },
          note: { ml: 'ഇളനീർ കൊണ്ടു വരണം', en: 'Bring tender coconut' },
          rate: '₹30',
        },
        { id: 'bh-payasam', name: { ml: 'പായസം', en: 'Payasam' }, rate: '₹150' },
        { id: 'bh-vella-nivedyam', name: { ml: 'വെള്ള നിവേദ്യം', en: 'Vella Nivedyam' }, rate: '₹80' },
        {
          id: 'bh-thulabharam',
          name: { ml: 'തുലാഭാരം', en: 'Thulabharam' },
          note: { ml: 'സാധനങ്ങൾ കൊണ്ടു വരണം', en: 'Bring items' },
          rate: '₹100',
        },
        { id: 'bh-guruthi-tharpanam', name: { ml: 'ഗുരുതി തർപ്പണം', en: 'Guruthi Tharpanam' }, rate: '₹250' },
        { id: 'bh-pattu-edukkal', name: { ml: 'പട്ട് എടുക്കൽ', en: 'Pattu Edukkal' }, rate: '₹50' },
        {
          id: 'bh-pattu-charthal',
          name: { ml: 'പട്ട് ചാർത്തൽ', en: 'Pattu Charthal (Silk Offering)' },
          note: { ml: 'പട്ട് കൊണ്ടു വരണം', en: 'Bring silk cloth' },
          rate: '₹20',
        },
        { id: 'bh-kozhi-samarpanam', name: { ml: 'കോഴി സമർപ്പണം', en: 'Kozhi Samarpanam' }, rate: '₹250' },
        {
          id: 'bh-kodi',
          name: { ml: 'കൊടി', en: 'Kodi' },
          note: { ml: 'കൊണ്ടു വരണം', en: 'Devotees to bring' },
          rate: '₹20',
        },
      ],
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

// ---------------------------------------------------------------------------
// 17. SHIVA TEMPLE RECONSTRUCTION, FUNDRAISING PRIZE SCHEME & LUCKY DRAW
// ---------------------------------------------------------------------------
export const reconstructionData = {
  routePath: '/punarnirmanam',
  badge: {
    ml: 'ശിവക്ഷേത്ര പുന:ർനിർമ്മാണം • സാമ്പത്തിക സമാഹരണം',
    en: 'Shiva Temple Reconstruction • Fundraising Initiative',
  },
  title: {
    ml: 'ഓർക്കാട്ടേരി ശിവക്ഷേത്ര പുന:ർനിർമ്മാണം',
    en: 'Orkkatteri Shiva Temple Reconstruction',
  },
  subtitle: {
    ml: 'സാമ്പത്തിക സമാഹരണം — ഭാഗ്യ സമ്മാന പദ്ധതി',
    en: 'Fundraising Drive — Grand Lucky Prize Scheme',
  },
  introText: {
    ml: 'പുരാതനമായ ഓർക്കാട്ടേരി ശ്രീ ശിവക്ഷേത്രത്തിന്റെ പുന:ർനിർമ്മാണത്തിനായി ഭക്തജനങ്ങളുടെയും നാട്ടുകാരുടെയും സഹകരണത്തോടെ സംഘടിപ്പിക്കുന്ന സാമ്പത്തിക സമാഹരണവും ഭാഗ്യ സമ്മാന പദ്ധതിയും. ക്ഷേത്ര പുനർനിർമ്മാണ പുണ്യകർമ്മത്തിൽ നിങ്ങളും പങ്കാളികളാകൂ.',
    en: 'Join hands in the sacred reconstruction of the historic Orkkatteri Sree Shiva Temple. Participate in our community fundraising Lucky Prize Scheme or contribute directly toward rebuilding the sanctum.',
  },
  heroCta: {
    ml: 'ശിവക്ഷേത്ര പുനർനിർമ്മാണം',
    en: 'Shiva Temple Reconstruction',
  },

  // 3-Month Lucky Prize Scheme (ഭാഗ്യ സമ്മാന പദ്ധതി)
  scheme: {
    heading: {
      ml: 'ഭാഗ്യ സമ്മാന പദ്ധതി',
      en: 'Grand 3-Month Lucky Prize Scheme',
    },
    summaryPills: [
      { ml: 'കാലാവധി: 3 മാസം', en: 'Duration: 3 Months' },
      { ml: 'മാസത്തവണ: ₹2,000', en: 'Monthly Contribution: ₹2,000' },
      { ml: 'ആകെ നിക്ഷേപം: ₹6,000', en: 'Total Contribution: ₹6,000' },
      { ml: 'ഉറപ്പുള്ള സമ്മാനം: ₹6,800 മൂല്യം', en: 'Guaranteed Gift Value: ₹6,800' },
    ],
    monthlyPrizes: [
      {
        id: 'month-1-car',
        monthBadge: { ml: 'ഒന്നാം മാസം', en: 'Month 1 Grand Prize' },
        title: { ml: 'മാരുതി ആൾട്ടോ കെ 10 കാർ', en: 'Maruti Alto K10 Car' },
        description: {
          ml: 'ഒന്നാമത്തെ മാസം നറുക്ക് വരുന്ന വ്യക്തിക്ക് ഒരു മാരുതി ആൾട്ടോ കെ 10 കാറ് സമ്മാനമായി ലഭിക്കും.',
          en: 'The lucky winner drawn in the first month wins a brand-new Maruti Alto K10 car.',
        },
        image: '/images/prize-alto-k10.avif',
      },
      {
        id: 'month-2-gold',
        monthBadge: { ml: 'രണ്ടാം മാസം', en: 'Month 2 Grand Prize' },
        title: { ml: '5 പവൻ സ്വർണം', en: '5 Sovereigns of Gold' },
        description: {
          ml: 'രണ്ടാമത്തെ മാസം നറുക്ക് വരുന്ന വ്യക്തിക്ക് 5 പവൻ സ്വർണം സമ്മാനമായി ലഭിക്കും.',
          en: 'The lucky winner drawn in the second month wins 5 sovereigns (pavan) of gold.',
        },
        image: '/images/prize-gold-coins.jpg',
      },
      {
        id: 'month-3-cash',
        monthBadge: { ml: 'മൂന്നാം മാസം', en: 'Month 3 Grand Prize' },
        title: { ml: 'പത്ത് ലക്ഷം രൂപ (₹10,00,000)', en: '₹10 Lakh Cash Prize' },
        description: {
          ml: 'മൂന്നാമത്തെ മാസം നറുക്ക് വരുന്ന വ്യക്തിക്ക് പത്ത് ലക്ഷം രൂപ സമ്മാനമായി ലഭിക്കും.',
          en: 'The lucky winner drawn in the third month receives a grand cash prize of ₹10,00,000.',
        },
        image: '/images/prize-cash-10lakh.jpg',
      },
    ],
    guaranteedGift: {
      badge: { ml: 'നറുക്ക് വരാത്ത എല്ലാവർക്കും ഉറപ്പ്', en: 'Guaranteed for Every Non-Winner' },
      title: {
        ml: '₹6,800 വിലയുള്ള ഗൃഹോപകരണങ്ങൾ (5 വർഷ വാറന്റി)',
        en: 'Home Appliances Worth ₹6,800 (5-Year Warranty)',
      },
      description: {
        ml: '6,000 രൂപ അടച്ച നറുക്ക് വരാത്ത എല്ലാ വ്യക്തികൾക്കും 6,800 രൂപ വില വരുന്ന 5 വർഷ വാറന്റിയുള്ള ഗൃഹോപകരണങ്ങൾ ഉറപ്പായും ലഭിക്കും. നറുക്ക് വന്ന വ്യക്തികൾ പിന്നീട് പദ്ധതിയിലേക്ക് പണം അടയ്ക്കേണ്ടതില്ല.',
        en: 'Every participant who pays ₹6,000 without winning a monthly draw is guaranteed home appliances worth ₹6,800 backed by a 5-year warranty. Monthly draw winners do not need to pay any subsequent installments.',
      },
      image: '/images/prize-home-appliances.svg',
    },
    rulesHeading: {
      ml: 'പദ്ധതിയുടെ നിബന്ധനകളും വിശദാംശങ്ങളും',
      en: 'Scheme Rules & Complete Terms',
    },
    rules: [
      {
        ml: 'മൂന്ന് മാസം നീണ്ടുനില്ക്കുന്ന ഒരു പദ്ധതിയാണിത്.',
        en: 'This is a three-month fundraising scheme.',
      },
      {
        ml: 'ഓരോ മാസവും 2,000 രൂപയാണ് നിക്ഷേപിക്കേണ്ടത്.',
        en: 'Each participant contributes ₹2,000 per month.',
      },
      {
        ml: 'ഒന്നാമത്തെ മാസം നറുക്ക് വരുന്ന വ്യക്തിക്ക് ഒരു മാരുതി ആൾട്ടോ കെ 10 കാറ് സമ്മാനമായി ലഭിക്കും.',
        en: 'The first month’s lucky draw winner receives a Maruti Alto K10 car.',
      },
      {
        ml: 'രണ്ടാമത്തെ മാസം നറുക്ക് വരുന്ന വ്യക്തിക്ക് 5 പവൻ സ്വർണം സമ്മാനമായി ലഭിക്കും.',
        en: 'The second month’s lucky draw winner receives 5 sovereigns of gold.',
      },
      {
        ml: 'മൂന്നാമത്തെ മാസം നറുക്ക് വരുന്ന വ്യക്തിക്ക് പത്ത് ലക്ഷം രൂപ സമ്മാനമായി ലഭിക്കും.',
        en: 'The third month’s lucky draw winner receives ₹10,00,000 (Ten Lakh Rupees) in cash.',
      },
      {
        ml: 'നറുക്ക് വന്ന വ്യക്തികൾ പിന്നീട് ഈ പദ്ധതിയിലേക്ക് പണം അടയ്ക്കേണ്ടതില്ല.',
        en: 'Winners selected in a draw do not need to make any further payments into the scheme.',
      },
      {
        ml: '6,000 രൂപ അടച്ച നറുക്ക് വരാത്ത വ്യക്തികൾക്ക് 6,800 രൂപ വില വരുന്ന 5 വർഷ വാറൻ്റിയുള്ള ഗൃഹോപകരണങ്ങൾ ലഭിക്കും.',
        en: 'Participants who complete ₹6,000 in contributions without winning a draw will receive home appliances worth ₹6,800 with a 5-year warranty.',
      },
      {
        ml: 'നറുക്ക് എടുക്കുന്ന സമയത്തിന് മുമ്പ് പണം അടച്ചവരെ മാത്രമേ നറുക്കെടുപ്പിൽ പരിഗണിക്കുകയുള്ളൂ.',
        en: 'Only participants who have paid prior to the draw time will be considered for the lucky draw.',
      },
      {
        ml: 'പണം അടക്കാത്തവർക്ക് നറുക്ക് വന്നാൽ ആ നറുക്ക് ഒഴിവാക്കി വീണ്ടും നറുക്കെടുപ്പ് നടത്തുന്നതാണ്.',
        en: 'If an unpaid entry is drawn, that draw will be cancelled and a fresh draw will be conducted.',
      },
      {
        ml: 'പദ്ധതി നടത്തിപ്പുമായി ബന്ധപ്പെട്ട് എന്തെങ്കിലും തർക്കം വരുന്ന പക്ഷം കമ്മിറ്റി തീരുമാനം അന്തിമമായിരിക്കും.',
        en: 'In case of any dispute regarding the conduct of the scheme, the decision of the Temple Committee shall be final.',
      },
    ],
  },

  // Promotional Notice Coupon Lucky Draw (iPhone + 50 Electric Kettles)
  luckyDraw: {
    badge: {
      ml: 'പ്രത്യേക നോട്ടീസ് കൂപ്പൺ നറുക്കെടുപ്പ്',
      en: 'Special Notice Coupon Lucky Draw',
    },
    headline: {
      ml: 'നിങ്ങളുടെ ഐഫോൺ ഇവിടെ ഇതാ...',
      en: 'Your iPhone Awaits Right Here...',
    },
    subheadline: {
      ml: 'ശിവക്ഷേത്ര പുന:ർനിർമ്മാണ ഭാഗ്യ സമ്മാന പദ്ധതിയുടെ പ്രചാരണാർത്ഥം ഏവർക്കും പങ്കെടുക്കാവുന്ന പ്രത്യേക കൂപ്പൺ നറുക്കെടുപ്പ്!',
      en: 'A special community coupon lucky draw introducing everyone to the Shiva Temple Reconstruction Prize Scheme!',
    },
    image: '/images/prize-iphone-kettle.svg',
    prizes: [
      {
        id: 'draw-iphone',
        count: { ml: '1 ഭാഗ്യശാലിക്ക്', en: '1 Lucky Winner' },
        title: { ml: 'നറുക്ക് വരുന്ന ഒരാൾക്ക് ഐ ഫോൺ', en: 'iPhone for 1 Lucky Winner' },
      },
      {
        id: 'draw-kettle',
        count: { ml: '50 ഭാഗ്യശാലികൾക്ക്', en: '50 Lucky Winners' },
        title: {
          ml: 'നറുക്ക് വരുന്ന അൻപത് പേർക്ക് ഇലക്ട്രിക് കെറ്റിൽ',
          en: 'Electric Kettle for 50 Lucky Winners',
        },
      },
    ],
    stepsHeading: {
      ml: 'നിങ്ങൾ ചെയ്യേണ്ടത് ഇത്രമാത്രം...',
      en: 'All You Need to Do...',
    },
    steps: [
      {
        ml: 'ഈ നോട്ടീസ് പൂർണ്ണമായും വായിക്കുക.',
        en: 'Read the official scheme notice completely.',
      },
      {
        ml: 'താഴെ കാണുന്ന കൂപ്പൺ പൂരിപ്പിക്കുക.',
        en: 'Fill in your details on the coupon attached at the bottom of the notice.',
      },
      {
        ml: 'പൂരിപ്പിച്ച ഭാഗം മുറിച്ച് ക്ഷേത്ര പരിസരത്ത് സ്ഥാപിച്ച ബോക്സുകളിലോ ഞങ്ങളുടെ പ്രവർത്തകരുടെ കൈകളിലോ എത്തിക്കുക.',
        en: 'Detach the filled coupon and drop it into the collection boxes placed at the temple premises or hand it over to our volunteers.',
      },
      {
        ml: 'നോട്ടീസിന്റെ മുകൾ ഭാഗം നിങ്ങൾ സൂക്ഷിച്ച് വയ്ക്കുക.',
        en: 'Keep the top portion of the notice safely with you.',
      },
    ],
    drawSchedule: {
      dateLabel: { ml: 'ഫെബ്രുവരി 1 • വൈകിട്ട് 5:00 മണി', en: 'February 1 • 5:00 PM' },
      venueLabel: { ml: 'കച്ചേരി മൈതാനി, ഓർക്കാട്ടേരി', en: 'Kacheri Maidanam, Orkkatteri' },
      fullAnnouncement: {
        ml: 'കൂപ്പൺ പൂരിപ്പിച്ച മുഴുവൻ പേരെയും ഉൾപ്പെടുത്തി ഫെബ്രുവരി 1 ന് വൈകിട്ട് 5 മണിക്ക് കച്ചേരി മൈതാനിയിൽ വച്ച് നറുക്ക് എടുക്കുന്നതാണ്.',
        en: 'Including everyone who submits a filled coupon, the lucky draw will be held on February 1 at 5:00 PM at Kacheri Maidanam.',
      },
    },
  },
};
