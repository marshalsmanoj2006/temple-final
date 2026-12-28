# Orkkatteri Shiva Bhagavathi Temple — Implementation Plan
**(ഓർക്കാട്ടേരി ശിവ ഭഗവതി ക്ഷേത്രം — വെബ്‌സൈറ്റ് നിർമ്മാണ പദ്ധതി)**

## 1. Project Overview & Goals
A modern, mobile-first, **multi-page** React website for **Orkkatteri Shiva Bhagavathi Temple**, Orkkatteri, Vadakara, Kerala (673501). Built with **React + Vite**, **React Router**, **Tailwind CSS**, and **Framer Motion**, and pre-configured for zero-cost deployment on **Vercel** or **Netlify**.

- **Primary language:** Malayalam (`മലയാളം`) with natural minimal English labels where useful.
- **Language switcher:** Header toggle (`മലയാളം | English`) powered by a lightweight React context so every heading, button, table, and description updates instantaneously without page reloads.
- **Single source of truth:** Every editable string, Pooja timing, Vazhipadu rate, festival schedule, countdown date, bank/UPI detail, contact number, distance, and photo reference lives in one clearly commented file: `src/data/templeData.js`.

---

## 2. Design System & Typography

### Color Palette (Traditional Kerala Temple Aesthetic)
| Role | Token | Hex | Usage |
| :--- | :--- | :--- | :--- |
| Primary Background | `--color-ivory` | `#FAF7F0` | Warm cream/off-white page canvas |
| Surface / Soft Panel | `--color-sandal` | `#F2ECE0` | Subtle section contrast, table headers, badges |
| Primary Accent | `--color-kumkum` | `#7A1C1C` | Deep maroon/kumkum headings, navbar accents, CTAs |
| Deep Maroon Shade | `--color-kumkum-deep` | `#571212` | Hover states, footer, dark hero gradient overlays |
| Temple Gold | `--color-gold` | `#C89D3C` | Ornamental dividers, active borders, countdown accents |
| Antique Gold (Text) | `--color-gold-dark` | `#8F6A1E` | High-contrast gold text/icons on cream background |
| Body Text | `--color-charcoal` | `#231F20` | Primary readable text |
| Muted Text | `--color-muted` | `#5E544C` | Captions, metadata, helper notes |
| Divider Line | `--color-border` | `#E3D9C6` | Subtle sandstone borders |

### Typography
- **Font:** Google Fonts `Noto Serif Malayalam` loaded with weights `400, 500, 600, 700, 800, 900`.
- **Headings, Temple Title, Navigation & Highlights:** Bold / ExtraBold (`700`–`800`) for classic, sharp, authoritative Malayalam legibility across mobile and desktop.
- **Line Height:** Minimum `1.75` (`leading-[1.8]` to `leading-[1.9]`) on Malayalam body text and generous vertical padding on buttons/badges so vowel signs (ചിഹ്നങ്ങൾ) and conjuncts (കൂട്ടക്ഷരങ്ങൾ) never clip.
- **Layout Rhythm:** Varied editorial silhouettes instead of repetitive identical card grids—full-bleed hero, asymmetric split festival preview, vertical/alternating legend timeline, traditional temple ledger tables for Pooja & Vazhipadu, filterable gallery grid with lightbox, and a two-column contact directory with embedded map.

---

## 3. Folder Structure

```text
AMBALAM/
├── implementation_plan.md        # This architectural & maintenance guide
├── index.html                    # Google Fonts (Noto Serif Malayalam), SEO meta tags, lang="ml"
├── package.json                  # Dependencies & build scripts
├── vite.config.js                # Vite configuration
├── tailwind.config.js            # Custom temple colors, fonts, line-heights, shadows
├── postcss.config.js             # PostCSS setup for Tailwind
├── vercel.json                   # SPA rewrite rule for zero-cost Vercel hosting
├── public/
│   ├── _redirects                # SPA rewrite rule for zero-cost Netlify hosting
│   └── images/                   # All temple photos (swap files here anytime!)
│       ├── temple-hero.jpg       # Home page full-width hero background
│       ├── festival-banner.jpg   # Thalappoli Mahotsavam 2027 hero banner
│       ├── temple-exterior.jpg   # Gallery: Temple architecture
│       ├── thalappoli-1.jpg      # Gallery: Thalappoli procession
│       ├── chomappan-kothu.jpg   # Gallery & Highlight: Ritual performance
│       ├── pancharimelam.jpg     # Gallery & Highlight: Traditional percussion
│       ├── chantha-heritage.jpg  # Gallery & Highlight: Historic Orkkatteri Chantha
│       ├── vilakku-evening.jpg   # Gallery: Evening oil lamps (Deeparadhana)
│       └── upi-qr.png            # Clearly marked placeholder QR (replace with real UPI QR)
└── src/
    ├── main.jsx                  # React entry point
    ├── index.css                 # Tailwind layers, Malayalam typography rules, utility styles
    ├── App.jsx                   # BrowserRouter, AnimatePresence page transitions, routes
    ├── context/
    │   └── LanguageContext.jsx   # Manages `ml` / `en` state (persisted in localStorage)
    ├── data/
    │   └── templeData.js         # ★ SINGLE EDITABLE DATA FILE (all text, rates, contacts, images)
    ├── components/
    │   ├── Layout.jsx            # Shared header, main transition wrapper, footer, scroll-to-top
    │   ├── Navbar.jsx            # Sticky header with bold Malayalam nav, language toggle, mobile drawer
    │   ├── Footer.jsx            # Deep maroon footer with quick links, address, credit
    │   ├── PageTransition.jsx    # Smooth dignified route transition wrapper
    │   ├── RevealSection.jsx     # Subtle scroll-reveal component respecting reduced motion
    │   ├── OrnamentDivider.jsx   # Subtle traditional Kerala brass-line / lamp motif divider
    │   ├── CountdownTimer.jsx    # Live countdown to Thalappoli Mahotsavam 2027
    │   ├── SectionHeading.jsx    # Consistent bold Malayalam heading + optional subtitle
    │   └── LightboxModal.jsx     # Accessible keyboard-navigable gallery image viewer
    └── pages/
        ├── HomePage.jsx          # /                 — ഹോം
        ├── ThalappoliPage.jsx    # /thalappoli-2027  — താലപ്പൊലി മഹോത്സവം 2027
        ├── LegendPage.jsx        # /legend           — ഐതിഹ്യം
        ├── PoojaPage.jsx         # /pooja-vazhipadu  — പൂജകളും വഴിപാടുകളും
        ├── GalleryPage.jsx       # /gallery          — ഗ്യാലറി
        ├── ContactPage.jsx       # /contact          — ബന്ധപ്പെടുക & വഴി
        └── NotFoundPage.jsx      # *                 — Graceful fallback back to Home
```

---

## 4. Multi-Page Routes & Content Plan

| Route | Nav Label (ML / EN) | Key Sections |
| :--- | :--- | :--- |
| `/` | ഹോം / Home | Full-width animated hero (`/images/temple-hero.jpg`), bold title & location badge (`ഓർക്കാട്ടേരി, വടകര`), 3 quick action buttons (`താലപ്പൊലി മഹോത്സവം 2027`, `ഐതിഹ്യം`, `വഴി / ലൊക്കേഷൻ`), festival preview with countdown strip, Darshan timing notice card, concise page directory links. |
| `/thalappoli-2027` | താലപ്പൊലി 2027 / Thalappoli 2027 | Festive banner & live countdown (editable date in `templeData.js`), 4 signature attraction spreads: **ഓർക്കാട്ടേരി ചന്ത**, **താലപ്പൊലി ഘോഷയാത്ര**, **ചോമപ്പൻ കൊത്ത്**, **പാഞ്ചാരിമേളം**; 6-day schedule ready for updates. |
| `/legend` | ഐതിഹ്യം / Legend | Animated storytelling timeline covering: (1) Origin of Shiva shrine (Idathil Tharavadu devotee discovering the bleeding stone while digging *koova*), (2) Bhagavathi's arrival from Kodungallur, vision to Pathumma of Kayakkodi Muslim Tharavadu at Puthukkulangara, land gifted for mosque, and the living tradition of bringing *pattu* & *kachi mundu* from Kayakkodi Tharavadu during festival, (3) Historic Orkkatteri Chantha, communal harmony, and Chomappan Kothu. |
| `/pooja-vazhipadu` | പൂജ & വഴിപാട് / Pooja & Offerings | Clearly marked Morning & Evening Pooja timing tables (`ഉടൻ ചേർക്കുന്നതാണ്`), categorized Vazhipadu rate placeholders, and **സംഭാവനകൾ / Donations** card with Trust Bank details, UPI ID, and `/images/upi-qr.png` placeholder. |
| `/gallery` | ഗ്യാലറി / Gallery | Responsive photo grid with animated filter tabs (`എല്ലാം`, `ക്ഷേത്രം`, `താലപ്പൊലി`, `ചടങ്ങുകൾ`) and full-screen Lightbox popup with next/previous & keyboard (`Esc`, `←`, `→`) support. |
| `/contact` | ബന്ധപ്പെടുക / Contact | Embedded Google Map centered on Orkkatteri, Vadakara, Kerala (673501), distance cards (Orkkatteri Town, Vadakara Railway Station, Calicut Airport), Temple Committee / ഭാരവാഹികൾ phone directory placeholders, official email, and quick directions button. |

> **Editorial Guardrail:** Content strictly honors temple legend accuracy and avoids prohibited unrelated references across all Malayalam and English copy.

---

## 5. Animation Plan (Framer Motion)
All animations are wrapped in `<MotionConfig reducedMotion="user">` so visitors with motion sensitivity get instant static rendering.
- **Page Transitions:** Smooth crossfade + subtle vertical settle (`opacity: 0 → 1`, `y: 12 → 0`, duration `0.38s`) when switching routes via top navigation.
- **Hero Entrance:** Orchestrated single-sequence reveal for badge, title, subtitle, and quick buttons with a subtle slow Ken Burns scale settle on the hero background image.
- **Scroll Reveals:** Restrained, dignified fade-up reveals (`viewport={{ once: true, amount: 0.15 }}`) for timeline milestones, schedule rows, and gallery blocks.
- **Interactive Motion:** Sliding `layoutId` active underline on navigation links, smooth pill indicator on Gallery filter tabs and Language switcher, soft animated numeral transitions in the festival countdown, and smooth scale/fade Lightbox modal.

---

## 6. How to Easily Update Temple Info Later

Everything you will ever need to change is inside **`src/data/templeData.js`** (plus image files in **`public/images/`**). No React or CSS edits are required!

### A. Update Pooja Timings
Open `src/data/templeData.js` and find `poojaSchedule`. Replace placeholder time strings (e.g., `"ഉടൻ ചേർക്കുന്നതാണ്"` / `"To be updated"`) with actual timings like `"5:30 AM"`:
```js
morning: [
  { id: "nirmalyam", name: { ml: "നിർമ്മാല്യ ദർശനം", en: "Nirmalya Darshanam" }, time: { ml: "5:30 AM", en: "5:30 AM" }, isPlaceholder: false },
]
```
Change `timingsPublished` to `true` to automatically hide the "Timings will be updated soon" banner.

### B. Update Vazhipadu Rates
Find `vazhipaduCategories` inside `src/data/templeData.js`. Update each item's `rate` field (e.g., `"₹100"`) or add/remove items from any category array.

### C. Update Thalappoli Mahotsavam 2027 Date & Day-by-Day Schedule
1. Set the exact ISO date string in `festivalData.targetDate` (e.g., `"2027-01-24T06:00:00+05:30"`). The countdown timer updates automatically.
2. Fill in `festivalData.scheduleDays` (Days 1 to 4) with times and event descriptions in Malayalam and English.

### D. Update Committee Phone Numbers, Email & Bank/UPI Details
- **Committee / ഭാരവാഹികൾ:** Edit `contactData.committeeMembers` (name, role, phone, optional WhatsApp).
- **Email & Address:** Edit `contactData.email` and `contactData.address`.
- **Donations:** Edit `donationData.bankDetails` and `donationData.upiId`. Replace `public/images/upi-qr.png` with your official temple UPI QR code image (keeping the exact filename `upi-qr.png`).

### E. Replace Photos
Drop your real temple photos into `public/images/` using the same filenames (`temple-hero.jpg`, `festival-banner.jpg`, `thalappoli-1.jpg`, etc.) and they will appear automatically everywhere—no code edit needed. To add **more** gallery photos, save the image into `public/images/` and append one object to `galleryItems` in `src/data/templeData.js`.

---

## 7. Zero-Cost Deployment
- **Vercel:** Connect the GitHub repository → Framework preset `Vite` → Build command `npm run build` → Output directory `dist`. `vercel.json` handles direct route refreshes (e.g., `/thalappoli-2027`).
- **Netlify:** Connect the GitHub repository → Build command `npm run build` → Publish directory `dist`. `public/_redirects` handles SPA client-side routing seamlessly.
