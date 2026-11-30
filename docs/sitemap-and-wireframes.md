# North Peak — Sitemap & Layout Wireframes

*Note: The wireframes in this document are text-based structural layout descriptions derived directly from the implemented HTML5 and CSS3 files in this repository.*

---

## 1. Website Sitemap

```text
North Peak (Root: index.html [placeholder — currently empty])
├── Home (index.html)
│   └── Reserved entry point linked from the shared navbar and footer ("../index.html")
├── Traveler Reviews & Gallery (pages/reviews-gallery.html)
│   ├── #gallery        — Destination Photo Gallery + Lightbox Modal (#lightbox)
│   ├── #reviews        — Traveler Reviews Grid + Rating Filter & Sort
│   └── #write-review   — Interactive "Share Your North Peak Experience" Form
├── FAQs (pages/faqs.html)
│   ├── #faq-search-input — Hero Banner with Live Keyword Search
│   ├── #faq-list-section — Category Filters, Expand/Collapse All & 10-Item Accordion
│   └── #support-callout  — "Still Have Questions?" Callout Card
└── About & Contact (pages/about-contact.html)
    ├── #our-story        — Brand Story, Milestones & 4 Core Values
    ├── #team-section     — 4-Member Expedition Team Grid
    └── #contact-section  — Basecamp Contact Details & Interactive Inquiry Form
```

### Supporting Assets & Shared Files
- **Shared Styles & Scripts:** `css/style.css`, `js/main.js`
- **Page-Specific Styles & Scripts:** `css/reviews-gallery.css`, `js/reviews-gallery.js`, `css/faqs.css`, `js/faqs.js`, `css/about-contact.css`, `js/about-contact.js`
- **Gallery SVG Assets (`images/gallery/`):** `alpine-summit.svg`, `emerald-lake.svg`, `pine-valley.svg`, `starlight-camp.svg`, `glacier-ridge.svg`, `mirror-fjord.svg`, `golden-gorge.svg`, `meadow-camp.svg`

---

## 2. Navigation Flow Between Pages

Every implemented page shares the same sticky `<header class="site-header">` and `<footer class="site-footer">` (`css/style.css`):

1. **Primary Header Navigation (`#nav-links`):**
   - **North Peak Brand Link** (`NP North Peak`) → `../index.html`
   - **Home** → `../index.html`
   - **Reviews & Gallery** → `reviews-gallery.html` *(active state on Page 1)*
   - **FAQs** → `faqs.html` *(active state on Page 2)*
   - **About & Contact** → `about-contact.html` *(active state on Page 3)*
2. **In-Page & Cross-Page Action Links:**
   - **Reviews & Gallery (`pages/reviews-gallery.html`):**
     - Hero CTAs jump to `#gallery` (`Explore Gallery`) and `#write-review` (`Write a Review`).
     - Footer Page Sections link to `#gallery`, `#reviews`, and `#write-review`.
   - **FAQs (`pages/faqs.html`):**
     - Support Callout CTAs navigate to `about-contact.html` (`Contact Our Team`) and `reviews-gallery.html` (`Read Traveler Reviews`).
     - Footer FAQ Shortcuts jump to `#faq-search-input`, `#faq-list-section`, and `#support-callout`.
   - **About & Contact (`pages/about-contact.html`):**
     - Hero CTAs jump to `#our-story` (`Our Story`) and `#contact-section` (`Send a Message`).
     - Basecamp Contact panel includes a shortcut button (`Visit FAQs Page`) linking to `faqs.html`.
     - Footer Page Sections link to `#our-story`, `#team-section`, and `#contact-section`.
3. **Shared Footer (`Explore` Column):**
   - Mirrors the four primary routes (`../index.html`, `reviews-gallery.html`, `faqs.html`, `about-contact.html`) on every page.

---

## 3. Page Layout & Section Descriptions

### Page 1: Traveler Reviews & Gallery (`pages/reviews-gallery.html`)
- **Header:** Sticky dark slate-teal bar (`#0d252e`) with brand logo and 4 primary links.
- **Hero & Live Rating Summary (`.page-hero`):** Two-column grid (`1.35fr 1fr`) pairing the intro headline and anchor buttons on the left with a translucent `.stats-card` on the right showing Average Traveler Rating (`#avg-rating`), Traveler Reviews count (`#total-reviews`), and Featured Spots (`8`).
- **Destination Photo Gallery (`#gallery`):** Controls bar with 5 category filter buttons (`All`, `Mountains`, `Lakes`, `Valleys`, `Camping`) and `#gallery-count`, above an auto-fill responsive grid (`.gallery-grid`) of 8 `<figure>` cards. Clicking a card opens the centered `#lightbox` modal (`max-width: 820px`) with Previous/Next/Close controls.
- **Traveler Reviews (`#reviews`):** Rating filter pills (`All Ratings`, `5 Stars Only`, `4+ Stars`) + sort dropdown (`#review-sort`: `Newest First` / `Highest Rated`) + `#reviews-count`, followed by a responsive `.reviews-grid` of cards containing initials avatars, dates, 5-star ratings, destination/category pills, and comments.
- **Share Your Experience Form (`#write-review`):** Centered `.form-card` (`max-width: 760px`) with a two-column `.form-grid` (Name, Destination, Category dropdown, 1–5 star button picker, full-width Review textarea, Submit button, and status feedback).
- **Footer:** Three-column `.footer-grid` (`2fr 1fr 1fr`) plus copyright bottom bar.

### Page 2: FAQs (`pages/faqs.html`)
- **Header:** Identical sticky navbar with **FAQs** marked active.
- **Hero Banner & Live Search (`.faq-hero`):** Centered single-column header (`max-width: 760px`) with badge, `<h1>`, intro copy, and a white `.faq-search-wrap` bar containing `#faq-search-input` and `#faq-search-clear`.
- **Filters & FAQ Accordion (`#faq-list-section`):** Controls row with 5 category pills (`All`, `Booking & Payments`, `Packing & Gear`, `Safety & Guides`, `Cancellations`) on the left, and `Expand All`, `Collapse All`, and `#faq-count` on the right. Below sits a centered single-column `.faq-list` (`max-width: 880px`) of 10 expandable `.faq-item` cards plus an empty-state `#faq-empty` box with `Reset Filters`.
- **Support Callout (`#support-callout`):** Centered `.support-card` (`max-width: 880px`, `1.4fr 1fr` grid) with an amber left accent border, advisor intro text, and buttons linking to `about-contact.html` and `reviews-gallery.html`.
- **Footer:** Shared `.site-footer` with FAQ section shortcuts.

### Page 3: About & Contact (`pages/about-contact.html`)
- **Header:** Identical sticky navbar with **About & Contact** marked active.
- **Hero Banner (`.about-hero`):** Two-column `.about-hero-layout` (`1.35fr 1fr`) with brand story intro and anchor buttons on the left, and 3 stacked `.highlight-box` cards (`Max 12 Travelers`, `Certified Guides`, `Eco-Conscious Routes`) on the right.
- **Our Story & Core Values (`#our-story`):** Two-column `.story-grid` (`1.3fr 1fr`) pairing narrative paragraphs with a `.milestone-card` (`40+` routes, `1,200+` travelers, `98%` satisfaction), followed by a 4-column `.values-grid` (*Safety First*, *Local Partnerships*, *Leave No Trace*, *Welcoming Pacing*).
- **Meet Our Expedition Team (`#team-section`):** Centered section header above a responsive `.team-grid` of 4 `.team-card` profiles with circular initials avatars, roles, region pills, and bios.
- **Get in Touch (`#contact-section`):** Two-column `.contact-grid` (`1fr 1.45fr`) with Basecamp Contact Details (`<aside class="contact-info-card">`, including address, Copy Email button, phone, office hours, and FAQ shortcut box) on the left, and the interactive `#contact-form` / `#contact-success-card` confirmation summary on the right.
- **Footer:** Shared `.site-footer` with About & Contact section shortcuts.

---

## 4. Text-Based Structural Wireframes

### A. Traveler Reviews & Gallery (`pages/reviews-gallery.html`)
```text
+------------------------------------------------------------------------------+
| [NP] North Peak          Home | [Reviews & Gallery] | FAQs | About & Contact |
+------------------------------------------------------------------------------+
| HERO (.page-hero: 1.35fr | 1fr)                                              |
|  [Verified Explorer Stories]                +------------------------------+ |
|  Traveler Reviews & Photo Gallery           |         4.7 / 5 (★★★★★)      | |
|  Intro text...                              |    Average Traveler Rating   | |
|  [Explore Gallery]  [Write a Review]        | [6 Reviews] | [8 Spots]      | |
|                                             +------------------------------+ |
+------------------------------------------------------------------------------+
| DESTINATION PHOTO GALLERY (#gallery)                                         |
|  [All*] [Mountains] [Lakes] [Valleys] [Camping]      Showing 8 of 8 photos   |
|  +------------+  +------------+  +------------+  +------------+              |
|  | [SVG Img]  |  | [SVG Img]  |  | [SVG Img]  |  | [SVG Img]  |   (auto-fill |
|  | Title/Loc  |  | Title/Loc  |  | Title/Loc  |  | Title/Loc  |    4-col)    |
|  +------------+  +------------+  +------------+  +------------+              |
|  (Clicking any card opens #lightbox modal: [Prev] [Image + Caption] [Next])  |
+------------------------------------------------------------------------------+
| WHAT OUR TRAVELERS SAY (#reviews)                                            |
|  [All Ratings*] [5 Stars Only] [4+ Stars]    Sort: [Newest v] (6 reviews)    |
|  +--------------------+  +--------------------+  +--------------------+      |
|  | [AK] Name   ★★★★★  |  | [DB] Name   ★★★★★  |  | [ST] Name   ★★★★☆  |      |
|  | [Dest] [Category]  |  | [Dest] [Category]  |  | [Dest] [Category]  |      |
|  | Review text...     |  | Review text...     |  | Review text...     |      |
|  +--------------------+  +--------------------+  +--------------------+      |
+------------------------------------------------------------------------------+
| SHARE YOUR NORTH PEAK EXPERIENCE (#write-review, max-width: 760px)           |
|  +------------------------------------------------------------------------+  |
|  | [Your Name]                    | [Destination Visited]                 |  |
|  | [Trip Category v]              | [★][★][★][★][★] Select a rating       |  |
|  | [Your Review textarea (full width)                                   ] |  |
|  | [Submit Review]                                                        |  |
|  +------------------------------------------------------------------------+  |
+------------------------------------------------------------------------------+
| FOOTER: [North Peak Bio]  |  [Explore Links]  |  [Page Sections]             |
+------------------------------------------------------------------------------+
```

### B. FAQs (`pages/faqs.html`)
```text
+------------------------------------------------------------------------------+
| [NP] North Peak          Home | Reviews & Gallery | [FAQs] | About & Contact |
+------------------------------------------------------------------------------+
| HERO (.faq-hero: centered max-width 760px)                                   |
|                        [Traveler Support & Trip Prep]                        |
|                          Frequently Asked Questions                          |
|                    Intro text about bookings, gear & safety...               |
|           +----------------------------------------------------+             |
|           | Search by keyword...                       [Clear] |             |
|           +----------------------------------------------------+             |
+------------------------------------------------------------------------------+
| FAQ CONTROLS & ACCORDION (#faq-list-section)                                 |
|  [All*] [Booking] [Packing] [Safety] [Cancellations]                         |
|                                   [Expand All] [Collapse All] (10 questions) |
|  +------------------------------------------------------------------------+  |
|  | [Booking & Payments]  How far in advance should I book...?         [−] |  |
|  |------------------------------------------------------------------------|  |
|  | Expanded answer paragraph...                                           |  |
|  +------------------------------------------------------------------------+  |
|  | [Booking & Payments]  What deposit is required...?                 [+] |  |
|  +------------------------------------------------------------------------+  |
|  | ... (10 total accordion items, max-width: 880px) ...                   |  |
|  +------------------------------------------------------------------------+  |
+------------------------------------------------------------------------------+
| SUPPORT CALLOUT (#support-callout, max-width: 880px, 1.4fr | 1fr)            |
|  +------------------------------------------------------------------------+  |
|  | NEED PERSONALIZED ADVICE?                  | [Contact Our Team]        |  |
|  | Still Have Questions About Your Trip?      | [Read Traveler Reviews]   |  |
|  +------------------------------------------------------------------------+  |
+------------------------------------------------------------------------------+
| FOOTER: [North Peak Bio]  |  [Explore Links]  |  [FAQ Shortcuts]             |
+------------------------------------------------------------------------------+
```

### C. About & Contact (`pages/about-contact.html`)
```text
+------------------------------------------------------------------------------+
| [NP] North Peak          Home | Reviews & Gallery | FAQs | [About & Contact] |
+------------------------------------------------------------------------------+
| HERO (.about-hero: 1.35fr | 1fr)                                             |
|  [Our Story & Traveler Support]             +------------------------------+ |
|  About North Peak & Contact Us              | Max 12 Travelers             | |
|  Mission description...                     | Certified Guides             | |
|  [Our Story]  [Send a Message]              | Eco-Conscious Routes         | |
|                                             +------------------------------+ |
+------------------------------------------------------------------------------+
| OUR STORY & CORE VALUES (#our-story)                                         |
|  WHO WE ARE (1.3fr)                         | MILESTONES (1fr)               |
|  Guided Adventures Rooted in Mountain Care  | [40+ Routes]                   |
|  Narrative paragraphs...                    | [1,200+ Travelers]             |
|                                             | [98% Satisfaction]             |
|  CORE VALUES (.values-grid: 4-col auto-fit)                                  |
|  [01 Safety First] [02 Local Partnerships] [03 Leave No Trace] [04 Pacing]   |
+------------------------------------------------------------------------------+
| MEET OUR EXPEDITION TEAM (#team-section: 4-col auto-fit)                     |
|  +------------+  +------------+  +------------+  +------------+              |
|  | [TM] Name  |  | [NQ] Name  |  | [HR] Name  |  | [ZS] Name  |              |
|  | Role/Region|  | Role/Region|  | Role/Region|  | Role/Region|              |
|  | Short bio  |  | Short bio  |  | Short bio  |  | Short bio  |              |
|  +------------+  +------------+  +------------+  +------------+              |
+------------------------------------------------------------------------------+
| GET IN TOUCH (#contact-section: 1fr | 1.45fr)                                |
|  +-------------------------+  +-------------------------------------------+  |
|  | Basecamp Contact        |  | Send Us a Message (#contact-form)         |  |
|  | Address                 |  | [Full Name]         | [Email Address]     |  |
|  | Email          [Copy]   |  | [Inquiry Topic v]   | [Destination (Opt)] |  |
|  | Phone & Hours           |  | [Message textarea + 0 / 500 counter     ] |  |
|  | [Visit FAQs Page]       |  | [x] Inquiry consent checkbox              |  |
|  +-------------------------+  | [Send Message]                            |  |
|                               | (Replaces with #contact-success-card)     |  |
|                               +-------------------------------------------+  |
+------------------------------------------------------------------------------+
| FOOTER: [North Peak Bio]  |  [Explore Links]  |  [Page Sections]             |
+------------------------------------------------------------------------------+
```

---

## 5. Responsive Mobile Layout Descriptions

Across all three pages, responsiveness combines fluid CSS Grid (`auto-fill` / `auto-fit` with `minmax`), fluid `clamp()` heading sizes, and targeted `@media` breakpoints:

1. **Tablet & Medium Screens (`<= 900px` and `<= 860px`):**
   - `css/about-contact.css` (`@media (max-width: 900px)`): Collapses `.about-hero-layout`, `.story-grid`, and `.contact-grid` from two columns into a single stacked vertical column so the hero highlights, milestone card, and contact info panel stack cleanly above the contact form.
   - `css/reviews-gallery.css` (`@media (max-width: 860px)`): Collapses `.hero-layout` into one column so `.stats-card` sits cleanly underneath the hero title and buttons.

2. **Mobile Navigation & Footer (`<= 768px`, `css/style.css` & `css/faqs.css`):**
   - Reveals `#nav-toggle` (`☰`) in the navbar and hides horizontal `#nav-links` until toggled open (`.nav-links.open`), displaying full-width vertical menu links.
   - Collapses `.footer-grid` from 3 columns (`2fr 1fr 1fr`) into a single stacked column.
   - In `css/faqs.css`, stacks `.support-card` into 1 column with side-by-side wrapping action buttons.

3. **Small Mobile Screens (`<= 640px`, `<= 600px`, `<= 520px`):**
   - `css/reviews-gallery.css` (`@media (max-width: 640px)`) & `css/about-contact.css` (`@media (max-width: 600px)`): Converts the two-column `.form-grid` in both the Review Form and Contact Form into single-column inputs and reduces `.form-card` / `.contact-info-card` / `.contact-form-card` padding to `1.35rem`.
   - `css/faqs.css` (`@media (max-width: 520px)`): Reduces padding on `.faq-question` and `.faq-answer` for narrow screens and stacks `.faq-search-wrap` vertically so the search input and `Clear` button remain easy to tap.
