# North Peak

**North Peak** is a first-semester Software Engineering university web development project built as a multi-page mountain and nature travel website.

## Theme & Purpose

- **Theme:** Mountain, valley, alpine lake, and camping adventures across northern highland destinations (such as Hunza, Skardu, Swat, and Karakoram routes), styled with a shared alpine slate-teal (`#0d252e`, `#143642`), forest green (`#1b4332`), and warm amber (`#e07a2b`) palette.
- **Purpose:** Help travelers explore scenic destinations through photo galleries and traveler reviews, prepare for expeditions with searchable FAQs, learn about the North Peak mission and guide team, and submit travel inquiries through a responsive, accessible front-end experience.

---

## Live Website Link

- **Live URL:** `[Placeholder: Add deployed live website URL here]`

## Google Feedback Form Link

- **Feedback Form:** `[Placeholder: Add Google Feedback Form URL here]`

---

## Implemented Features

*(Covers the currently implemented pages in this repository. All forms and storage run strictly in the browser—the contact form displays an on-page confirmation summary and does not send real emails, and submitted traveler reviews are saved locally in `localStorage`.)*

| Feature | Category | Page | Member |
| :--- | :--- | :--- | :--- |
| 8-photo SVG destination gallery cards with titles, regions & category tags | Data & Display | Traveler Reviews & Gallery | Member 5 |
| Gallery category filter pills (`All`, `Mountains`, `Lakes`, `Valleys`, `Camping`) & live photo count | Interaction | Traveler Reviews & Gallery | Member 5 |
| Lightbox photo modal with Previous, Next, Close, backdrop-click & keyboard (`Escape`, arrows) | Interaction | Traveler Reviews & Gallery | Member 5 |
| Traveler review cards with initials avatars, dates, destination/category pills & 5-star ratings | Data & Display | Traveler Reviews & Gallery | Member 5 |
| Review rating filters (`All Ratings`, `5 Stars Only`, `4+ Stars`) & sort (`Newest First`, `Highest Rated`) | Interaction | Traveler Reviews & Gallery | Member 5 |
| Interactive "Share Your North Peak Experience" review form with 1–5 star picker & validation | Forms & Input | Traveler Reviews & Gallery | Member 5 |
| Dynamic average rating (`#avg-rating`) & total review count (`#total-reviews`) recalculation | Logic & Calculation | Traveler Reviews & Gallery | Member 5 |
| Browser persistence of user-submitted reviews using `localStorage` (`northPeakUserReviews`) | State & Memory | Traveler Reviews & Gallery | Member 5 |
| Responsive gallery/review grids & ARIA dialog/live-region support | Responsive & Accessible | Traveler Reviews & Gallery | Member 5 |
| 10 categorized FAQ items (`Booking & Payments`, `Packing & Gear`, `Safety & Guides`, `Cancellations`) & support callout | Data & Display | FAQs | Member 5 |
| Live keyword search bar with `Clear` button & empty-state `Reset Filters` button | Forms & Input | FAQs | Member 5 |
| Accordion expand/collapse toggles, category filter pills, `Expand All` / `Collapse All` & live count | Interaction | FAQs | Member 5 |
| Accessible accordion triggers (`aria-expanded`, `aria-controls`), `.sr-only` label & mobile layout | Responsive & Accessible | FAQs | Member 5 |
| Brand story, milestone stats (`40+` routes, `1,200+` travelers, `98%` score), 4 core values & 4-member team grid | Data & Display | About & Contact | Member 5 |
| Validated contact inquiry form (name, email regex, topic, optional destination, message & consent) | Forms & Input | About & Contact | Member 5 |
| One-click email copy button (Clipboard API + fallback), live `0 / 500` character counter & form reset | Interaction | About & Contact | Member 5 |
| Dynamic "Inquiry Received" confirmation summary card (front-end simulation; no email server) | State & Memory | About & Contact | Member 5 |
| Semantic landmarks (`<address>`, `<dl>`), `aria-live` errors & responsive stacked layouts | Responsive & Accessible | About & Contact | Member 5 |
| Sticky navigation bar, mobile hamburger menu toggle (`#nav-toggle`) & consistent footer | Responsive & Accessible | All Implemented Pages | Member 5 |

---

## Team Contributions

| Member | Role / Assigned Pages | Contributions (Verified) |
| :--- | :--- | :--- |
| Member 1 | `[Placeholder: Add Member 1 assigned pages]` | `[Placeholder: Add Member 1 verified contributions — not yet present in repository]` |
| Member 2 | `[Placeholder: Add Member 2 assigned pages]` | `[Placeholder: Add Member 2 verified contributions — not yet present in repository]` |
| Member 3 | `[Placeholder: Add Member 3 assigned pages]` | `[Placeholder: Add Member 3 verified contributions — not yet present in repository]` |
| Member 4 | `[Placeholder: Add Member 4 assigned pages]` | `[Placeholder: Add Member 4 verified contributions — not yet present in repository]` |
| Member 5 | Traveler Reviews & Gallery, FAQs, About & Contact | Built `pages/reviews-gallery.html`, `pages/faqs.html`, and `pages/about-contact.html` along with their CSS (`css/reviews-gallery.css`, `css/faqs.css`, `css/about-contact.css`) and JS (`js/reviews-gallery.js`, `js/faqs.js`, `js/about-contact.js`), shared base layout (`css/style.css`, `js/main.js`), 8 gallery SVG illustrations (`images/gallery/*.svg`), and project documentation (`docs/project-notes.md`, `docs/sitemap-and-wireframes.md`). |

*(Note: `index.html` at the repository root is currently an empty placeholder reserved for the team's Home page.)*

---

## Technologies Used

- **HTML5:** Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<figure>`, `<figcaption>`, `<address>`, `<footer>`), accessible forms, and ARIA attributes.
- **CSS3:** Shared CSS custom properties (`:root` variables in `css/style.css`), Flexbox, CSS Grid (`auto-fill` / `auto-fit`), `clamp()` fluid typography, hover/focus transitions, and `@media` responsive breakpoints (`900px`, `860px`, `768px`, `640px`, `600px`, `520px`).
- **Vanilla JavaScript (ES6+):** Modular scripts without external libraries or frameworks, using DOM manipulation (`textContent` for safe rendering), event listeners, client-side validation, `navigator.clipboard`, and browser `localStorage`.
- **Local SVG Assets:** Eight custom vector illustrations stored in `images/gallery/` for reliable offline display.

---

## Project Structure & Documentation

```text
North-peak/
├── index.html                      (Empty placeholder for Home page)
├── README.md
├── pages/
│   ├── reviews-gallery.html
│   ├── faqs.html
│   └── about-contact.html
├── css/
│   ├── style.css
│   ├── reviews-gallery.css
│   ├── faqs.css
│   └── about-contact.css
├── js/
│   ├── main.js
│   ├── reviews-gallery.js
│   ├── faqs.js
│   └── about-contact.js
├── images/
│   ├── avatars/
│   ├── gallery/                    (8 SVG destination images)
│   └── ui/
└── docs/
    ├── project-notes.md
    └── sitemap-and-wireframes.md
```

- Detailed technical notes: [`docs/project-notes.md`](docs/project-notes.md)
- Sitemap & text-based wireframes: [`docs/sitemap-and-wireframes.md`](docs/sitemap-and-wireframes.md)

## How to Run Locally

1. Clone or open the `North-peak` folder in VS Code.
2. Open `pages/reviews-gallery.html`, `pages/faqs.html`, or `pages/about-contact.html` directly in a browser (or launch with the VS Code **Live Server** extension).
