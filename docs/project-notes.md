# North Peak — Project Notes

## 1. Project Title & Purpose
- **Project Title:** North Peak
- **Project Type:** First-semester Software Engineering university web development project (static front-end travel website)
- **Purpose:** North Peak is a mountain and nature travel website designed to help travelers explore scenic northern destinations, read verified traveler stories, prepare for guided trips with clear answers to common questions, learn about the expedition team, and submit travel inquiries through a responsive, interactive web interface.

---

## 2. Website Theme & Target Audience
- **Website Theme:** Mountain, valley, alpine lake, and camping tourism across northern highland regions (such as Hunza, Skardu, Swat, and Karakoram routes). The visual identity uses a consistent alpine palette defined in `css/style.css`:
  - Deep Slate / Teal (`#0d252e` and `#143642`) for headers, footers, and headings
  - Forest Green (`#1b4332`) for secondary alpine accents
  - Warm Amber (`#e07a2b` and `#f59e0b`) for primary buttons, active states, and star ratings
  - Crisp Light Background (`#f6f8fa`) and White Cards (`#ffffff`) for readability
- **Target Audience:**
  - First-time trekkers and beginner hikers looking for clear difficulty guidance, safety information, and packing advice
  - Nature photographers, campers, and adventure travelers exploring mountain, lake, and valley routes
  - Small groups and students interested in guided, eco-conscious mountain expeditions

---

## 3. Technologies Used
All implemented pages are built strictly with core front-end web technologies (no external frameworks or CSS/JS libraries):
- **HTML5:** Semantic structure (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<figure>`, `<figcaption>`, `<address>`, `<footer>`) and accessibility attributes (`aria-label`, `aria-expanded`, `aria-controls`, `aria-current="page"`, `aria-live="polite"`, `role="dialog"`, `aria-modal="true"`).
- **CSS3:** Shared CSS custom properties (`:root` variables in `css/style.css`), Flexbox, CSS Grid (`auto-fill` / `auto-fit` responsive grids), `clamp()` fluid typography, hover/focus transitions, and responsive `@media` queries.
- **Vanilla JavaScript (ES6+):** Modular page scripts using `DOMContentLoaded`, DOM element creation with `textContent` (avoiding raw HTML injection for user-entered text), event listeners, `localStorage` persistence for submitted traveler reviews, and clipboard/form validation APIs.
- **Local SVG Assets:** Eight custom vector landscape illustrations stored in `images/gallery/` (`alpine-summit.svg`, `glacier-ridge.svg`, `emerald-lake.svg`, `mirror-fjord.svg`, `pine-valley.svg`, `golden-gorge.svg`, `starlight-camp.svg`, `meadow-camp.svg`) so the gallery loads reliably offline.

---

## 4. Website Pages & Main Features

### Implemented Pages (Member 5 Scope)
1. **Traveler Reviews & Gallery (`pages/reviews-gallery.html`)**
   - **Hero & Live Rating Summary:** Introduces traveler stories and displays live summary statistics (average rating out of 5, star display, total review count, and 8 featured spots).
   - **Destination Photo Gallery:** Displays 8 scenic SVG photo cards across four categories (`Mountains`, `Lakes`, `Valleys`, `Camping`) with destination titles and regions.
   - **Traveler Reviews Section:** Starts with 6 sample traveler reviews showing reviewer initials avatar, name, date, 1–5 star rating, destination pill, category pill, and review text.
   - **Share Your Experience Form:** Allows visitors to submit a new review with their name, destination, trip category, interactive 1–5 star rating, and review comment.

2. **FAQs (`pages/faqs.html`)**
   - **Hero Banner & Search Bar:** Introduces traveler support and provides a keyword search input with a `Clear` button.
   - **Category Filters & Bulk Controls:** Filters 10 pre-written FAQs across `Booking & Payments`, `Packing & Gear`, `Safety & Guides`, and `Cancellations`, paired with `Expand All`, `Collapse All`, and a live question counter.
   - **Support Callout Card:** Directs visitors who still have questions to `pages/about-contact.html` or `pages/reviews-gallery.html`.

3. **About & Contact (`pages/about-contact.html`)**
   - **Hero & Brand Highlights:** Presents North Peak's small-group travel philosophy (`Max 12 Travelers`, `Certified Guides`, `Eco-Conscious Routes`).
   - **Our Story, Milestones & Core Values:** Explains the brand mission alongside milestone highlights (`40+` routes, `1,200+` travelers guided, `98%` satisfaction) and 4 core values (`Safety First`, `Local Partnerships`, `Leave No Trace`, `Welcoming Pacing`).
   - **Meet Our Expedition Team:** Profiles 4 team members (`Tariq Mahmood`, `Nadia Qureshi`, `Hamza Raza`, `Zoya Siddiqui`) with initials avatars, roles, regions, and bios.
   - **Basecamp Contact Details & Inquiry Form:** Displays office address, email (`hello@northpeaktravel.example`), phone (`+92 51 555 0148`), office hours, a FAQ shortcut link, and a structured contact form.

### Shared Site Infrastructure & Other Files
- **Shared Navigation & Footer (`css/style.css`, `js/main.js`):** Consistent sticky header with `NP` brand mark, navigation links (`Home`, `Reviews & Gallery`, `FAQs`, `About & Contact`), mobile hamburger toggle, and consistent multi-column footer with automatic copyright year.
- **Team Placeholder (`index.html`):** Currently an empty placeholder file reserved for the team's homepage.

---

## 5. Interactive Features Implemented

### Global (`js/main.js`)
- Mobile hamburger menu toggle (`#nav-toggle`) that opens/closes `#nav-links`, updates `aria-expanded`, closes automatically when a link is clicked or when pressing `Escape`, and keeps the footer copyright year current.

### Traveler Reviews & Gallery (`js/reviews-gallery.js`)
- **Gallery Category Filtering:** Clicking `All`, `Mountains`, `Lakes`, `Valleys`, or `Camping` dynamically filters the 8 gallery cards and updates the visible photo counter (`Showing X of 8 photos`).
- **Lightbox Modal Preview:** Clicking any visible photo card (or pressing `Enter` / `Space` on a focused card) opens a modal showing the enlarged image, category/location metadata, title, and description, with **Previous**, **Next**, **Close**, backdrop-click, and keyboard (`Escape`, `ArrowLeft`, `ArrowRight`) navigation.
- **Review Filtering & Sorting:** Filters reviews by `All Ratings`, `5 Stars Only`, or `4+ Stars`, and sorts by `Newest First` or `Highest Rated`.
- **Interactive Review Form & Local Persistence:** Interactive 1–5 star rating picker buttons, client-side validation (name >= 2 chars, destination >= 3 chars, rating 1–5, comment >= 15 chars), instant insertion of new review cards, automatic recalculation of the hero average rating and total review count, and browser-local saving via `localStorage` (`northPeakUserReviews`). *(Note: Reviews are stored locally in the visitor's browser only; there is no backend server.)*

### FAQs (`js/faqs.js`)
- **Accordion Expand/Collapse:** Clicking any question toggles its answer panel, updates `aria-expanded`, and switches the `+` / `−` indicator (with the first FAQ opened by default).
- **Combined Search & Category Filtering:** Live keyword search across question and answer text combined with category pills, live count updates, a `Clear` search button, and an empty-state `Reset Filters` button.
- **Bulk Controls:** `Expand All` and `Collapse All` buttons act on all currently visible FAQ items.

### About & Contact (`js/about-contact.js`)
- **Copy Email Button:** Copies `hello@northpeaktravel.example` to the clipboard using `navigator.clipboard.writeText` (with a `document.execCommand("copy")` fallback for local `file://` testing) and displays confirmation status.
- **Live Message Character Counter:** Displays remaining/used characters up to `500` in `#contact-message` (`0 / 500`).
- **Client-Side Form Validation & On-Page Confirmation:** Validates full name (>= 2 chars), email format, inquiry topic selection, message length (>= 15 chars), and consent checkbox, clearing errors as the user corrects fields. On valid submission, it hides the form and displays an on-page **Inquiry Received** summary card with a **Send Another Message** reset button. *(Note: This is a front-end simulation only—the contact form does not send real emails or submit data to a backend server.)*

---

## 6. Responsive Design Details
- **Mobile-First & Fluid Techniques:**
  - Viewport meta tag (`width=device-width, initial-scale=1.0`) on all three pages
  - Centered `.container` (`max-width: 1160px`) with horizontal padding
  - Fluid typography via CSS `clamp()` for hero and section headings
  - Responsive CSS Grid layouts using `repeat(auto-fill, minmax(...))` and `repeat(auto-fit, minmax(...))` so gallery cards, review cards, value cards, and team cards wrap naturally without horizontal overflow
- **Media Query Breakpoints Implemented:**
  - `max-width: 900px` (`css/about-contact.css`): Stacks the hero layout, Our Story & Milestones grid, and Contact info/form grid into a single column.
  - `max-width: 860px` (`css/reviews-gallery.css`): Stacks the hero intro and live stats card into one column.
  - `max-width: 768px` (`css/style.css`, `css/faqs.css`): Activates the mobile hamburger menu button, switches navbar links into a full-width vertical dropdown, stacks footer columns, and converts the FAQ support callout into a single column.
  - `max-width: 640px` (`css/reviews-gallery.css`) & `max-width: 600px` (`css/about-contact.css`): Stacks two-column form grids into single-column inputs and reduces card padding for smaller screens.
  - `max-width: 520px` (`css/faqs.css`): Tightens FAQ accordion padding and stacks the search input and Clear button cleanly on narrow phones.

---

## 7. Contribution — Member 5
As **Member 5**, I am responsible for designing, structuring, styling, and scripting three core pages along with the shared base layout and local gallery assets:

| Area | Files Created / Maintained | Key Contributions |
| :--- | :--- | :--- |
| **Shared Base & Navigation** | `css/style.css`, `js/main.js` | Shared North Peak color system, typography, sticky responsive navbar, mobile menu toggle, reusable buttons, and footer. |
| **Page 1: Traveler Reviews & Gallery** | `pages/reviews-gallery.html`, `css/reviews-gallery.css`, `js/reviews-gallery.js`, `images/gallery/*.svg` | 8-photo SVG gallery with category filters and keyboard-accessible lightbox modal; dynamic review cards, rating/sort controls, live rating summary, and validated review form with `localStorage` persistence. |
| **Page 2: FAQs** | `pages/faqs.html`, `css/faqs.css`, `js/faqs.js` | 10-item categorized FAQ accordion, live keyword search + category filtering, `Expand All` / `Collapse All` controls, empty-state reset, and support callout. |
| **Page 3: About & Contact** | `pages/about-contact.html`, `css/about-contact.css`, `js/about-contact.js` | Brand story, milestones, 4 core values, 4-member expedition team grid, contact details with copy-email button, and validated inquiry form with character counter and on-page confirmation summary. |
| **Documentation** | `docs/project-notes.md` | Complete technical and feature summary of the North Peak project and Member 5 deliverables. |
