// ==========================================================================
// North Peak - Traveler Reviews & Gallery Scripts
// Features:
//   1. Destination Gallery category filters + photo count
//   2. Lightbox modal preview with Previous/Next/Escape support
//   3. Traveler Reviews rendering, rating filter, sorting, and live stats
//   4. Interactive "Share Your Experience" review form with validation
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
  const STORAGE_KEY = "northPeakUserReviews";

  // Initial sample reviews shown on first load
  const defaultReviews = [
    {
      id: 1,
      name: "Ayesha Khan",
      destination: "Hunza Alpine Ridge",
      category: "Mountains",
      rating: 5,
      date: "2026-10-14",
      comment:
        "Our sunrise trek was unforgettable. The North Peak guides checked weather updates carefully and paced the climb so everyone reached the ridge safely."
    },
    {
      id: 2,
      name: "Daniel Brooks",
      destination: "Emerald Basin Lake",
      category: "Lakes",
      rating: 5,
      date: "2026-09-28",
      comment:
        "Crystal clear alpine water and peaceful trails. Having hot tea ready by the wooden pier after our morning kayak session made the trip extra special."
    },
    {
      id: 3,
      name: "Sana Tariq",
      destination: "Pinewood Valley Trail",
      category: "Valleys",
      rating: 4,
      date: "2026-09-12",
      comment:
        "Lush cedar forests and well-organized camp stops along the river. The trail map and packing checklist we received beforehand were super helpful."
    },
    {
      id: 4,
      name: "Omar Farooq",
      destination: "Starlight Base Camp",
      category: "Camping",
      rating: 5,
      date: "2026-08-30",
      comment:
        "Sleeping under a sky full of stars at 3,200 meters was incredible. Tents were warm, clean, and pitched away from the wind."
    },
    {
      id: 5,
      name: "Hannah Lin",
      destination: "Glacier Pass Overlook",
      category: "Mountains",
      rating: 5,
      date: "2026-08-15",
      comment:
        "Breathtaking views of the glacier ridge! As a first-time high-altitude hiker, I really appreciated the safety briefing and steady support."
    },
    {
      id: 6,
      name: "Bilal Ahmed",
      destination: "Golden Gorge Route",
      category: "Valleys",
      rating: 4,
      date: "2026-07-22",
      comment:
        "Autumn colors in the gorge looked like a painting. Great photography stops and friendly local hosts throughout the three-day tour."
    }
  ];

  // Load any reviews added previously by the user in this browser
  function loadSavedReviews() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveUserReviews(reviews) {
    try {
      const userAdded = reviews.filter((review) => review.isUserAdded);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userAdded));
    } catch {
      // Ignore storage quota or private browsing errors cleanly
    }
  }

  let allReviews = [...loadSavedReviews(), ...defaultReviews];
  let activeRatingFilter = "all";
  let activeSort = "newest";

  // ------------------------------------------------------------------------
  // 1. Gallery Category Filtering
  // ------------------------------------------------------------------------
  const galleryFilterButtons = document.querySelectorAll(".gallery-filter-btn");
  const galleryCards = Array.from(document.querySelectorAll(".gallery-card"));
  const galleryCountEl = document.getElementById("gallery-count");

  function updateGalleryFilter(category) {
    let visibleCount = 0;

    galleryCards.forEach((card) => {
      const cardCategory = card.dataset.category;
      const matches = category === "all" || cardCategory === category;
      card.classList.toggle("is-hidden", !matches);
      if (matches) {
        visibleCount += 1;
      }
    });

    if (galleryCountEl) {
      galleryCountEl.textContent = `Showing ${visibleCount} of ${galleryCards.length} photos`;
    }
  }

  galleryFilterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      galleryFilterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");
      updateGalleryFilter(button.dataset.category || "all");
    });
  });

  // ------------------------------------------------------------------------
  // 2. Gallery Lightbox Modal
  // ------------------------------------------------------------------------
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxMeta = document.getElementById("lightbox-meta");
  const lightboxDesc = document.getElementById("lightbox-desc");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");

  let currentVisibleCards = [];
  let currentLightboxIndex = 0;

  function showLightboxAt(index) {
    if (!currentVisibleCards.length || !lightbox) return;

    const total = currentVisibleCards.length;
    currentLightboxIndex = (index + total) % total;
    const card = currentVisibleCards[currentLightboxIndex];
    const img = card.querySelector("img");

    if (img && lightboxImg) {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
    }
    if (lightboxTitle) {
      lightboxTitle.textContent = card.dataset.title || "";
    }
    if (lightboxMeta) {
      lightboxMeta.textContent = `${card.dataset.categoryLabel || ""} • ${card.dataset.location || ""}`;
    }
    if (lightboxDesc) {
      lightboxDesc.textContent = card.dataset.description || "";
    }
  }

  function openLightbox(clickedCard) {
    if (!lightbox) return;
    currentVisibleCards = galleryCards.filter(
      (card) => !card.classList.contains("is-hidden")
    );
    const startIndex = currentVisibleCards.indexOf(clickedCard);
    if (startIndex === -1) return;

    showLightboxAt(startIndex);
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    if (lightboxClose) {
      lightboxClose.focus();
    }
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  galleryCards.forEach((card) => {
    card.addEventListener("click", () => openLightbox(card));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openLightbox(card);
      }
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }
  if (lightboxPrev) {
    lightboxPrev.addEventListener("click", () => showLightboxAt(currentLightboxIndex - 1));
  }
  if (lightboxNext) {
    lightboxNext.addEventListener("click", () => showLightboxAt(currentLightboxIndex + 1));
  }
  if (lightbox) {
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (!lightbox || lightbox.hidden) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") showLightboxAt(currentLightboxIndex - 1);
    if (event.key === "ArrowRight") showLightboxAt(currentLightboxIndex + 1);
  });

  // ------------------------------------------------------------------------
  // 3. Reviews Rendering, Filtering & Live Stats
  // ------------------------------------------------------------------------
  const reviewsGrid = document.getElementById("reviews-grid");
  const reviewsEmpty = document.getElementById("reviews-empty");
  const reviewsCountEl = document.getElementById("reviews-count");
  const ratingFilterButtons = document.querySelectorAll(".rating-filter-btn");
  const reviewSortSelect = document.getElementById("review-sort");

  const avgRatingEl = document.getElementById("avg-rating");
  const avgStarsEl = document.getElementById("avg-stars");
  const totalReviewsEl = document.getElementById("total-reviews");

  function getInitials(fullName) {
    return fullName
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join("");
  }

  function formatStars(rating) {
    return "★".repeat(rating) + "☆".repeat(5 - rating);
  }

  function formatDate(dateString) {
    const parsed = new Date(`${dateString}T00:00:00`);
    if (Number.isNaN(parsed.getTime())) return dateString;
    return parsed.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric"
    });
  }

  function updateSummaryStats() {
    const total = allReviews.length;
    const sum = allReviews.reduce((acc, item) => acc + item.rating, 0);
    const average = total ? sum / total : 0;

    if (avgRatingEl) {
      avgRatingEl.textContent = `${average.toFixed(1)} / 5`;
    }
    if (avgStarsEl) {
      avgStarsEl.textContent = formatStars(Math.round(average));
    }
    if (totalReviewsEl) {
      totalReviewsEl.textContent = String(total);
    }
  }

  function createReviewCard(review) {
    const article = document.createElement("article");
    article.className = "review-card";

    // Top row: avatar + name + date + star rating
    const top = document.createElement("div");
    top.className = "review-top";

    const info = document.createElement("div");
    info.className = "reviewer-info";

    const avatar = document.createElement("div");
    avatar.className = "avatar-circle";
    avatar.setAttribute("aria-hidden", "true");
    avatar.textContent = getInitials(review.name);

    const nameBlock = document.createElement("div");
    const nameEl = document.createElement("div");
    nameEl.className = "reviewer-name";
    nameEl.textContent = review.name;

    const dateEl = document.createElement("div");
    dateEl.className = "review-date";
    dateEl.textContent = formatDate(review.date);

    nameBlock.append(nameEl, dateEl);
    info.append(avatar, nameBlock);

    const stars = document.createElement("div");
    stars.className = "review-stars";
    stars.setAttribute("aria-label", `${review.rating} out of 5 stars`);
    stars.textContent = formatStars(review.rating);

    top.append(info, stars);

    // Destination + Category badges
    const meta = document.createElement("div");
    meta.className = "review-meta";

    const destBadge = document.createElement("span");
    destBadge.className = "review-destination";
    destBadge.textContent = review.destination;

    const catBadge = document.createElement("span");
    catBadge.className = "review-category-pill";
    catBadge.textContent = review.category;

    meta.append(destBadge, catBadge);

    // Review comment text
    const body = document.createElement("p");
    body.className = "review-text";
    body.textContent = review.comment;

    article.append(top, meta, body);
    return article;
  }

  function renderReviews() {
    if (!reviewsGrid) return;

    let filtered = allReviews.filter((review) => {
      if (activeRatingFilter === "5") return review.rating === 5;
      if (activeRatingFilter === "4plus") return review.rating >= 4;
      return true;
    });

    filtered = [...filtered].sort((a, b) => {
      if (activeSort === "highest") {
        return b.rating - a.rating || b.date.localeCompare(a.date);
      }
      return b.date.localeCompare(a.date) || b.id - a.id;
    });

    reviewsGrid.innerHTML = "";
    filtered.forEach((review) => {
      reviewsGrid.appendChild(createReviewCard(review));
    });

    if (reviewsEmpty) {
      reviewsEmpty.hidden = filtered.length > 0;
    }
    if (reviewsCountEl) {
      reviewsCountEl.textContent = `Showing ${filtered.length} of ${allReviews.length} reviews`;
    }

    updateSummaryStats();
  }

  ratingFilterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      ratingFilterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");
      activeRatingFilter = button.dataset.rating || "all";
      renderReviews();
    });
  });

  if (reviewSortSelect) {
    reviewSortSelect.addEventListener("change", () => {
      activeSort = reviewSortSelect.value;
      renderReviews();
    });
  }

  // ------------------------------------------------------------------------
  // 4. Interactive Review Form & Star Rating Picker
  // ------------------------------------------------------------------------
  const reviewForm = document.getElementById("review-form");
  const nameInput = document.getElementById("reviewer-name");
  const destInput = document.getElementById("review-destination");
  const categorySelect = document.getElementById("review-category");
  const commentInput = document.getElementById("review-comment");
  const ratingInput = document.getElementById("review-rating-value");
  const starButtons = document.querySelectorAll(".star-pick-btn");
  const ratingHint = document.getElementById("rating-hint");
  const formFeedback = document.getElementById("form-feedback");

  const nameError = document.getElementById("name-error");
  const destError = document.getElementById("destination-error");
  const ratingError = document.getElementById("rating-error");
  const commentError = document.getElementById("comment-error");

  const ratingLabels = {
    1: "1 / 5 - Needs Improvement",
    2: "2 / 5 - Fair",
    3: "3 / 5 - Good",
    4: "4 / 5 - Very Good",
    5: "5 / 5 - Unforgettable"
  };

  function setSelectedRating(value) {
    if (ratingInput) {
      ratingInput.value = value ? String(value) : "";
    }
    starButtons.forEach((btn) => {
      const btnVal = Number(btn.dataset.value);
      const isSelected = value > 0 && btnVal <= value;
      btn.classList.toggle("selected", isSelected);
      btn.setAttribute("aria-pressed", String(btnVal === value));
    });
    if (ratingHint) {
      ratingHint.textContent = value ? ratingLabels[value] : "Select a rating";
    }
  }

  starButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const value = Number(btn.dataset.value);
      setSelectedRating(value);
      if (ratingError) ratingError.textContent = "";
    });
  });

  function clearErrors() {
    if (nameError) nameError.textContent = "";
    if (destError) destError.textContent = "";
    if (ratingError) ratingError.textContent = "";
    if (commentError) commentError.textContent = "";
  }

  if (reviewForm) {
    reviewForm.addEventListener("submit", (event) => {
      event.preventDefault();
      clearErrors();
      if (formFeedback) {
        formFeedback.className = "form-feedback";
        formFeedback.textContent = "";
      }

      const nameVal = nameInput ? nameInput.value.trim() : "";
      const destVal = destInput ? destInput.value.trim() : "";
      const catVal = categorySelect ? categorySelect.value : "Mountains";
      const ratingVal = ratingInput ? Number(ratingInput.value) : 0;
      const commentVal = commentInput ? commentInput.value.trim() : "";

      let isValid = true;

      if (nameVal.length < 2) {
        if (nameError) nameError.textContent = "Please enter your name (at least 2 characters).";
        isValid = false;
      }

      if (destVal.length < 3) {
        if (destError) destError.textContent = "Please enter the destination you visited.";
        isValid = false;
      }

      if (ratingVal < 1 || ratingVal > 5) {
        if (ratingError) ratingError.textContent = "Please select a star rating from 1 to 5.";
        isValid = false;
      }

      if (commentVal.length < 15) {
        if (commentError) {
          commentError.textContent = "Please share at least 15 characters about your trip.";
        }
        isValid = false;
      }

      if (!isValid) {
        if (formFeedback) {
          formFeedback.className = "form-feedback error";
          formFeedback.textContent = "Please fix the highlighted fields before submitting.";
        }
        return;
      }

      const today = new Date().toISOString().split("T")[0];
      const newReview = {
        id: Date.now(),
        name: nameVal,
        destination: destVal,
        category: catVal,
        rating: ratingVal,
        date: today,
        comment: commentVal,
        isUserAdded: true
      };

      allReviews.unshift(newReview);
      saveUserReviews(allReviews);
      renderReviews();

      reviewForm.reset();
      setSelectedRating(0);

      if (formFeedback) {
        formFeedback.className = "form-feedback success";
        formFeedback.textContent = `Thank you, ${nameVal}! Your review for ${destVal} has been added above.`;
      }
    });
  }

  // Initial render
  updateGalleryFilter("all");
  renderReviews();
});
