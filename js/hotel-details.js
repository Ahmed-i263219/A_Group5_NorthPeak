// NorthPeak Tours — Hotel Details, Interactive Gallery Lightbox, Room Selection & Booking

const HOTELS = [
  {
    id: "hunza-karimabad-lodge",
    hotelNumber: "Hotel #1",
    name: "Karimabad Heritage Lodge",
    destination: "hunza",
    destinationLabel: "Hunza Valley",
    location: "Karimabad, Hunza Valley • 2,438m",
    pricePerNight: 18000,
    rating: 4.8,
    starsDisplay: "★★★★",
    reviewsCount: 120,
    image: "khunjerab-pass.png",
    summary:
      "Stone-and-timber valley lodge overlooking Rakaposhi Peak, minutes from Baltit Fort and Karimabad Bazaar.",
    amenities: ["Free Wifi", "Breakfast Included", "Free-Parking"],
    accessNote: "All-season paved KKH access",
    coords: "36.3167° N, 74.6500° E",
    elevation: "2,438m",
    landmarks: "1.2 km from Baltit Fort • 450 m from Karimabad Main Bazaar",
    svgLandmark: "Baltit Fort Ridge",
    gallery: [
      { src: "khunjerab-pass.png", caption: "Main exterior & Karakoram mountain approach" },
      { src: "deosai.png", caption: "Morning terrace facing Rakaposhi & Ultar Sar" },
      { src: "saif-ul-malook.png", caption: "Heated stone lounge and alpine courtyard" },
      { src: "kalam.png", caption: "Timber-paneled guest suite with valley balcony" }
    ],
    reviewsList: [
      {
        quote: "Great view of Rakaposhi peak",
        author: "By xyz",
        date: "1st March, 2025",
        featured: true
      },
      {
        quote: "Warm rooms even at night, super helpful staff, and fresh Hunza apricot breakfast.",
        author: "By Sana Mir",
        date: "18th February, 2025",
        featured: false
      },
      {
        quote: "Easy parking right off the Karimabad link road and walkable to Baltit Fort.",
        author: "By Usman Tariq",
        date: "29th January, 2025",
        featured: false
      }
    ]
  },
  {
    id: "naltar-pine-chalets",
    hotelNumber: "Hotel #2",
    name: "Naltar Pine Chalets",
    destination: "naltar",
    destinationLabel: "Naltar Valley",
    location: "Naltar Bala, Gilgit • 2,950m",
    pricePerNight: 9500,
    rating: 4.6,
    starsDisplay: "★★★★",
    reviewsCount: 84,
    image: "kumrat.png",
    summary:
      "Cozy cedar cabins nestled inside Naltar's alpine forest with guided access to Bashkiri & Satrangi Lakes.",
    amenities: ["Free Wifi", "Breakfast Included", "Free-Parking"],
    accessNote: "Best May–Oct • 4x4 jeep transfer from Nomal",
    coords: "36.1614° N, 74.1819° E",
    elevation: "2,950m",
    landmarks: "2.5 km from Naltar Chairlift • 8 km from Satrangi Lake trail",
    svgLandmark: "Satrangi Pine Trail",
    gallery: [
      { src: "kumrat.png", caption: "Cedar chalets framed by Naltar pine forest" },
      { src: "kalam.png", caption: "River-pine trail leading to Satrangi Lake" },
      { src: "deosai.png", caption: "High-altitude meadow panorama above Naltar Bala" },
      { src: "swat.png", caption: "Evening bonfire lawn and wooden chalet porch" }
    ],
    reviewsList: [
      {
        quote: "Waking up inside tall pine trees with hot chai on the wooden porch was unforgettable.",
        author: "By Bilal Ahmed",
        date: "14th October, 2024",
        featured: true
      },
      {
        quote: "They arranged our 4x4 jeep from Nomal seamlessly and packed early breakfast for the lakes.",
        author: "By Hira Salman",
        date: "2nd September, 2024",
        featured: false
      },
      {
        quote: "Clean timber cabins with wood stoves that kept our family warm all evening.",
        author: "By Zainab Raza",
        date: "19th August, 2024",
        featured: false
      }
    ]
  },
  {
    id: "duikar-horizon-hotel",
    hotelNumber: "Hotel #3",
    name: "Duikar Horizon Ridge Hotel",
    destination: "duikar",
    destinationLabel: "Duikar (Eagle's Nest)",
    location: "Duikar (Eagle's Nest), Hunza • 2,850m",
    pricePerNight: 22000,
    rating: 4.9,
    starsDisplay: "★★★★★",
    reviewsCount: 148,
    image: "deosai.png",
    summary:
      "Panoramic high-ridge stay perched above Hunza Valley with 360-degree sunrise views of Ultar Sar and Ladyfinger.",
    amenities: ["Free Wifi", "Breakfast Included", "Free-Parking"],
    accessNote: "Mountain climb road • snow chains in Jan–Feb",
    coords: "36.3228° N, 74.6805° E",
    elevation: "2,850m",
    landmarks: "300 m from Eagle's Nest Viewpoint • 15 min drive above Karimabad",
    svgLandmark: "Eagle's Nest Crest",
    gallery: [
      { src: "deosai.png", caption: "360-degree ridge overlooking Hunza Valley floor" },
      { src: "khunjerab-pass.png", caption: "Golden-hour snow peaks from the sunrise deck" },
      { src: "saif-ul-malook.png", caption: "Panoramic corner suite with floor-to-ceiling glass" },
      { src: "kumrat.png", caption: "Mountain dining terrace with solar backup" }
    ],
    reviewsList: [
      {
        quote: "Best sunrise view in all of Hunza — Ladyfinger and Rakaposhi glowed right outside our window.",
        author: "By Omar Farooq",
        date: "22nd February, 2025",
        featured: true
      },
      {
        quote: "Central heating worked all night and the viewpoint is literally a two-minute walk.",
        author: "By Mahnoor Khan",
        date: "10th January, 2025",
        featured: false
      },
      {
        quote: "Quiet ridge away from bazaar traffic with reliable backup power and Wi-Fi.",
        author: "By Danish Ali",
        date: "5th December, 2024",
        featured: false
      }
    ]
  },
  {
    id: "skardu-kachura-resort",
    hotelNumber: "Hotel #4",
    name: "Kachura Lakeside Pavilion",
    destination: "skardu",
    destinationLabel: "Skardu & Kachura",
    location: "Upper Kachura, Skardu • 2,500m",
    pricePerNight: 24500,
    rating: 4.9,
    starsDisplay: "★★★★★",
    reviewsCount: 112,
    image: "saif-ul-malook.png",
    summary:
      "Tranquil apricot-orchard suites steps from Upper Kachura Lake with private family dining and Skardu airport transfers.",
    amenities: ["Free Wifi", "Breakfast Included", "Free-Parking"],
    accessNote: "All-season paved Skardu Highway access",
    coords: "35.4481° N, 75.4467° E",
    elevation: "2,500m",
    landmarks: "250 m from Upper Kachura Lake • 25 min from Skardu Airport",
    svgLandmark: "Upper Kachura Lake",
    gallery: [
      { src: "saif-ul-malook.png", caption: "Turquoise alpine lake steps from the pavilion" },
      { src: "deosai.png", caption: "Deosai gateway excursion & orchard grounds" },
      { src: "khunjerab-pass.png", caption: "Baltistan stone architecture & veranda" },
      { src: "kalam.png", caption: "Private family lawn shaded by apricot trees" }
    ],
    reviewsList: [
      {
        quote: "Peaceful orchard atmosphere right beside Upper Kachura Lake with attentive hosts.",
        author: "By Saad Qureshi",
        date: "11th February, 2025",
        featured: true
      },
      {
        quote: "Airport pickup was punctual and the family suite easily accommodated six of us.",
        author: "By Nadia Javed",
        date: "16th November, 2024",
        featured: false
      },
      {
        quote: "Cleanest lakeside property in Skardu with fresh trout dinners on request.",
        author: "By Kamran Sheikh",
        date: "3rd October, 2024",
        featured: false
      }
    ]
  },
  {
    id: "kalam-ushu-inn",
    hotelNumber: "Hotel #5",
    name: "Ushu Forest Riverside Inn",
    destination: "kalam",
    destinationLabel: "Kalam, Swat",
    location: "Ushu Road, Kalam, Swat • 2,000m",
    pricePerNight: 12500,
    rating: 4.7,
    starsDisplay: "★★★★",
    reviewsCount: 96,
    image: "kalam.png",
    summary:
      "Family-friendly riverside property along the Swat River offering heated rooms, trout dinners, and Mahodand jeep desks.",
    amenities: ["Free Wifi", "Breakfast Included", "Free-Parking"],
    accessNote: "Sedan-friendly road to Kalam Bazaar",
    coords: "35.4902° N, 72.5796° E",
    elevation: "2,000m",
    landmarks: "1.8 km from Kalam Bazaar • Direct Swat River bank access",
    svgLandmark: "Ushu River Bend",
    gallery: [
      { src: "kalam.png", caption: "Swat River frontage along Ushu Forest Road" },
      { src: "swat.png", caption: "Lush valley corridor and mountain backdrop" },
      { src: "kumrat.png", caption: "Heated river-facing rooms & timber balconies" },
      { src: "saif-ul-malook.png", caption: "Day-trip route toward Mahodand Lake" }
    ],
    reviewsList: [
      {
        quote: "Loved falling asleep to the sound of the Swat River right below our balcony.",
        author: "By Ayesha Siddiqui",
        date: "27th January, 2025",
        featured: true
      },
      {
        quote: "Sedan parking inside the gated courtyard gave us complete peace of mind.",
        author: "By Fahad Mansoor",
        date: "14th December, 2024",
        featured: false
      },
      {
        quote: "Generous breakfast and quick Mahodand jeep coordination at fair rates.",
        author: "By Mariam Noor",
        date: "21st September, 2024",
        featured: false
      }
    ]
  },
  {
    id: "naran-kunhar-lodge",
    hotelNumber: "Hotel #6",
    name: "Kunhar Alpine Lodge",
    destination: "naran",
    destinationLabel: "Naran, Kaghan",
    location: "Riverfront Bypass, Naran • 2,409m",
    pricePerNight: 14000,
    rating: 4.5,
    starsDisplay: "★★★★",
    reviewsCount: 73,
    image: "swat.png",
    summary:
      "Spacious basecamp stay near Kunhar River designed for families heading to Saif-ul-Malook Lake and Babusar Top.",
    amenities: ["Free Wifi", "Breakfast Included", "Free-Parking"],
    accessNote: "Peak access May–Oct (Babusar seasonal closure)",
    coords: "34.9093° N, 73.6507° E",
    elevation: "2,409m",
    landmarks: "900 m from Naran Bazaar • 20 min jeep climb to Saif-ul-Malook",
    svgLandmark: "Kunhar Bypass",
    gallery: [
      { src: "swat.png", caption: "Kunhar valley setting near riverfront bypass" },
      { src: "saif-ul-malook.png", caption: "Morning excursion access to Saif-ul-Malook" },
      { src: "kalam.png", caption: "Spacious family rooms & mountain lawn" },
      { src: "deosai.png", caption: "Scenic Babusar Top day-drive corridor" }
    ],
    reviewsList: [
      {
        quote: "Ideal family stopover before heading up to Saif-ul-Malook early in the morning.",
        author: "By Tariq Mehmood",
        date: "12th October, 2024",
        featured: true
      },
      {
        quote: "24/7 hot water and quiet bypass location away from main bazaar horns.",
        author: "By Rabia Aslam",
        date: "8th September, 2024",
        featured: false
      },
      {
        quote: "Large rooms for groups and ample free parking for Coasters and SUVs.",
        author: "By Hassan Raza",
        date: "24th July, 2024",
        featured: false
      }
    ]
  }
];

const SAVED_STORAGE_KEY = "northpeak_saved_stays_v1";
const BOOKINGS_STORAGE_KEY = "northpeak_stay_bookings_v1";

// URL Query Params
const urlParams = new URLSearchParams(window.location.search);
const requestedId = urlParams.get("id");
const currentHotel = HOTELS.find((h) => h.id === requestedId) || HOTELS[0];

// Build 3 standard room tiers for the active hotel
// For Hotel #1 (pricePerNight = 18000): Rs 18,000 / Rs 26,000 / Rs 34,000
const ROOM_OPTIONS = [
  {
    id: "standard-room",
    name: "Standard room",
    capacity: 2,
    capacityLabel: "2 guests",
    price: currentHotel.pricePerNight,
    perks: "Queen bed • Valley window • Complimentary breakfast"
  },
  {
    id: "deluxe-room",
    name: "Deluxe room",
    capacity: 4,
    capacityLabel: "4 guests",
    price: currentHotel.pricePerNight + 8000,
    perks: "Twin double beds • Private mountain balcony • Heater"
  },
  {
    id: "family-suite",
    name: "Family suite",
    capacity: 6,
    capacityLabel: "6 guests",
    price: currentHotel.pricePerNight + 16000,
    perks: "2 connecting bedrooms • Lounge seating • Priority parking"
  }
];

let selectedRoomIndex = 0;
let activeGalleryIndex = 0;
let reviewsExpanded = false;

// DOM References
const navToggleBtn = document.getElementById("nav-toggle-btn");
const navMenu = document.getElementById("nav-menu");

const openSavedModalBtn = document.getElementById("open-saved-modal");
const closeSavedModalBtn = document.getElementById("close-saved-modal");
const savedModal = document.getElementById("saved-trips-modal");
const savedTripsList = document.getElementById("saved-trips-list");
const savedCountBadge = document.getElementById("saved-count-badge");

const saveStayBtn = document.getElementById("save-stay-btn");
const saveStayIcon = document.getElementById("save-stay-icon");
const saveStayText = document.getElementById("save-stay-text");

const heroGalleryImage = document.getElementById("hero-gallery-image");
const galleryCountPill = document.getElementById("gallery-count-pill");
const galleryThumbs = document.getElementById("gallery-thumbs");
const openGalleryBtn = document.getElementById("open-gallery-btn");

const lightboxModal = document.getElementById("gallery-lightbox-modal");
const closeLightboxBtn = document.getElementById("close-lightbox-modal");
const lightboxTitle = document.getElementById("lightbox-title");
const lightboxMainImg = document.getElementById("lightbox-main-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxCounter = document.getElementById("lightbox-counter");
const lightboxThumbs = document.getElementById("lightbox-thumbs");
const lightboxPrevBtn = document.getElementById("lightbox-prev-btn");
const lightboxNextBtn = document.getElementById("lightbox-next-btn");

const roomOptionsTbody = document.getElementById("room-options-tbody");
const previewRoomName = document.getElementById("preview-room-name");
const previewRoomPrice = document.getElementById("preview-room-price");
const bookingStatusNote = document.getElementById("booking-status-note");

const openBookingModalBtn = document.getElementById("open-booking-modal-btn");
const bookingModal = document.getElementById("booking-modal");
const closeBookingModalBtn = document.getElementById("close-booking-modal");
const cancelBookingBtn = document.getElementById("cancel-booking-btn");
const bookingForm = document.getElementById("stay-booking-form");
const bookingRoomSelect = document.getElementById("booking-room-select");
const bookingCheckinInput = document.getElementById("booking-checkin");
const bookingCheckoutInput = document.getElementById("booking-checkout");
const bookingGuestsInput = document.getElementById("booking-guests");
const bookingGuestNameInput = document.getElementById("booking-guest-name");
const bookingGuestPhoneInput = document.getElementById("booking-guest-phone");
const bookingBreakdownTitle = document.getElementById("booking-breakdown-title");
const bookingBreakdownDetail = document.getElementById("booking-breakdown-detail");
const bookingTotalPkr = document.getElementById("booking-total-pkr");
const bookingFormFeedback = document.getElementById("booking-form-feedback");
const bookingConfirmationView = document.getElementById("booking-confirmation-view");
const confirmBookingIdEl = document.getElementById("confirm-booking-id");
const confirmBookingSummary = document.getElementById("confirm-booking-summary");
const bookAnotherBtn = document.getElementById("book-another-btn");
const doneBookingBtn = document.getElementById("done-booking-btn");

const featuredReviewBox = document.getElementById("featured-review-box");
const extraReviewsList = document.getElementById("extra-reviews-list");
const toggleReviewsBtn = document.getElementById("toggle-reviews-btn");

const mapPinMarker = document.getElementById("map-pin-marker");
const mapCoordsLine = document.getElementById("map-coords-line");
const copyCoordsBtn = document.getElementById("copy-coords-btn");

const recentBookingsSection = document.getElementById("recent-bookings-section");
const recentBookingsList = document.getElementById("recent-bookings-list");
const clearBookingsBtn = document.getElementById("clear-bookings-btn");

function formatPKR(amount) {
  return `Rs ${Number(amount).toLocaleString("en-PK")}`;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function toISODate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function addDays(date, days) {
  const copy = new Date(date.getTime());
  copy.setDate(copy.getDate() + days);
  return copy;
}

// Saved Stays Helpers (Synced with stays.js)
function getSavedStayIds() {
  try {
    const raw = localStorage.getItem(SAVED_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function setSavedStayIds(ids) {
  try {
    localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage quota errors
  }
}

function updateSavedUI() {
  const savedIds = getSavedStayIds();
  savedCountBadge.textContent = String(savedIds.length);

  const isSaved = savedIds.includes(currentHotel.id);
  saveStayBtn.classList.toggle("is-saved", isSaved);
  saveStayIcon.innerHTML = isSaved ? "&#9829;" : "&#9825;";
  saveStayText.textContent = isSaved ? "Saved" : "Save Stay";
}

function toggleSaveStay(hotelId) {
  const savedIds = getSavedStayIds();
  const index = savedIds.indexOf(hotelId);
  if (index >= 0) {
    savedIds.splice(index, 1);
  } else {
    savedIds.push(hotelId);
  }
  setSavedStayIds(savedIds);
  updateSavedUI();
  if (savedModal.classList.contains("is-open")) {
    renderSavedModal();
  }
}

function renderSavedModal() {
  const savedIds = getSavedStayIds();
  if (savedIds.length === 0) {
    savedTripsList.innerHTML =
      '<p class="text-muted mb-0">No saved stays yet. Tap Save Stay or bookmark a hotel on the Stays page to keep it here.</p>';
    return;
  }

  const savedHotels = HOTELS.filter((hotel) => savedIds.includes(hotel.id));
  savedTripsList.innerHTML = savedHotels
    .map(
      (hotel) => `
      <div class="saved-item-row">
        <div class="saved-item-info">
          <strong>${escapeHtml(hotel.name)}</strong>
          <span>${escapeHtml(hotel.destinationLabel)} &bull; ${formatPKR(hotel.pricePerNight)}/night</span>
        </div>
        <div class="saved-item-actions">
          <a href="hotel-details.html?id=${encodeURIComponent(hotel.id)}" class="btn-view-details">View</a>
          <button type="button" class="btn-remove-saved" data-remove-id="${escapeHtml(hotel.id)}">Remove</button>
        </div>
      </div>
    `
    )
    .join("");
}

// Bookings localStorage Helpers
function getStoredBookings() {
  try {
    const raw = localStorage.getItem(BOOKINGS_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function setStoredBookings(records) {
  try {
    localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(records));
  } catch {
    // Ignore storage quota errors
  }
}

function generateBookingId() {
  const digits = Math.floor(100000 + Math.random() * 900000);
  return `NP-STY-${digits}`;
}

function renderBookingsHistory() {
  const bookings = getStoredBookings();
  if (bookings.length === 0) {
    recentBookingsSection.hidden = true;
    recentBookingsList.innerHTML = "";
    return;
  }

  recentBookingsSection.hidden = false;
  recentBookingsList.innerHTML = bookings
    .map(
      (item) => `
      <article class="booking-history-item">
        <span class="booking-id-pill">${escapeHtml(item.bookingId)}</span>
        <strong>${escapeHtml(item.hotelName)} &mdash; ${escapeHtml(item.roomName)}</strong>
        <span>${escapeHtml(item.checkin)} to ${escapeHtml(item.checkout)} (${item.nights} night${item.nights > 1 ? "s" : ""}) &bull; ${item.guests} guest${item.guests > 1 ? "s" : ""}</span>
        <span>Guest: ${escapeHtml(item.guestName)} &bull; <strong>${formatPKR(item.totalPkr)}</strong></span>
      </article>
    `
    )
    .join("");
}

// Populate Page Content for Active Hotel
function populateHotelDetails() {
  document.title = `${currentHotel.name} (${currentHotel.hotelNumber}) — NorthPeak Tours`;

  document.getElementById("breadcrumb-hotel-name").textContent = currentHotel.name;
  document.getElementById("banner-dest-badge").innerHTML =
    `&#9679; ${escapeHtml(currentHotel.destinationLabel)} &bull; Verified Stay`;
  document.getElementById("banner-hotel-title").textContent = currentHotel.name;
  document.getElementById("banner-hotel-location").textContent =
    `${currentHotel.location} • ${currentHotel.accessNote}`;

  document.getElementById("hotel-number-label").textContent = currentHotel.hotelNumber;
  document.getElementById("summary-hotel-name").textContent = currentHotel.hotelNumber;
  document.getElementById("summary-hotel-subtitle").textContent = currentHotel.name;
  document.getElementById("summary-stars").textContent = currentHotel.starsDisplay;
  document.getElementById("summary-reviews-count").textContent = `(${currentHotel.reviewsCount} reviews)`;
  document.getElementById("summary-description").textContent = currentHotel.summary;

  document.getElementById("summary-amenities-list").innerHTML = currentHotel.amenities
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join("");

  // Reviews
  document.getElementById("reviews-score-badge").innerHTML = `${currentHotel.rating.toFixed(1)} &#9733;`;
  const [featured, ...extras] = currentHotel.reviewsList;
  featuredReviewBox.innerHTML = `
    <blockquote class="review-quote">"${escapeHtml(featured.quote)}"</blockquote>
    <p class="review-meta">(${escapeHtml(featured.author)}, ${escapeHtml(featured.date)})</p>
  `;

  extraReviewsList.innerHTML = extras
    .map(
      (rev) => `
      <div class="review-item">
        <blockquote class="review-quote">"${escapeHtml(rev.quote)}"</blockquote>
        <p class="review-meta">(${escapeHtml(rev.author)}, ${escapeHtml(rev.date)})</p>
      </div>
    `
    )
    .join("");

  // Map Card
  mapCoordsLine.textContent = `${currentHotel.coords} • Elevation ${currentHotel.elevation}`;
  document.getElementById("map-landmarks-text").textContent = currentHotel.landmarks;
  document.getElementById("map-pin-label").textContent = `${currentHotel.hotelNumber} Pin`;
  document.getElementById("svg-landmark-text").textContent = currentHotel.svgLandmark;

  // Gallery
  galleryCountPill.textContent = `${currentHotel.gallery.length} Photos`;
  lightboxTitle.textContent = `${currentHotel.name} — Photo Gallery`;
  renderGallery();
  renderRoomOptions();
}

function renderGallery() {
  const activePhoto = currentHotel.gallery[activeGalleryIndex];
  heroGalleryImage.src = activePhoto.src;
  heroGalleryImage.alt = `${currentHotel.name} — ${activePhoto.caption}`;

  galleryThumbs.innerHTML = currentHotel.gallery
    .map(
      (photo, idx) => `
      <button
        type="button"
        class="gallery-thumb-btn ${idx === activeGalleryIndex ? "is-active" : ""}"
        data-gallery-idx="${idx}"
        aria-label="Preview photo ${idx + 1}: ${escapeHtml(photo.caption)}"
      >
        <img src="${photo.src}" alt="${escapeHtml(photo.caption)}" />
      </button>
    `
    )
    .join("");

  renderLightboxStage();
}

function renderLightboxStage() {
  const activePhoto = currentHotel.gallery[activeGalleryIndex];
  lightboxMainImg.src = activePhoto.src;
  lightboxMainImg.alt = `${currentHotel.name} — ${activePhoto.caption}`;
  lightboxCaption.textContent = activePhoto.caption;
  lightboxCounter.textContent = `${activeGalleryIndex + 1} / ${currentHotel.gallery.length}`;

  lightboxThumbs.innerHTML = currentHotel.gallery
    .map(
      (photo, idx) => `
      <button
        type="button"
        class="lightbox-thumb-btn ${idx === activeGalleryIndex ? "is-active" : ""}"
        data-lightbox-idx="${idx}"
        aria-label="View photo ${idx + 1}"
      >
        <img src="${photo.src}" alt="${escapeHtml(photo.caption)}" />
      </button>
    `
    )
    .join("");
}

function openLightbox(index = activeGalleryIndex) {
  activeGalleryIndex = index;
  renderGallery();
  lightboxModal.classList.add("is-open");
}

function closeLightbox() {
  lightboxModal.classList.remove("is-open");
}

function stepGallery(delta) {
  const total = currentHotel.gallery.length;
  activeGalleryIndex = (activeGalleryIndex + delta + total) % total;
  renderGallery();
}

// Room Selection & Table
function renderRoomOptions() {
  roomOptionsTbody.innerHTML = ROOM_OPTIONS.map((room, idx) => {
    const isSelected = idx === selectedRoomIndex;
    return `
      <tr class="${isSelected ? "is-selected" : ""}">
        <td class="room-type-cell">
          <strong>${escapeHtml(room.name)}</strong>
          <span>${escapeHtml(room.perks)}</span>
        </td>
        <td>
          <span class="room-capacity-pill">${escapeHtml(room.capacityLabel)}</span>
        </td>
        <td class="room-price-text">${formatPKR(room.price)}</td>
        <td class="text-end">
          <button
            type="button"
            class="btn-select-room ${isSelected ? "is-selected" : ""}"
            data-room-idx="${idx}"
            aria-pressed="${isSelected}"
          >
            ${isSelected ? "Selected ✓" : "Select"}
          </button>
        </td>
      </tr>
    `;
  }).join("");

  const activeRoom = ROOM_OPTIONS[selectedRoomIndex];
  previewRoomName.textContent = `${activeRoom.name} (${activeRoom.capacityLabel})`;
  previewRoomPrice.textContent = formatPKR(activeRoom.price);

  bookingRoomSelect.innerHTML = ROOM_OPTIONS.map(
    (room, idx) =>
      `<option value="${idx}">${escapeHtml(room.name)} — ${escapeHtml(room.capacityLabel)} — ${formatPKR(room.price)}/night</option>`
  ).join("");
  bookingRoomSelect.value = String(selectedRoomIndex);
}

// Booking Modal Dates & Pricing
function initBookingDefaults() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const paramCheckin = urlParams.get("checkin");
  const paramCheckout = urlParams.get("checkout");
  const paramGuests = Number(urlParams.get("guests"));

  const defaultCheckin = toISODate(addDays(today, 3));
  const defaultCheckout = toISODate(addDays(today, 5));

  bookingCheckinInput.min = toISODate(today);
  bookingCheckinInput.value = paramCheckin || defaultCheckin;
  bookingCheckoutInput.min = toISODate(addDays(new Date(`${bookingCheckinInput.value}T00:00:00`), 1));
  bookingCheckoutInput.value =
    paramCheckout && paramCheckout > bookingCheckinInput.value ? paramCheckout : defaultCheckout;

  if (paramGuests && paramGuests >= 1) {
    bookingGuestsInput.value = String(Math.min(paramGuests, ROOM_OPTIONS[selectedRoomIndex].capacity));
  } else {
    bookingGuestsInput.value = String(Math.min(2, ROOM_OPTIONS[selectedRoomIndex].capacity));
  }
}

function getBookingNights() {
  const checkinVal = bookingCheckinInput.value;
  const checkoutVal = bookingCheckoutInput.value;
  if (!checkinVal || !checkoutVal) {
    return 0;
  }
  const start = new Date(`${checkinVal}T00:00:00`);
  const end = new Date(`${checkoutVal}T00:00:00`);
  return Math.round((end.getTime() - start.getTime()) / 86400000);
}

function syncBookingPricing() {
  const idx = Number(bookingRoomSelect.value) || 0;
  selectedRoomIndex = idx;
  const room = ROOM_OPTIONS[idx];
  bookingGuestsInput.max = String(room.capacity);
  if (Number(bookingGuestsInput.value) > room.capacity) {
    bookingGuestsInput.value = String(room.capacity);
  }

  const nights = Math.max(1, getBookingNights());
  const guests = Number(bookingGuestsInput.value) || 1;
  const total = room.price * nights;

  bookingBreakdownTitle.textContent = `${currentHotel.name} • ${room.name}`;
  bookingBreakdownDetail.textContent = `${formatPKR(room.price)} × ${nights} night${nights > 1 ? "s" : ""} • ${guests} guest${guests > 1 ? "s" : ""}`;
  bookingTotalPkr.textContent = formatPKR(total);

  renderRoomOptions();
}

function openBookingModal() {
  bookingForm.hidden = false;
  bookingConfirmationView.hidden = true;
  bookingFormFeedback.textContent = "";
  bookingFormFeedback.classList.remove("is-error");
  bookingRoomSelect.value = String(selectedRoomIndex);
  syncBookingPricing();
  bookingModal.classList.add("is-open");
}

function closeBookingModal() {
  bookingModal.classList.remove("is-open");
}

// Event Listeners
navToggleBtn.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("is-open");
  navToggleBtn.setAttribute("aria-expanded", String(isOpen));
});

saveStayBtn.addEventListener("click", () => {
  toggleSaveStay(currentHotel.id);
});

openSavedModalBtn.addEventListener("click", () => {
  renderSavedModal();
  savedModal.classList.add("is-open");
});

closeSavedModalBtn.addEventListener("click", () => {
  savedModal.classList.remove("is-open");
});

savedModal.addEventListener("click", (event) => {
  if (event.target === savedModal) {
    savedModal.classList.remove("is-open");
  }
});

savedTripsList.addEventListener("click", (event) => {
  const removeBtn = event.target.closest("[data-remove-id]");
  if (removeBtn) {
    toggleSaveStay(removeBtn.dataset.removeId);
  }
});

// Gallery & Lightbox listeners
openGalleryBtn.addEventListener("click", () => openLightbox(activeGalleryIndex));

galleryThumbs.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-gallery-idx]");
  if (btn) {
    activeGalleryIndex = Number(btn.dataset.galleryIdx);
    renderGallery();
  }
});

lightboxThumbs.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-lightbox-idx]");
  if (btn) {
    activeGalleryIndex = Number(btn.dataset.lightboxIdx);
    renderGallery();
  }
});

lightboxPrevBtn.addEventListener("click", () => stepGallery(-1));
lightboxNextBtn.addEventListener("click", () => stepGallery(1));
closeLightboxBtn.addEventListener("click", closeLightbox);

lightboxModal.addEventListener("click", (event) => {
  if (event.target === lightboxModal) {
    closeLightbox();
  }
});

// Room table selection
roomOptionsTbody.addEventListener("click", (event) => {
  const selectBtn = event.target.closest("[data-room-idx]");
  if (selectBtn) {
    selectedRoomIndex = Number(selectBtn.dataset.roomIdx);
    renderRoomOptions();
    const chosen = ROOM_OPTIONS[selectedRoomIndex];
    bookingStatusNote.textContent = `${chosen.name} selected (${formatPKR(chosen.price)}/night). Click "Book this stay" to reserve.`;
  }
});

// Booking modal listeners
openBookingModalBtn.addEventListener("click", openBookingModal);
closeBookingModalBtn.addEventListener("click", closeBookingModal);
cancelBookingBtn.addEventListener("click", closeBookingModal);
doneBookingBtn.addEventListener("click", closeBookingModal);

bookAnotherBtn.addEventListener("click", () => {
  bookingForm.hidden = false;
  bookingConfirmationView.hidden = true;
  bookingFormFeedback.textContent = "";
});

bookingModal.addEventListener("click", (event) => {
  if (event.target === bookingModal) {
    closeBookingModal();
  }
});

bookingRoomSelect.addEventListener("change", syncBookingPricing);
bookingGuestsInput.addEventListener("input", syncBookingPricing);

bookingCheckinInput.addEventListener("change", () => {
  if (bookingCheckinInput.value) {
    const start = new Date(`${bookingCheckinInput.value}T00:00:00`);
    const nextDay = toISODate(addDays(start, 1));
    bookingCheckoutInput.min = nextDay;
    if (!bookingCheckoutInput.value || bookingCheckoutInput.value <= bookingCheckinInput.value) {
      bookingCheckoutInput.value = nextDay;
    }
  }
  syncBookingPricing();
});

bookingCheckoutInput.addEventListener("change", syncBookingPricing);

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const room = ROOM_OPTIONS[selectedRoomIndex];
  const nights = getBookingNights();
  const guests = Number(bookingGuestsInput.value);
  const guestName = bookingGuestNameInput.value.trim();
  const guestPhone = bookingGuestPhoneInput.value.trim();

  if (nights <= 0) {
    bookingFormFeedback.textContent = "Check-out date must be at least 1 night after check-in.";
    bookingFormFeedback.classList.add("is-error");
    return;
  }
  if (!guests || guests < 1 || guests > room.capacity) {
    bookingFormFeedback.textContent = `Please enter between 1 and ${room.capacity} guests for ${room.name}.`;
    bookingFormFeedback.classList.add("is-error");
    bookingGuestsInput.focus();
    return;
  }
  if (guestName.length < 2) {
    bookingFormFeedback.textContent = "Please enter the lead guest's full name.";
    bookingFormFeedback.classList.add("is-error");
    bookingGuestNameInput.focus();
    return;
  }
  if (guestPhone.length < 7) {
    bookingFormFeedback.textContent = "Please enter a valid phone or WhatsApp number.";
    bookingFormFeedback.classList.add("is-error");
    bookingGuestPhoneInput.focus();
    return;
  }

  const bookingId = generateBookingId();
  const totalPkr = room.price * nights;
  const record = {
    bookingId,
    hotelId: currentHotel.id,
    hotelName: currentHotel.name,
    hotelNumber: currentHotel.hotelNumber,
    roomName: room.name,
    nightlyRate: room.price,
    checkin: bookingCheckinInput.value,
    checkout: bookingCheckoutInput.value,
    nights,
    guests,
    guestName,
    guestPhone,
    totalPkr,
    createdAt: new Date().toISOString()
  };

  const existing = getStoredBookings();
  existing.unshift(record);
  setStoredBookings(existing);
  renderBookingsHistory();

  confirmBookingIdEl.textContent = bookingId;
  confirmBookingSummary.innerHTML = `
    <div><span>Property</span><strong>${escapeHtml(record.hotelName)} (${escapeHtml(record.hotelNumber)})</strong></div>
    <div><span>Room Type</span><strong>${escapeHtml(record.roomName)}</strong></div>
    <div><span>Stay Dates</span><strong>${escapeHtml(record.checkin)} &rarr; ${escapeHtml(record.checkout)} (${record.nights} night${record.nights > 1 ? "s" : ""})</strong></div>
    <div><span>Guests</span><strong>${record.guests}</strong></div>
    <div><span>Guest Contact</span><strong>${escapeHtml(record.guestName)} (${escapeHtml(record.guestPhone)})</strong></div>
    <div><span>Total Payable</span><strong>${formatPKR(record.totalPkr)}</strong></div>
  `;

  bookingStatusNote.textContent = `Confirmed Booking ID: ${bookingId} saved locally.`;
  bookingForm.hidden = true;
  bookingConfirmationView.hidden = false;
});

// Reviews Toggle
toggleReviewsBtn.addEventListener("click", () => {
  reviewsExpanded = !reviewsExpanded;
  extraReviewsList.hidden = !reviewsExpanded;
  toggleReviewsBtn.setAttribute("aria-expanded", String(reviewsExpanded));
  toggleReviewsBtn.textContent = reviewsExpanded ? "[hide extra reviews]" : "[see more reviews]";
});

// Map Interactions
mapPinMarker.addEventListener("click", () => {
  mapCoordsLine.textContent = `Pinned: ${currentHotel.coords} • ${currentHotel.location}`;
});

copyCoordsBtn.addEventListener("click", () => {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(currentHotel.coords).then(() => {
      copyCoordsBtn.textContent = "Copied!";
      setTimeout(() => {
        copyCoordsBtn.textContent = "Copy Coordinates";
      }, 1800);
    });
  } else {
    copyCoordsBtn.textContent = currentHotel.coords;
  }
});

clearBookingsBtn.addEventListener("click", () => {
  setStoredBookings([]);
  renderBookingsHistory();
  bookingStatusNote.textContent = "";
});

// Keyboard shortcuts
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (lightboxModal.classList.contains("is-open")) {
      closeLightbox();
    }
    if (bookingModal.classList.contains("is-open")) {
      closeBookingModal();
    }
    if (savedModal.classList.contains("is-open")) {
      savedModal.classList.remove("is-open");
    }
  } else if (lightboxModal.classList.contains("is-open")) {
    if (event.key === "ArrowLeft") {
      stepGallery(-1);
    } else if (event.key === "ArrowRight") {
      stepGallery(1);
    }
  }
});

// Initialize Page
populateHotelDetails();
initBookingDefaults();
syncBookingPricing();
updateSavedUI();
renderBookingsHistory();
