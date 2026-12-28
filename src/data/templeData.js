/**
 * ============================================================================
 *  ഓർക്കാട്ടേരി ശിവ ഭഗവതി ക്ഷേത്രം — കേന്ദ്രീകൃത ഡാറ്റാ ഫയൽ
 *  ORKKATTERI SHIVA BHAGAVATHI TEMPLE — SINGLE EDITABLE DATA FILE
 * ============================================================================
 *
 *  HOW TO UPDATE THIS WEBSITE LATER (എങ്ങനെ എളുപ്പത്തിൽ മാറ്റങ്ങൾ വരുത്താം):
 *  --------------------------------------------------------------------------
 *  1. Pooja Timings:
 *     Edit `poojaSchedule` below. Replace placeholder times with real timings
 *     (e.g., "5:30 AM"), and set `timingsPublished: true`.
 *
 *  2. Vazhipadu Rates:
 *     Edit `vazhipaduCategories` below. Update each item's `rate` (e.g., "₹100").
 *     Set `ratesPublished: true` when ready.
 *
 *  3. Thalappoli Mahotsavam 2027 Date & Schedule:
 *     Update `festivalData.targetDate` (ISO format with +05:30 IST offset) so
 *     the live countdown updates automatically. Fill in `scheduleDays` (Day 1–4).
 *
 *  4. Committee Phone Numbers & Email:
 *     Edit `contactData.committeeMembers` and `contactData.email`.
 *
 *  5. Donations / Bank / UPI:
 *     Edit `donationData` below, and replace `/public/images/upi-qr.png`
 *     with the official temple UPI QR code image.
 *
 *  6. Photos:
 *     Replace files inside `/public/images/` keeping the same filenames, OR
 *     add new images there and list them in `galleryItems` below.
 *
 *  NOTE: Every text entry uses `{ ml: "മലയാളം", en: "English" }` so the
 *  header language toggle (`മലയാളം | English`) updates the whole site cleanly.
 * ============================================================================
 */

// ---------------------------------------------------------------------------
// 1. SITE IDENTITY & NAVIGATION
// ---------------------------------------------------------------------------
export const siteInfo = {
  templeName: {
    ml: 'ഓർക്കാട്ടേരി ശ്രീ ശിവ ഭഗവതി ക്ഷേത്രം',
    en: 'Orkkatteri Sree Shiva Bhagavathi Temple',
  },
  shortName: {
    ml: 'ഓർക്കാട്ടേരി ക്ഷേത്രം',
    en: 'Orkkatteri Temple',
  },
  locationBadge: {
    ml: 'ഓർക്കാട്ടേരി, വടകര',
    en: 'Orkkatteri, Vadakara',
  },
  fullAddress: {
    ml: 'ഓർക്കാട്ടേരി, വടകര, കേരളം — 673501',
    en: 'Orkkatteri, Vadakara, Kerala — 673501',
  },
  heroTagline: {
    ml: 'ഭക്തിയുടെയും പാരമ്പര്യത്തിന്റെയും മതമൈത്രിയുടെയും പുണ്യസന്നിധി',
    en: 'A sacred sanctuary of devotion, heritage, and enduring communal harmony',
  },
  heroImage: '/images/temple-hero.jpg',
  logo: '/images/temple-logo.png',
  copyright: {
    ml: 'ഓർക്കാട്ടേരി ശ്രീ ശിവ ഭഗവതി ക്ഷേത്രം. എല്ലാ അവകാശങ്ങളും നിക്ഷിപ്തം.',
    en: 'Orkkatteri Sree Shiva Bhagavathi Temple. All rights reserved.',
  },
};

export const navLinks = [
  { path: '/', label: { ml: 'ഹോം', en: 'Home' } },
  {
    path: '/thalappoli-2027',
    label: { ml: 'താലപ്പൊലി മഹോത്സവം', en: 'Thalappoli Mahotsavam' },
  },
  { path: '/legend', label: { ml: 'ഐതിഹ്യം', en: 'Legend' } },
  {
    path: '/pooja-vazhipadu',
    label: { ml: 'പൂജ & വഴിപാട്', en: 'Pooja & Offerings' },
  },
  { path: '/gallery', label: { ml: 'ഗ്യാലറി', en: 'Gallery' } },
  { path: '/contact', label: { ml: 'ബന്ധപ്പെടുക', en: 'Contact' } },
];

// ---------------------------------------------------------------------------
// 2. HOME PAGE CONTENT
// ---------------------------------------------------------------------------
export const homeData = {
  quickButtons: [
    {
      path: '/thalappoli-2027',
      label: {
        ml: 'താലപ്പൊലി മഹോത്സവം 2027',
        en: 'Thalappoli Mahotsavam 2027',
      },
      variant: 'primary',
    },
    {
      path: '/legend',
      label: { ml: 'ഐതിഹ്യം', en: 'Legend & Heritage' },
      variant: 'secondary',
    },
    {
      path: '/contact',
      label: { ml: 'വഴി / ലൊക്കേഷൻ', en: 'Directions / Map' },
      variant: 'secondary',
    },
  ],
  highlightsHeading: {
    ml: 'ക്ഷേത്ര വിവരങ്ങൾ',
    en: 'Explore the Temple',
  },
  highlightsSubtitle: {
    ml: 'ക്ഷേത്ര ചരിത്രവും ഉത്സവ വിവരങ്ങളും വഴിപാടുകളും അറിയുന്നതിന് താഴെ കാണുന്ന വിഭാഗങ്ങൾ സന്ദർശിക്കുക.',
    en: 'Visit each dedicated section for temple heritage, festival details, pooja timings, gallery, and directions.',
  },
  directoryCards: [
    {
      path: '/thalappoli-2027',
      icon: 'Flame',
      title: {
        ml: 'താലപ്പൊലി മഹോത്സവം 2027',
        en: 'Thalappoli Mahotsavam 2027',
      },
      description: {
        ml: 'ഓർക്കാട്ടേരി ചന്ത, താലപ്പൊലി ഘോഷയാത്ര, ചോമപ്പൻ കൊത്ത്, പാഞ്ചാരിമേളം എന്നിവയുടെ വിശദാംശങ്ങൾ.',
        en: 'Highlights of Orkkatteri Chantha, Thalappoli procession, Chomappan Kothu, and Pancharimelam.',
      },
      cta: { ml: 'വിവരങ്ങൾ കാണുക', en: 'View Festival' },
    },
    {
      path: '/legend',
      icon: 'BookOpen',
      title: { ml: 'ഐതിഹ്യവും ചരിത്രവും', en: 'Legend & Heritage' },
      description: {
        ml: 'ശിവക്ഷേത്ര ഉത്ഭവവും കായക്കൊടി മുസ്ലിം തറവാടുമായുള്ള പവിത്രമായ മതമൈത്രി പാരമ്പര്യവും.',
        en: 'The origin of the Shiva shrine and the revered harmony tradition with Kayakkodi Muslim Tharavadu.',
      },
      cta: { ml: 'ഐതിഹ്യം വായിക്കുക', en: 'Read Legend' },
    },
    {
      path: '/pooja-vazhipadu',
      icon: 'Clock',
      title: { ml: 'പൂജകളും വഴിപാടുകളും', en: 'Pooja & Vazhipadu' },
      description: {
        ml: 'നിത്യപൂജാ സമയങ്ങളും വഴിപാട് നിരക്കുകളും ക്ഷേത്ര സംഭാവന വിവരങ്ങളും.',
        en: 'Daily pooja timings, categorized vazhipadu list, and temple donation details.',
      },
      cta: { ml: 'സമയവിവരം കാണുക', en: 'View Timings' },
    },
    {
      path: '/gallery',
      icon: 'Images',
      title: { ml: 'ഫോട്ടോ ഗ്യാലറി', en: 'Photo Gallery' },
      description: {
        ml: 'ക്ഷേത്ര സന്നിധി, താലപ്പൊലി, പരമ്പരാഗത ചടങ്ങുകൾ എന്നിവയുടെ ചിത്രങ്ങൾ.',
        en: 'Moments from the temple premises, Thalappoli celebrations, and traditional rituals.',
      },
      cta: { ml: 'ചിത്രങ്ങൾ കാണുക', en: 'Browse Gallery' },
    },
    {
      path: '/contact',
      icon: 'MapPin',
      title: { ml: 'ബന്ധപ്പെടുക & വഴി', en: 'Contact & Location' },
      description: {
        ml: 'ലൊക്കേഷൻ മാപ്പ്, ദൂര വിവരങ്ങൾ, ക്ഷേത്ര കമ്മിറ്റി ഭാരവാഹികളുടെ ഫോൺ നമ്പറുകൾ.',
        en: 'Location map, travel distances, and temple committee contact directory.',
      },
      cta: { ml: 'വഴി കാണുക', en: 'Get Directions' },
    },
  ],
  darshanPreview: {
    heading: { ml: 'ദർശന സമയം', en: 'Darshan Timings' },
    morningLabel: { ml: 'രാവിലെ', en: 'Morning' },
    eveningLabel: { ml: 'വൈകുന്നേരം', en: 'Evening' },
    morningTime: { ml: 'ഉടൻ ചേർക്കുന്നതാണ്', en: 'To be updated soon' },
    eveningTime: { ml: 'ഉടൻ ചേർക്കുന്നതാണ്', en: 'To be updated soon' },
    note: {
      ml: 'കൃത്യമായ നിത്യപൂജാ സമയങ്ങൾ ക്ഷേത്ര കമ്മിറ്റിയുടെ അറിയിപ്പ് പ്രകാരം ഉടൻ പുതുക്കുന്നതാണ്.',
      en: 'Exact daily pooja timings will be published shortly as confirmed by the temple committee.',
    },
  },
  harmonyBanner: {
    heading: {
      ml: 'മതമൈത്രിയുടെ ഉജ്ജ്വല പ്രതീകം',
      en: 'A Living Heritage of Communal Harmony',
    },
    text: {
      ml: 'കൊടുങ്ങല്ലൂരിൽ നിന്നെത്തിയ ഭഗവതി പുതുക്കുളങ്ങരയിൽ വെച്ച് കായക്കൊടി മുസ്ലിം തറവാട്ടിലെ പാത്തുമ്മയ്ക്ക് ദർശനം നൽകിയ പവിത്ര ഐതിഹ്യം ഇന്നും ഈ നാടിന്റെ മതസൗഹാർദ്ദ ചൈതന്യമായി നിലനിൽക്കുന്നു.',
      en: 'The revered legend of Bhagavathi granting darshan to Pathumma of Kayakkodi Muslim Tharavadu at Puthukkulangara continues to shine as the guiding spirit of harmony in Orkkatteri.',
    },
    cta: { ml: 'പൂർണ്ണ ഐതിഹ്യം വായിക്കുക', en: 'Read Full Legend' },
  },
};

// ---------------------------------------------------------------------------
// 3. THALAPPOLI MAHOTSAVAM 2027 (താലപ്പൊലി മഹോത്സവം 2027)
// ---------------------------------------------------------------------------
export const festivalData = {
  title: {
    ml: 'താലപ്പൊലി മഹോത്സവം 2027',
    en: 'Thalappoli Mahotsavam 2027',
  },
  subtitle: {
    ml: 'വടക്കൻ മലബാറിന്റെ ചരിത്രവും ഭക്തിയും മതമൈത്രിയും സംഗമിക്കുന്ന താലപ്പൊലി മഹോത്സവം',
    en: 'The Thalappoli Mahotsavam uniting devotion, heritage, and communal harmony in North Malabar',
  },
  bannerImage: '/images/festival-banner.jpg',

  // ★ CONFIRMED FESTIVAL DATE (ISO 8601 format with IST +05:30 offset)
  // Official poster: 2027 ജനുവരി 26 മുതൽ 31 വരെ (മകരം 12 മുതൽ 17 വരെ)
  targetDate: '2027-01-26T06:00:00+05:30',
  dateConfirmed: true,
  posterImage: '/images/thalappoli-poster-2027.jpg',
  displayDateLabel: {
    ml: '2027 ജനുവരി 26 മുതൽ 31 വരെ (മകരം 12 മുതൽ 17 വരെ)',
    en: 'January 26 – 31, 2027 (Makaram 12 – 17)',
  },
  chanthaDateLabel: {
    ml: 'ഓർക്കാട്ടേരി ചന്ത: 2027 ജനുവരി 26 മുതൽ ഫിബ്രവരി 05 വരെ',
    en: 'Orkkatteri Chantha: January 26 – February 5, 2027',
  },
  programmeHighlights: [
    { ml: 'കാച്ചിമുണ്ട് സമർപ്പണം', en: 'Kachi Mundu Samarpanam' },
    { ml: 'കൊടിക്കൂറ എഴുന്നള്ളത്ത്', en: 'Kodikkoora Ezhunnallathu' },
    { ml: 'കൊടിയേറ്റം', en: 'Kodiyettam' },
    { ml: 'താലപ്പൊലി വരവുകൾ', en: 'Thalappoli Processions' },
    { ml: 'സാംസ്കാരിക സദസ്സ്', en: 'Cultural Assembly' },
    { ml: 'പ്രഭാഷണം', en: 'Spiritual Discourse' },
    { ml: 'കലാപരിപാടികൾ', en: 'Cultural Programmes' },
    { ml: 'പ്രസാദ ഊട്ട്', en: 'Prasada Oottu' },
    { ml: 'ആദരവ്', en: 'Felicitation' },
    { ml: 'സമാപന സദസ്സ്', en: 'Concluding Assembly' },
  ],
  countdownNote: {
    ml: 'ഔദ്യോഗിക തീയതികൾ അനുസരിച്ച് താലപ്പൊലി മഹോത്സവം 2027 ജനുവരി 26 മുതൽ 31 വരെയും, ചന്ത ഫിബ്രവരി 05 വരെയും നടക്കും.',
    en: 'Per the official festival notice, Thalappoli Mahotsavam runs Jan 26–31, 2027, and Orkkatteri Chantha runs through Feb 5, 2027.',
  },

  // Official Festival Invitation Message (ഔദ്യോഗിക ക്ഷണക്കത്ത്)
  invitation: {
    badge: {
      ml: 'ഔദ്യോഗിക ക്ഷണക്കത്ത്',
      en: 'Official Festival Invitation',
    },
    title: {
      ml: 'ഉത്സവാഘോഷ കമ്മിറ്റിയുടെ സ്നേഹപൂർവ്വമായ ക്ഷണം',
      en: 'Warm Invitation from the Festival Celebration Committee',
    },
    paragraphs: [
      {
        ml: 'ഓർക്കാട്ടേരി ശ്രീ ശിവ ഭഗവതി ക്ഷേത്രത്തിലെ ഈ വർഷത്തെ താലപ്പൊലി മഹോത്സവം 2027 ജനുവരി 26 മുതൽ 31 വരെ (മകരം 12 മുതൽ 17 വരെ) പൂർവാചാരപ്രകാരമുള്ള കർമ്മങ്ങളോടെ ഭക്തിനിർഭരമായും ആഘോഷപൂർവമായും നടത്തപ്പെടുകയാണ്. നാടിന്റെ ഐതിഹ്യവും പാരമ്പര്യവും ആചാരാനുഷ്ഠാനങ്ങളും മതസൗഹാർദ്ദവും ഒത്തുചേരുന്ന ഈ മഹോത്സവം ഓർക്കാട്ടേരിയുടെ സാംസ്കാരികവും ആത്മീയവുമായ പൈതൃകത്തിന്റെ ഭാഗമാണ്.',
        en: 'This year’s Thalappoli Mahotsavam at Orkkatteri Sree Shiva Bhagavathi Temple will be celebrated with deep devotion and traditional splendour from January 26 to 31, 2027 (Makaram 12 to 17), following time-honoured rituals. Uniting legend, heritage, sacred customs, and communal harmony, this grand festival stands at the heart of Orkkatteri’s cultural and spiritual legacy.',
      },
      {
        ml: 'ജനുവരി 26-ാം തീയതി മകരം 12-ന് രാവിലെ മുസ്ലിം തറവാട്ടിൽ നിന്നുള്ള പരമ്പരാഗതമായ കാച്ചിമുണ്ട് സമർപ്പണത്തോടെയും വൈകുന്നേരം 3 30ന് എടത്തിൽ തറവാട്ടിൽ നിന്നും കൊടിക്കൂറ എഴുന്നള്ളത്തോടുകൂടിയും കൊടിയേറ്റത്തോടെയും താലപ്പൊലി മഹോത്സവത്തിന് തുടക്കം കുറിക്കുകയാണ്. കാലങ്ങളായി നമ്മുടെ നാട് കാത്തുസൂക്ഷിക്കുന്ന മതസൗഹാർദ്ദത്തിന്റെയും സാഹോദര്യത്തിന്റെയും പരസ്പര സ്നേഹത്തിന്റെയും ഉത്തമ ഉദാഹരണമാണ് ഈ കാച്ചിമുണ്ട് സമർപ്പണ ചടങ്ങ്. ജാതിമത ഭേദമന്യേ എല്ലാ വിഭാഗം ജനങ്ങളെയും ഒരുമയുടെ കണ്ണികളിൽ കോർത്തിണക്കുന്ന ഈ ഉത്സവം ഒരു ക്ഷേത്രത്തിന്റെ മാത്രം ആഘോഷമല്ല, മറിച്ച് നാടിന്റെ മുഴുവൻ ജനങ്ങളുടെയും സ്വന്തം ആഘോഷമാണ്.',
        en: 'On January 26 (Makaram 12), the festival begins with the traditional offering of Kachi Mundu from the Muslim Tharavadu in the morning, followed at 3:30 PM by the ceremonial Kodikkoora Ezhunnallathu from Edathil Tharavadu and Kodiyettam (flag hoisting). The Kachi Mundu offering endures as a shining emblem of communal harmony, brotherhood, and mutual love. Bringing together people of all communities beyond caste or creed, this celebration belongs to the entire village of Orkkatteri.',
      },
      {
        ml: 'മഹോത്സവത്തിലെ പ്രധാന ചടങ്ങുകളിലൊന്നായ താലപ്പൊലി വരവുകൾ ഭക്തിനിർഭരമായ അന്തരീക്ഷത്തിൽ ക്ഷേത്രസന്നിധിയിലേക്ക് എത്തിച്ചേരുന്നത് ഉത്സവത്തിന് പ്രത്യേക ചാരുതയും പകിട്ടും പകരുന്നതാണ്. താലപ്പൊലി വരവുകളും വാദ്യമേളങ്ങളും ക്ഷേത്രാചാരങ്ങളും ഭക്തജനങ്ങളുടെ പങ്കാളിത്തവും ചേർന്ന് മഹോത്സവത്തെ കൂടുതൽ വർണാഭമാക്കുന്നു. മഹോത്സവത്തോടനുബന്ധിച്ച് വിവിധ കലാപരിപാടികൾ, സാംസ്കാരിക സദസ്സ്, പ്രഭാഷണങ്ങൾ, പ്രസാദ ഊട്ട് തുടങ്ങി വൈവിധ്യമാർന്ന പരിപാടികളും സംഘടിപ്പിക്കുന്നതാണ്.',
        en: 'One of the festival’s defining highlights, the devotional Thalappoli processions arriving at the temple premises accompanied by resonant percussion and sacred rites, lends extraordinary grace and vibrancy to the celebration. Alongside the rituals, diverse cultural programmes, a cultural assembly, spiritual discourses, and Prasada Oottu will also be organised.',
      },
      {
        ml: 'ഭക്തിയുടെയും ആഘോഷത്തിന്റെയും സാംസ്കാരിക പൈതൃകത്തിന്റെയും സംഗമമായി മാറുന്ന ഈ മഹോത്സവം നാടിന്റെ ഉത്സവമായി മാറ്റാൻ ഓരോ നാട്ടുകാരന്റെയും പങ്കാളിത്തവും സഹകരണവും അനിവാര്യമാണ്. നമ്മുടെ നാടിന്റെ മതസൗഹാർദ്ദവും ഐക്യവും കൂടുതൽ ശക്തിപ്പെടുത്തിക്കൊണ്ട് ഈ വർഷത്തെ താലപ്പൊലി മഹോത്സവം എല്ലാവരുടെയും കൂട്ടായ്മയുടെയും സഹകരണത്തിന്റെയും ആഘോഷമായി മാറ്റാം. എല്ലാ ഭക്തജനങ്ങളെയും നാട്ടുകാരെയും ക്ഷേത്രസന്നിധിയിലേക്ക് ഹൃദയപൂർവം ക്ഷണിക്കുന്നതോടൊപ്പം ഉത്സവത്തിന്റെ തുടക്കം മുതൽ സമാപനം വരെ എല്ലാ ദിവസങ്ങളിലും എല്ലാ പരിപാടികളിലും സജീവമായി പങ്കെടുത്ത് ഈ മഹോത്സവം വിജയിപ്പിക്കണമെന്നും ഏവരുടെയും നിറഞ്ഞ സാന്നിധ്യവും ആത്മാർത്ഥമായ സഹകരണവും ഉണ്ടാകണമെന്നും സ്നേഹപൂർവം അഭ്യർത്ഥിക്കുന്നു.',
        en: 'The active participation and goodwill of every member of our community is essential to making this confluence of devotion, celebration, and heritage a true festival of the land. Strengthening our cherished harmony and unity, we cordially invite all devotees and neighbours to join every day and every programme from beginning to end, blessing Thalappoli Mahotsavam 2027 with your gracious presence and heartfelt cooperation.',
      },
    ],
    signOff: {
      ml: 'ഉത്സവാഘോഷ കമ്മിറ്റിക്ക് വേണ്ടി',
      en: 'For the Festival Celebration Committee',
    },
    committeeHeading: {
      ml: 'ഉത്സവാഘോഷ കമ്മിറ്റി ഭാരവാഹികൾ',
      en: 'Festival Celebration Committee',
    },
    committee: [
      {
        id: 'fest-chairman',
        name: { ml: 'ടി. എൻ. കെ. പ്രഭാകരൻ', en: 'T. N. K. Prabhakaran' },
        role: { ml: 'ചെയർമാൻ', en: 'Chairman' },
      },
      {
        id: 'fest-secretary',
        name: { ml: 'സി. കെ. രാജീവൻ', en: 'C. K. Rajeevan' },
        role: { ml: 'ജനറൽ സെക്രട്ടറി', en: 'General Secretary' },
      },
      {
        id: 'fest-treasurer',
        name: { ml: 'ഒ. കെ. നന്ദകുമാർ', en: 'O. K. Nandakumar' },
        role: { ml: 'ട്രഷറർ', en: 'Treasurer' },
      },
    ],
  },

  // Signature Attractions
  attractionsHeading: {
    ml: 'പ്രധാന ആകർഷണങ്ങളും ചടങ്ങുകളും',
    en: 'Signature Attractions & Rituals',
  },
  attractions: [
    {
      id: 'orkkatteri-chantha',
      title: {
        ml: 'ഓർക്കാട്ടേരി ചന്ത',
        en: 'Orkkatteri Chantha',
      },
      tag: {
        ml: 'ചരിത്രപ്രസിദ്ധമായ കന്നുകാലിച്ചന്ത',
        en: 'Historic Cattle Fair & Market',
      },
      image: '/images/chantha-heritage.jpg',
      description: {
        ml: '2027 ജനുവരി 26 മുതൽ ഫിബ്രവരി 05 വരെ നടക്കുന്ന ചരിത്രപ്രസിദ്ധമായ ഓർക്കാട്ടേരി ചന്ത വടക്കൻ കേരളത്തിലെ ഏറ്റവും ശ്രദ്ധേയമായ കാർഷിക-വ്യാപാര സംഗമങ്ങളിൽ ഒന്നാണ്. നാനാദേശത്തു നിന്നുമെത്തുന്ന കച്ചവടക്കാരും കർഷകരും ഭക്തരും ഒരുമിക്കുന്ന ഈ ചന്ത നൂറ്റാണ്ടുകളായി മതസൗഹാർദ്ദത്തിന്റെയും നാട്ടുപാരമ്പര്യത്തിന്റെയും അടയാളമായി നിലകൊള്ളുന്നു.',
        en: 'Held from January 26 to February 5, 2027, the historic Orkkatteri Chantha is one of North Kerala’s most celebrated traditional cattle fairs and markets. Drawing farmers, traders, and devotees from across regions, it stands as a centuries-old emblem of rural commerce and communal brotherhood.',
      },
    },
    {
      id: 'thalappoli-ghoshayathra',
      title: {
        ml: 'താലപ്പൊലി ഘോഷയാത്ര',
        en: 'Thalappoli Procession',
      },
      tag: {
        ml: 'മംഗല്യത്തിന്റെയും ഭക്തിയുടെയും പ്രതീകം',
        en: 'Sacred Lamp Procession',
      },
      image: '/images/thalappoli-1.jpg',
      description: {
        ml: 'വിളക്കുകളും പൂക്കളും അലങ്കരിച്ച താലങ്ങളുമായി ഭക്തജനങ്ങൾ അണിനിരക്കുന്ന ഭക്തിനിർഭരമായ താലപ്പൊലി ഘോഷയാത്രയാണ് മഹോത്സവത്തിന്റെ ഹൃദയം. വാദ്യമേളങ്ങളുടെ അകമ്പടിയോടെയുള്ള ഈ വരവേൽപ്പ് ക്ഷേത്ര പരിസരത്തെ മുഴുവൻ പ്രകാശപൂരിതമാക്കുന്നു.',
        en: 'Devotees bearing brass thalams adorned with flickering oil lamps, jasmine, and traditional offerings form the glowing heart of the Mahotsavam. Accompanied by resonant temple percussion, the procession fills the temple grounds with sacred radiance.',
      },
    },
    {
      id: 'chomappan-kothu',
      title: {
        ml: 'ചോമപ്പൻ കൊത്ത്',
        en: 'Chomappan Kothu',
      },
      tag: {
        ml: 'രണ്ട് കോമരങ്ങൾ ചേർന്നാടുന്ന അപൂർവ്വ ചടങ്ങ്',
        en: 'Rare Ritual by Two Komarams',
      },
      image: '/images/chomappan-kothu.jpg',
      description: {
        ml: 'ഓർക്കാട്ടേരി ശിവ ഭഗവതി ക്ഷേത്രോത്സവത്തിന്റെ ഏറ്റവും സവിശേഷവും അപൂർവ്വവുമായ ആചാരമാണ് ചോമപ്പൻ കൊത്ത്. രണ്ട് കോമരങ്ങൾ (വെളിച്ചപ്പാടുകൾ) പരസ്പരം ചേർന്നാടുന്ന ഈ അനുഷ്ഠാന ചടങ്ങ് ദർശിക്കാൻ വിദൂര ദേശങ്ങളിൽ നിന്ന് പോലും ആയിരക്കണക്കിന് ഭക്തജനങ്ങൾ എത്തിച്ചേരാറുണ്ട്.',
        en: 'Chomappan Kothu is the most distinctive and rare sacred ritual unique to Orkkatteri’s festival. Performed in solemn synchronization by two Komarams (oracles), this deeply revered rite draws devotees from far and wide.',
      },
    },
    {
      id: 'pancharimelam',
      title: {
        ml: 'പാഞ്ചാരിമേളം',
        en: 'Pancharimelam',
      },
      tag: {
        ml: 'പാരമ്പര്യ വാദ്യമേള വിസ്മയം',
        en: 'Classical Temple Percussion',
      },
      image: '/images/pancharimelam.jpg',
      description: {
        ml: 'ചെണ്ട, ഇലത്താളം, കൊമ്പ്, കുഴൽ എന്നിവ സമന്വയിച്ച് ഉത്സവപ്പറമ്പിനെ ആവേശഭരിതമാക്കുന്ന പാഞ്ചാരിമേളം താലപ്പൊലി മഹോത്സവത്തിന് ഗാംഭീര്യമേറ്റുന്നു.',
        en: 'A majestic ensemble of chenda, ilathalam, kombu, and kuzhal elevates the festival atmosphere with layered rhythmic grandeur throughout the celebration.',
      },
    },
  ],

  // Day-by-Day Schedule (January 26 – 31, 2027 / Makaram 12 – 17)
  // ★ Replace event times below when the full day-by-day notice is released.
  scheduleHeading: {
    ml: 'ദിവസേനയുള്ള പരിപാടി വിവരങ്ങൾ (ജനുവരി 26 – 31)',
    en: 'Day-by-Day Schedule (Jan 26 – 31, 2027)',
  },
  scheduleSubtitle: {
    ml: 'മകരം 12 മുതൽ 17 വരെ (2027 ജനുവരി 26 – 31) നടക്കുന്ന ഉത്സവ ദിവസങ്ങൾ. ഓർക്കാട്ടേരി ചന്ത ഫിബ്രവരി 05 വരെ തുടരും. ഓരോ ദിവസത്തെയും കൃത്യമായ സമയക്രമം ഉടൻ ചേർക്കുന്നതാണ്.',
    en: 'Festival days from Makaram 12 to 17 (January 26 – 31, 2027). Orkkatteri Chantha continues through February 5, 2027. Exact daily timings will be updated once printed.',
  },
  scheduleDays: [
    {
      dayLabel: { ml: 'ഒന്നാം ദിവസം', en: 'Day 1' },
      datePlaceholder: { ml: 'ജനുവരി 26 • മകരം 12', en: 'Jan 26 • Makaram 12' },
      title: {
        ml: 'കാച്ചിമുണ്ട് സമർപ്പണവും കൊടിയേറ്റവും',
        en: 'Kachi Mundu Offering & Kodiyettam',
      },
      events: [
        {
          time: { ml: 'രാവിലെ', en: 'Morning' },
          name: {
            ml: 'മുസ്ലിം തറവാട്ടിൽ നിന്നുള്ള പരമ്പരാഗതമായ കാച്ചിമുണ്ട് സമർപ്പണം',
            en: 'Traditional Kachi Mundu offering from the Muslim Tharavadu',
          },
        },
        {
          time: { ml: 'വൈകിട്ട് 3:30', en: '3:30 PM' },
          name: {
            ml: 'എടത്തിൽ തറവാട്ടിൽ നിന്നും കൊടിക്കൂറ എഴുന്നള്ളത്തും കൊടിയേറ്റവും',
            en: 'Kodikkoora Ezhunnallathu from Edathil Tharavadu followed by Kodiyettam',
          },
        },
        {
          time: { ml: 'വൈകുന്നേരം', en: 'Evening' },
          name: {
            ml: 'ഓർക്കാട്ടേരി ചന്ത ആരംഭം (ഫിബ്രവരി 05 വരെ) & സാംസ്കാരിക സദസ്സ്',
            en: 'Orkkatteri Chantha opens (until Feb 5) & Cultural Assembly',
          },
        },
      ],
    },
    {
      dayLabel: { ml: 'രണ്ടാം ദിവസം', en: 'Day 2' },
      datePlaceholder: { ml: 'ജനുവരി 27 • മകരം 13', en: 'Jan 27 • Makaram 13' },
      title: {
        ml: 'പ്രഭാഷണവും കലാപരിപാടികളും',
        en: 'Spiritual Discourse & Cultural Programmes',
      },
      events: [
        {
          time: { ml: 'രാവിലെ', en: 'Morning' },
          name: {
            ml: 'നിത്യപൂജകൾ & വിശേഷാൽ വഴിപാടുകൾ (സമയം ഉടൻ ചേർക്കും)',
            en: 'Daily poojas & special offerings (time to be updated)',
          },
        },
        {
          time: { ml: 'വൈകുന്നേരം', en: 'Evening' },
          name: {
            ml: 'പ്രഭാഷണം — വിഷയവും സമയവും ഉടൻ ചേർക്കും',
            en: 'Spiritual discourse — details to be updated',
          },
        },
        {
          time: { ml: 'രാത്രി', en: 'Night' },
          name: {
            ml: 'കലാപരിപാടികൾ — ഉടൻ പ്രഖ്യാപിക്കും',
            en: 'Cultural & stage programmes — to be announced',
          },
        },
      ],
    },
    {
      dayLabel: { ml: 'മൂന്നാം ദിവസം', en: 'Day 3' },
      datePlaceholder: { ml: 'ജനുവരി 28 • മകരം 14', en: 'Jan 28 • Makaram 14' },
      title: {
        ml: 'ആദരവും ഉത്സവ ചടങ്ങുകളും',
        en: 'Felicitation Ceremony & Rituals',
      },
      events: [
        {
          time: { ml: 'രാവിലെ', en: 'Morning' },
          name: {
            ml: 'വിശേഷാൽ പൂജകളും ഓർക്കാട്ടേരി ചന്തയും',
            en: 'Special poojas & Orkkatteri Chantha',
          },
        },
        {
          time: { ml: 'വൈകുന്നേരം', en: 'Evening' },
          name: {
            ml: 'ആദരവ് & സാംസ്കാരിക പരിപാടികൾ (സമയം ഉടൻ ചേർക്കും)',
            en: 'Felicitation ceremony & cultural events (to be updated)',
          },
        },
        {
          time: { ml: 'രാത്രി', en: 'Night' },
          name: {
            ml: 'വിശേഷാൽ കലാപരിപാടികളും അനുഷ്ഠാന ചടങ്ങുകളും (വിവരങ്ങൾ ഉടൻ ചേർക്കും)',
            en: 'Special cultural programmes & night rituals (details to follow)',
          },
        },
      ],
    },
    {
      dayLabel: { ml: 'നാലാം ദിവസം', en: 'Day 4' },
      datePlaceholder: { ml: 'ജനുവരി 29 • മകരം 15', en: 'Jan 29 • Makaram 15' },
      title: {
        ml: 'സാംസ്കാരിക പരിപാടികളും വാദ്യമേളങ്ങളും',
        en: 'Cultural Fest & Temple Percussion',
      },
      events: [
        {
          time: { ml: 'രാവിലെ', en: 'Morning' },
          name: {
            ml: 'ക്ഷേത്ര പൂജകളും ഓർക്കാട്ടേരി ചന്തയും',
            en: 'Morning poojas & Orkkatteri Chantha',
          },
        },
        {
          time: { ml: 'വൈകുന്നേരം', en: 'Evening' },
          name: {
            ml: 'പാഞ്ചാരിമേളം / വാദ്യമേളങ്ങൾ — സമയം ഉടൻ ചേർക്കും',
            en: 'Pancharimelam / percussion — time to be announced',
          },
        },
        {
          time: { ml: 'രാത്രി', en: 'Night' },
          name: {
            ml: 'കലാപരിപാടികൾ — കൃത്യമായ വിവരം ഉടൻ ചേർക്കും',
            en: 'Evening art & cultural programmes — to be updated',
          },
        },
      ],
    },
    {
      dayLabel: { ml: 'അഞ്ചാം ദിവസം', en: 'Day 5' },
      datePlaceholder: { ml: 'ജനുവരി 30 • മകരം 16', en: 'Jan 30 • Makaram 16' },
      title: {
        ml: 'താലപ്പൊലി വരവുകളും വാദ്യമേളങ്ങളും',
        en: 'Thalappoli Processions & Temple Percussion',
      },
      events: [
        {
          time: { ml: 'രാവിലെ', en: 'Morning' },
          name: {
            ml: 'വിശേഷാൽ പൂജകളും പ്രസാദ ഊട്ടും (സമയക്രമം ഉടൻ ചേർക്കും)',
            en: 'Special poojas & Prasada Oottu (time to be updated)',
          },
        },
        {
          time: { ml: 'വൈകുന്നേരം', en: 'Evening' },
          name: {
            ml: 'താലപ്പൊലി വരവുകളും പാഞ്ചാരിമേളവും',
            en: 'Grand Thalappoli Processions & Pancharimelam',
          },
        },
        {
          time: { ml: 'രാത്രി', en: 'Night' },
          name: {
            ml: 'പ്രധാന അനുഷ്ഠാന ചടങ്ങുകളും കലാപരിപാടികളും',
            en: 'Main night rituals & cultural programmes',
          },
        },
      ],
    },
    {
      dayLabel: { ml: 'ആറാം ദിവസം', en: 'Day 6' },
      datePlaceholder: { ml: 'ജനുവരി 31 • മകരം 17', en: 'Jan 31 • Makaram 17' },
      title: {
        ml: 'ചോമപ്പൻ കൊത്തും സമാപന സദസ്സും',
        en: 'Chomappan Kothu & Concluding Assembly',
      },
      events: [
        {
          time: { ml: 'രാവിലെ', en: 'Morning' },
          name: {
            ml: 'ചോമപ്പൻ കൊത്ത് — സമയവിവരം ഉടൻ ചേർക്കുന്നതാണ്',
            en: 'Chomappan Kothu — exact timing to be announced',
          },
        },
        {
          time: { ml: 'വൈകുന്നേരം', en: 'Evening' },
          name: {
            ml: 'സമാപന സദസ്സ് & മംഗള ദീപാരാധന',
            en: 'Concluding Assembly (Samapana Sadass) & Deeparadhana',
          },
        },
        {
          time: { ml: 'തുടർദിവസങ്ങൾ', en: 'Note' },
          name: {
            ml: 'ഓർക്കാട്ടേരി ചന്ത ഫിബ്രവരി 05 വരെ തുടരുന്നതാണ്',
            en: 'Orkkatteri Chantha continues through February 5, 2027',
          },
        },
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// 4. LEGEND & HERITAGE (ഐതിഹ്യം)
// ---------------------------------------------------------------------------
export const legendData = {
  heading: {
    ml: 'ഐതിഹ്യവും ചരിത്രവും',
    en: 'Legend & Sacred Heritage',
  },
  subtitle: {
    ml: 'നൂറ്റാണ്ടുകളായി ഓർക്കാട്ടേരിയുടെ മനസ്സിൽ ജീവിക്കുന്ന ശിവഭക്തിയുടെയും മതസൗഹാർദ്ദത്തിന്റെയും പവിത്ര കഥകൾ.',
    en: 'The enduring stories of Shiva devotion and communal harmony cherished by Orkkatteri for generations.',
  },
  chapters: [
    {
      id: 'shiva-origin',
      stepLabel: { ml: 'അധ്യായം ഒന്ന്', en: 'Chapter I' },
      title: {
        ml: 'ശിവക്ഷേത്ര ഉത്ഭവം',
        en: 'Origin of the Shiva Shrine',
      },
      image: '/images/temple-exterior.jpg',
      paragraphs: [
        {
          ml: 'പണ്ട് ഇടത്തിൽ തറവാട്ടിലെ ശിവഭക്തയായ ഒരു അമ്മ കൂവ കിളച്ചപ്പോൾ ഒരു കല്ല് കണ്ടതായും, തുമ്പ തട്ടിയ ആ കല്ലിൽ നിന്ന് രക്തം പ്രവഹിച്ചതായുമാണ് ഐതിഹ്യം.',
          en: 'According to revered local legend, long ago a devout Shiva-worshipping mother from the Idathil Tharavadu struck a stone while digging for arrowroot (koova), and sacred blood began to flow from the spot where her spade touched it.',
        },
        {
          ml: 'ഭഗവാൻ ശിവന്റെ സാന്നിധ്യം തിരിച്ചറിഞ്ഞ നാട്ടുകാരും തറവാട്ടുകാരും അവിടെ ഭക്തിപൂർവ്വം ആരാധന ആരംഭിച്ചു. കാലക്രമത്തിൽ ആ പുണ്യസ്ഥലം ഇന്ന് അറിയപ്പെടുന്ന ഓർക്കാട്ടേരി ശിവ ഭഗവതി ക്ഷേത്രത്തിന്റെ ആത്മീയ കേന്ദ്രമായി വളർന്നു.',
          en: 'Recognizing the divine presence of Lord Shiva, the family and local community consecrated the site with deep devotion. Over time, this sacred spot blossomed into the spiritual heart of Orkkatteri Shiva Bhagavathi Temple.',
        },
      ],
    },
    {
      id: 'bhagavathi-harmony',
      stepLabel: { ml: 'അധ്യായം രണ്ട്', en: 'Chapter II' },
      title: {
        ml: 'ഭഗവതിയും മതമൈത്രിയും',
        en: 'Bhagavathi & Communal Harmony',
      },
      image: '/images/vilakku-evening.jpg',
      paragraphs: [
        {
          ml: 'കൊടുങ്ങല്ലൂരിൽ നിന്നെത്തിയ ഭഗവതി പുതുക്കുളങ്ങരയിൽ വെച്ച് കായക്കൊടി മുസ്ലിം തറവാട്ടിലെ പാത്തുമ്മയ്ക്ക് ദർശനം നൽകിയെന്നും, ഇതിന്റെ സ്മരണയ്ക്കായി പള്ളി നിർമ്മിക്കാൻ സ്ഥലം നൽകിയെന്നും ഐതിഹ്യമുണ്ട്.',
          en: 'Tradition holds that Bhagavathi, arriving from Kodungallur, appeared in a divine vision to Pathumma of the Kayakkodi Muslim Tharavadu at Puthukkulangara. In honored remembrance of this sacred encounter, land was gifted for building a mosque.',
        },
        {
          ml: 'ഇന്നും ഉത്സവകാലത്ത് ഭഗവതിക്ക് ചാർത്താനുള്ള പട്ടും കാച്ചി മുണ്ടും കായക്കൊടി മുസ്ലിം തറവാട്ടിൽ നിന്നാണ് കൊണ്ടുവരുന്നത്. മതങ്ങൾക്കപ്പുറം മനുഷ്യസ്നേഹത്തിന്റെയും പരസ്പര ബഹുമാനത്തിന്റെയും ഉജ്ജ്വല ഉദാഹരണമാണ് ഈ പവിത്ര പാരമ്പര്യം.',
          en: 'To this very day, during the annual festival, the ceremonial silk (pattu) and traditional kachi mundu offered to Bhagavathi are brought from the Kayakkodi Muslim Tharavadu—a living testimony to mutual respect and brotherhood beyond religious boundaries.',
        },
      ],
      highlightQuote: {
        ml: '“ഇന്നും ഉത്സവകാലത്ത് ഭഗവതിക്ക് ചാർത്താനുള്ള പട്ടും കാച്ചി മുണ്ടും കായക്കൊടി മുസ്ലിം തറവാട്ടിൽ നിന്നാണ് കൊണ്ടുവരുന്നത്.”',
        en: '“Even today, the ceremonial pattu and kachi mundu offered to the Goddess during the festival are brought from Kayakkodi Muslim Tharavadu.”',
      },
    },
    {
      id: 'chantha-and-chomappan',
      stepLabel: { ml: 'അധ്യായം മൂന്ന്', en: 'Chapter III' },
      title: {
        ml: 'ചരിത്രപ്രസിദ്ധമായ ഓർക്കാട്ടേരി ചന്തയും താലപ്പൊലിയും',
        en: 'Historic Orkkatteri Chantha & Thalappoli',
      },
      image: '/images/chantha-heritage.jpg',
      paragraphs: [
        {
          ml: 'ഓർക്കാട്ടേരി താലപ്പൊലി മഹോത്സവവും ചരിത്രപ്രസിദ്ധമായ ഓർക്കാട്ടേരി ചന്തയും കേവലം ഉത്സവച്ചടങ്ങുകൾ മാത്രമല്ല; ജാതിമതഭേദമന്യേ നാടൊന്നാകെ ഒന്നിക്കുന്ന മതസൗഹാർദ്ദത്തിന്റെയും സാംസ്കാരിക ഐക്യത്തിന്റെയും മഹോത്സവമാണ്.',
          en: 'The Orkkatteri Thalappoli Mahotsavam and the historic Orkkatteri Chantha are far more than ceremonial gatherings; they represent a cherished festival of communal unity where the entire region comes together regardless of caste or creed.',
        },
        {
          ml: 'പാരമ്പര്യ വാദ്യമേളങ്ങളും രണ്ട് കോമരങ്ങൾ ചേർന്നാടുന്ന അപൂർവ്വമായ ചോമപ്പൻ കൊത്തും ഈ ക്ഷേത്രോത്സവത്തിന് വടക്കൻ കേരളത്തിന്റെ സാംസ്കാരിക ഭൂപടത്തിൽ തനതായ സ്ഥാനം നൽകുന്നു.',
          en: 'Coupled with traditional temple percussion and the rare Chomappan Kothu performed by two Komarams, the festival occupies a unique and timeless place in the cultural heritage of North Kerala.',
        },
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// 5. POOJA TIMINGS, VAZHIPADU & DONATIONS (പൂജകളും വഴിപാടുകളും)
// ---------------------------------------------------------------------------
export const poojaData = {
  heading: {
    ml: 'പൂജകളും വഴിപാടുകളും',
    en: 'Pooja Timings & Vazhipadu',
  },
  subtitle: {
    ml: 'നിത്യപൂജാ സമയങ്ങളും പ്രധാന വഴിപാടുകളും ക്ഷേത്ര സംഭാവന വിവരങ്ങളും.',
    en: 'Daily pooja schedule, categorized vazhipadu offerings, and temple donation details.',
  },

  // Set `timingsPublished: true` once you fill in real times below
  timingsPublished: false,
  placeholderNotice: {
    ml: 'പൂജാ സമയങ്ങൾ: ഉടൻ ചേർക്കുന്നതാണ് / Timings will be updated soon',
    en: 'Pooja Timings: To be updated soon / ഉടൻ ചേർക്കുന്നതാണ്',
  },
  placeholderSubnote: {
    ml: 'ക്ഷേത്ര കമ്മിറ്റി സ്ഥിരീകരിച്ച ശേഷം കൃത്യമായ സമയക്രമം ഇവിടെ പ്രസിദ്ധീകരിക്കുന്നതാണ്.',
    en: 'Official timings confirmed by the temple committee will be published here shortly.',
  },

  poojaSchedule: {
    morningTitle: { ml: 'രാവിലത്തെ പൂജകൾ', en: 'Morning Poojas' },
    eveningTitle: { ml: 'വൈകുന്നേരത്തെ പൂജകൾ', en: 'Evening Poojas' },
    morning: [
      {
        id: 'nirmalyam',
        name: { ml: 'നിർമ്മാല്യ ദർശനം', en: 'Nirmalya Darshanam' },
        time: { ml: 'ഉടൻ ചേർക്കുന്നതാണ്', en: 'To be updated' },
      },
      {
        id: 'usha-pooja',
        name: { ml: 'ഉഷപൂജ', en: 'Usha Pooja' },
        time: { ml: 'ഉടൻ ചേർക്കുന്നതാണ്', en: 'To be updated' },
      },
      {
        id: 'pantheeradi',
        name: { ml: 'പന്തീരടി പൂജ', en: 'Pantheeradi Pooja' },
        time: { ml: 'ഉടൻ ചേർക്കുന്നതാണ്', en: 'To be updated' },
      },
      {
        id: 'uchapooja',
        name: { ml: 'ഉച്ചപൂജ', en: 'Ucha Pooja' },
        time: { ml: 'ഉടൻ ചേർക്കുന്നതാണ്', en: 'To be updated' },
      },
      {
        id: 'morning-close',
        name: { ml: 'നട അടയ്ക്കൽ', en: 'Morning Closing' },
        time: { ml: 'ഉടൻ ചേർക്കുന്നതാണ്', en: 'To be updated' },
      },
    ],
    evening: [
      {
        id: 'evening-open',
        name: { ml: 'നട തുറക്കൽ', en: 'Evening Opening' },
        time: { ml: 'ഉടൻ ചേർക്കുന്നതാണ്', en: 'To be updated' },
      },
      {
        id: 'deeparadhana',
        name: { ml: 'ദീപാരാധന', en: 'Deeparadhana' },
        time: { ml: 'ഉടൻ ചേർക്കുന്നതാണ്', en: 'To be updated' },
      },
      {
        id: 'athazha-pooja',
        name: { ml: 'അത്താഴ പൂജ', en: 'Athazha Pooja' },
        time: { ml: 'ഉടൻ ചേർക്കുന്നതാണ്', en: 'To be updated' },
      },
      {
        id: 'evening-close',
        name: { ml: 'നട അടയ്ക്കൽ', en: 'Night Closing' },
        time: { ml: 'ഉടൻ ചേർക്കുന്നതാണ്', en: 'To be updated' },
      },
    ],
  },

  // Set `ratesPublished: true` once official Vazhipadu rates are filled in
  ratesPublished: false,
  vazhipaduHeading: {
    ml: 'വഴിപാടുകൾ',
    en: 'Vazhipadu Offerings',
  },
  vazhipaduNotice: {
    ml: 'വഴിപാട് നിരക്കുകൾ ഉടൻ ചേർക്കുന്നതാണ്. കൂടുതൽ വിവരങ്ങൾക്ക് ക്ഷേത്രം ഓഫീസുമായി ബന്ധപ്പെടുക.',
    en: 'Official vazhipadu rates will be updated soon. Please contact the temple office for current offerings.',
  },
  vazhipaduCategories: [
    {
      id: 'shiva-offerings',
      title: { ml: 'ശിവപരമായ വഴിപാടുകൾ', en: 'Lord Shiva Offerings' },
      items: [
        {
          id: 'dhara',
          name: { ml: 'ജലധാര', en: 'Jala Dhara' },
          rate: { ml: 'നിരക്ക് ഉടൻ ചേർക്കും', en: 'Rate to be updated' },
        },
        {
          id: 'koovala-mala',
          name: { ml: 'കൂവളമാല', en: 'Koovala Mala' },
          rate: { ml: 'നിരക്ക് ഉടൻ ചേർക്കും', en: 'Rate to be updated' },
        },
        {
          id: 'mrithyunjaya-homam',
          name: { ml: 'മൃത്യുഞ്ജയ ഹോമം', en: 'Mrithyunjaya Homam' },
          rate: { ml: 'നിരക്ക് ഉടൻ ചേർക്കും', en: 'Rate to be updated' },
        },
        {
          id: 'pushpanjali-shiva',
          name: { ml: 'പുഷ്പാഞ്ജലി', en: 'Pushpanjali' },
          rate: { ml: 'നിരക്ക് ഉടൻ ചേർക്കും', en: 'Rate to be updated' },
        },
      ],
    },
    {
      id: 'bhagavathi-offerings',
      title: { ml: 'ഭഗവതിക്കുള്ള വഴിപാടുകൾ', en: 'Bhagavathi Offerings' },
      items: [
        {
          id: 'arakal-pushpanjali',
          name: { ml: 'രക്തപുഷ്പാഞ്ജലി', en: 'Raktha Pushpanjali' },
          rate: { ml: 'നിരക്ക് ഉടൻ ചേർക്കും', en: 'Rate to be updated' },
        },
        {
          id: 'nei-vilakku',
          name: { ml: 'നെയ്‌വിളക്ക്', en: 'Nei Vilakku (Ghee Lamp)' },
          rate: { ml: 'നിരക്ക് ഉടൻ ചേർക്കും', en: 'Rate to be updated' },
        },
        {
          id: 'kunkumarchana',
          name: { ml: 'കുങ്കുമാർച്ചന', en: 'Kumkumarchana' },
          rate: { ml: 'നിരക്ക് ഉടൻ ചേർക്കും', en: 'Rate to be updated' },
        },
        {
          id: 'bhagavathi-seva',
          name: { ml: 'ഭഗവതി സേവ', en: 'Bhagavathi Seva' },
          rate: { ml: 'നിരക്ക് ഉടൻ ചേർക്കും', en: 'Rate to be updated' },
        },
      ],
    },
    {
      id: 'general-offerings',
      title: { ml: 'സാധാരണ വഴിപാടുകൾ', en: 'General Temple Offerings' },
      items: [
        {
          id: 'ganapathi-homam',
          name: { ml: 'ഗണപതി ഹോമം', en: 'Ganapathi Homam' },
          rate: { ml: 'നിരക്ക് ഉടൻ ചേർക്കും', en: 'Rate to be updated' },
        },
        {
          id: 'chuttuvilakku',
          name: { ml: 'ചുറ്റുവിളക്ക്', en: 'Chuttuvilakku' },
          rate: { ml: 'നിരക്ക് ഉടൻ ചേർക്കും', en: 'Rate to be updated' },
        },
        {
          id: 'annadanam-seva',
          name: { ml: 'അന്നദാന സംഭാവന', en: 'Annadanam Contribution' },
          rate: { ml: 'നിരക്ക് ഉടൻ ചേർക്കും', en: 'Rate to be updated' },
        },
        {
          id: 'uthsava-seva',
          name: { ml: 'ഉത്സവ സംഭാവന', en: 'Festival Sponsorship' },
          rate: { ml: 'നിരക്ക് ഉടൻ ചേർക്കും', en: 'Rate to be updated' },
        },
      ],
    },
  ],
};

export const donationData = {
  heading: { ml: 'സംഭാവനകൾ', en: 'Donations' },
  subtitle: {
    ml: 'ക്ഷേത്ര വികസനത്തിനും നിത്യപൂജകൾക്കും ഉത്സവ നടത്തിപ്പിനുമായി സംഭാവന നൽകാൻ ആഗ്രഹിക്കുന്ന ഭക്തർക്കായി.',
    en: 'For devotees wishing to contribute toward temple upkeep, daily poojas, and festival activities.',
  },
  bankHeading: { ml: 'ട്രസ്റ്റ് ബാങ്ക് വിവരങ്ങൾ', en: 'Trust Bank Details' },
  bankDetails: [
    {
      label: { ml: 'അക്കൗണ്ട് പേര്', en: 'Account Name' },
      value: {
        ml: 'ഓർക്കാട്ടേരി ശിവ ഭഗവതി ക്ഷേത്ര ട്രസ്റ്റ് (ഉടൻ ചേർക്കും)',
        en: 'Orkkatteri Shiva Bhagavathi Temple Trust (To be updated)',
      },
    },
    {
      label: { ml: 'ബാങ്ക് & ശാഖ', en: 'Bank & Branch' },
      value: {
        ml: 'ഉടൻ ചേർക്കുന്നതാണ് / Orkkatteri Branch',
        en: 'To be updated / Orkkatteri Branch',
      },
    },
    {
      label: { ml: 'അക്കൗണ്ട് നമ്പർ', en: 'Account Number' },
      value: { ml: 'XXXX XXXX XXXX (ഉടൻ ചേർക്കും)', en: 'XXXX XXXX XXXX (To be updated)' },
    },
    {
      label: { ml: 'IFSC കോഡ്', en: 'IFSC Code' },
      value: { ml: 'XXXXXXXXXXX (ഉടൻ ചേർക്കും)', en: 'XXXXXXXXXXX (To be updated)' },
    },
  ],
  upiLabel: { ml: 'UPI ഐഡി', en: 'UPI ID' },
  upiId: 'orkkatteritemple@upi (placeholder)',
  upiQrImage: '/images/upi-qr.png',
  upiNote: {
    ml: 'ഔദ്യോഗിക ബാങ്ക്/UPI വിവരങ്ങളും QR കോഡും ഉടൻ അപ്ഡേറ്റ് ചെയ്യുന്നതാണ്. അതിനുമുമ്പ് പണം അയയ്ക്കരുത്.',
    en: 'Official bank/UPI details and QR code will be updated soon. Do not transfer funds to placeholder details.',
  },
};

// ---------------------------------------------------------------------------
// 6. GALLERY (ഗ്യാലറി)
// ---------------------------------------------------------------------------
export const galleryData = {
  heading: { ml: 'ഫോട്ടോ ഗ്യാലറി', en: 'Photo Gallery' },
  subtitle: {
    ml: 'ക്ഷേത്ര സന്നിധിയുടെയും താലപ്പൊലി മഹോത്സവത്തിന്റെയും പരമ്പരാഗത ചടങ്ങുകളുടെയും ചിത്രശേഖരം.',
    en: 'A curated visual archive of the temple premises, Thalappoli Mahotsavam, and sacred traditions.',
  },
  categories: [
    { id: 'all', label: { ml: 'എല്ലാം', en: 'All' } },
    { id: 'temple', label: { ml: 'ക്ഷേത്രം', en: 'Temple' } },
    { id: 'thalappoli', label: { ml: 'താലപ്പൊലി', en: 'Thalappoli' } },
    { id: 'rituals', label: { ml: 'ചടങ്ങുകൾ', en: 'Rituals' } },
  ],
  items: [
    {
      id: 'g-hero',
      src: '/images/temple-hero.jpg',
      category: 'temple',
      title: {
        ml: 'സന്ധ്യാദീപങ്ങളിൽ ക്ഷേത്ര സന്നിധി',
        en: 'Temple Courtyard at Dusk',
      },
      caption: {
        ml: 'വടക്കൻ മലബാർ വാസ്തുശൈലിയിൽ തിളങ്ങുന്ന ക്ഷേത്രാങ്കണം (മാതൃകാ ചിത്രം).',
        en: 'Traditional North Malabar temple architecture lit by brass lamps (representative photo).',
      },
    },
    {
      id: 'g-exterior',
      src: '/images/temple-exterior.jpg',
      category: 'temple',
      title: {
        ml: 'പ്രഭാതത്തിലെ പടിപ്പുരയും ക്ഷേത്രകവാടവും',
        en: 'Morning View of the Padippura Gateway',
      },
      caption: {
        ml: 'ശാന്തമായ പ്രഭാത വെളിച്ചത്തിൽ ക്ഷേത്ര പ്രവേശന കവാടം (മാതൃകാ ചിത്രം).',
        en: 'Traditional terracotta-tiled temple entrance in soft morning light (representative photo).',
      },
    },
    {
      id: 'g-vilakku',
      src: '/images/vilakku-evening.jpg',
      category: 'temple',
      title: {
        ml: 'ദീപാരാധന നേരത്തെ ചുറ്റുവിളക്ക്',
        en: 'Chuttuvilakku During Deeparadhana',
      },
      caption: {
        ml: 'സന്ധ്യാദീപങ്ങളുടെ പ്രഭയിൽ തിളങ്ങുന്ന ക്ഷേത്ര മതിൽക്കെട്ട് (മാതൃകാ ചിത്രം).',
        en: 'Rows of brass oil lamps glowing along the carved wooden wall (representative photo).',
      },
    },
    {
      id: 'g-festival-banner',
      src: '/images/festival-banner.jpg',
      category: 'thalappoli',
      title: {
        ml: 'താലപ്പൊലി മഹോത്സവ സായാഹ്നം',
        en: 'Thalappoli Mahotsavam Evening',
      },
      caption: {
        ml: 'പൂമാലകളും ദീപങ്ങളും അലങ്കരിച്ച ഉത്സവപ്പറമ്പ് (മാതൃകാ ചിത്രം).',
        en: 'Festive garlands and glowing lamps adorning the temple celebration (representative photo).',
      },
    },
    {
      id: 'g-thalappoli-1',
      src: '/images/thalappoli-1.jpg',
      category: 'thalappoli',
      title: {
        ml: 'പവിത്രമായ താലപ്പൊലി താലം',
        en: 'Sacred Thalappoli Thalam',
      },
      caption: {
        ml: 'വിളക്കും പൂക്കളും നിറച്ച താലപ്പൊലി ഒരുക്കം (മാതൃകാ ചിത്രം).',
        en: 'Traditional brass plate with lit oil lamp, jasmine, and silk border (representative photo).',
      },
    },
    {
      id: 'g-chantha',
      src: '/images/chantha-heritage.jpg',
      category: 'thalappoli',
      title: {
        ml: 'ചരിത്രപ്രസിദ്ധമായ ഓർക്കാട്ടേരി ചന്ത പാരമ്പര്യം',
        en: 'Historic Orkkatteri Chantha Heritage',
      },
      caption: {
        ml: 'മതസൗഹാർദ്ദത്തിന്റെയും നാട്ടുചന്തയുടെയും സ്മരണകൾ (മാതൃകാ ചിത്രം).',
        en: 'Warm heritage glimpse celebrating the famed village market tradition (representative photo).',
      },
    },
    {
      id: 'g-chomappan',
      src: '/images/chomappan-kothu.jpg',
      category: 'rituals',
      title: {
        ml: 'അനുഷ്ഠാന ചടങ്ങുകളുടെ പ്രതീകങ്ങൾ',
        en: 'Sacred Symbols of Temple Rituals',
      },
      caption: {
        ml: 'ചോമപ്പൻ കൊത്ത് പോലുള്ള പാരമ്പര്യ ചടങ്ങുകളുടെ ആത്മീയ അന്തരീക്ഷം (മാതൃകാ ചിത്രം).',
        en: 'Ceremonial anklets, red silk, and brass lamp echoing sacred traditions (representative photo).',
      },
    },
    {
      id: 'g-panchari',
      src: '/images/pancharimelam.jpg',
      category: 'rituals',
      title: {
        ml: 'പാഞ്ചാരിമേള വാദ്യോപകരണങ്ങൾ',
        en: 'Pancharimelam Percussion Ensemble',
      },
      caption: {
        ml: 'ചെണ്ട, ഇലത്താളം, കൊമ്പ് എന്നിവയുടെ പാരമ്പര്യ മേളപ്പെരുമ (മാതൃകാ ചിത്രം).',
        en: 'Chenda drums, cymbals, and kombu resting in the sunlit mandapam (representative photo).',
      },
    },
  ],
  replaceHint: {
    ml: 'ശ്രദ്ധിക്കുക: ഇവിടെ കാണുന്ന ചിത്രങ്ങൾ മാതൃകാ ചിത്രങ്ങളാണ്. യഥാർത്ഥ ക്ഷേത്ര ചിത്രങ്ങൾ /public/images/ ഫോൾഡറിൽ ഇതേ പേരുകളിൽ ചേർത്താൽ തനിയെ അപ്ഡേറ്റ് ആകും.',
    en: 'Note: Current images are representative artwork. Replace files in /public/images/ using the same filenames to display your official temple photos.',
  },
};

// ---------------------------------------------------------------------------
// 7. CONTACT & LOCATION (ബന്ധപ്പെടുക & വഴി)
// ---------------------------------------------------------------------------
export const contactData = {
  heading: { ml: 'ബന്ധപ്പെടുക & വഴി', en: 'Contact & Location' },
  subtitle: {
    ml: 'ഓർക്കാട്ടേരി ശിവ ഭഗവതി ക്ഷേത്രത്തിലേക്കുള്ള വഴി വിവരങ്ങളും ക്ഷേത്ര കമ്മിറ്റി ഭാരവാഹികളുടെ ബന്ധപ്പെടാനുള്ള വിവരങ്ങളും.',
    en: 'Directions to Orkkatteri Shiva Bhagavathi Temple and contact information for the temple committee.',
  },
  // Centered on Orkkatteri, Vadakara, Kerala (673501)
  mapEmbedUrl:
    'https://maps.google.com/maps?q=11.6531,75.6020&z=13&output=embed',
  googleMapsLink:
    'https://www.google.com/maps/search/?api=1&query=Orkkatteri+Shiva+Bhagavathi+Temple+Vadakara+673501',
  distancesHeading: { ml: 'പ്രധാന സ്ഥലങ്ങളിൽ നിന്നുള്ള ദൂരം', en: 'Approximate Distances' },
  distances: [
    {
      place: { ml: 'ഓർക്കാട്ടേരി ടൗൺ', en: 'Orkkatteri Town' },
      distance: { ml: 'ചില മീറ്ററുകൾ', en: 'A few metres' },
      detail: {
        ml: 'ടൗണിന് തൊട്ടുമുൻപിൽ (നടന്നുപോകാവുന്ന ദൂരം)',
        en: 'Right in front of town (walking distance)',
      },
    },
    {
      place: { ml: 'വടകര റെയിൽവേ സ്റ്റേഷൻ', en: 'Vadakara Railway Station' },
      distance: { ml: '~ 12 കി.മീ.', en: '~ 12 km' },
      detail: { ml: 'ഏകദേശം 25 മിനിറ്റ് യാത്ര', en: 'Approx. 25 mins drive' },
    },
    {
      place: { ml: 'കോഴിക്കോട് അന്താരാഷ്ട്ര വിമാനത്താവളം', en: 'Calicut International Airport' },
      distance: { ml: '~ 78 കി.മീ.', en: '~ 78 km' },
      detail: { ml: 'ഏകദേശം 2 മണിക്കൂർ യാത്ര', en: 'Approx. 2 hrs drive' },
    },
  ],
  committeeHeading: {
    ml: 'ക്ഷേത്ര കമ്മിറ്റി / ഭാരവാഹികൾ',
    en: 'Temple Committee / Office Bearers',
  },
  committeeNotice: {
    ml: 'ഭാരവാഹികളുടെ യഥാർത്ഥ ഫോൺ നമ്പറുകളും ഇമെയിൽ വിലാസവും templeData.js ഫയലിൽ ഉടൻ ചേർക്കുന്നതാണ്.',
    en: 'Official phone numbers and email address can be updated directly in src/data/templeData.js.',
  },
  // ★ EDITABLE COMMITTEE NUMBERS (Temple Office & placeholders)
  committeeMembers: [
    {
      id: 'president',
      role: { ml: 'പ്രസിഡന്റ്', en: 'President' },
      name: { ml: 'പേര് ഉടൻ ചേർക്കും', en: 'Name to be updated' },
      phone: '+91 00000 00001',
    },
    {
      id: 'secretary',
      role: { ml: 'സെക്രട്ടറി', en: 'Secretary' },
      name: { ml: 'പേര് ഉടൻ ചേർക്കും', en: 'Name to be updated' },
      phone: '+91 00000 00002',
    },
    {
      id: 'treasurer',
      role: { ml: 'ട്രഷറർ', en: 'Treasurer' },
      name: { ml: 'പേര് ഉടൻ ചേർക്കും', en: 'Name to be updated' },
      phone: '+91 00000 00003',
    },
    {
      id: 'office',
      role: { ml: 'ക്ഷേത്രം ഓഫീസ്', en: 'Temple Office' },
      name: { ml: 'അന്വേഷണങ്ങൾക്കും വഴിപാടുകൾക്കും', en: 'General & Vazhipadu Enquiries' },
      phone: '+91 00000 00004',
    },
  ],
  // Official Festival Celebration Committee (from official 2027 invitation)
  festivalCommitteeHeading: {
    ml: 'ഉത്സവാഘോഷ കമ്മിറ്റി — താലപ്പൊലി മഹോത്സവം 2027',
    en: 'Festival Celebration Committee — Thalappoli Mahotsavam 2027',
  },
  festivalCommitteeMembers: [
    {
      id: 'fc-chairman',
      role: { ml: 'ചെയർമാൻ', en: 'Chairman' },
      name: { ml: 'ടി. എൻ. കെ. പ്രഭാകരൻ', en: 'T. N. K. Prabhakaran' },
    },
    {
      id: 'fc-secretary',
      role: { ml: 'ജനറൽ സെക്രട്ടറി', en: 'General Secretary' },
      name: { ml: 'സി. കെ. രാജീവൻ', en: 'C. K. Rajeevan' },
    },
    {
      id: 'fc-treasurer',
      role: { ml: 'ട്രഷറർ', en: 'Treasurer' },
      name: { ml: 'ഒ. കെ. നന്ദകുമാർ', en: 'O. K. Nandakumar' },
    },
  ],
  emailLabel: { ml: 'ഔദ്യോഗിക ഇമെയിൽ', en: 'Official Email' },
  email: 'info@orkkatteritemple.org',
  emailIsPlaceholder: true,
};
