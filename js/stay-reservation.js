/**
 * js/stay-reservation.js
 * Controller for the 3-Step Stay Reservation flow of NorthPeak Tours
 * 
 * Features:
 * - URL parameter prefilling with graceful fallback to first hotel & room
 * - Step 1: Hotel/Room dropdown cascade, date selection, party size, capacity check,
 *   winter closure advisory warning, optional extras
 * - Step 2: Lead guest details (Pakistani mobile, optional CNIC formatting),
 *   dynamically generated additional guest names
 * - Step 3: Full booking summary review, payment preference selection, terms checkbox
 * - Sticky live pricing summary powered by window.calculateStayTotal()
 * - Reservation confirmation voucher generation with NP-STAY-XXXXXX reference
 * - LocalStorage persistence for bookings
 * - "Find my reservation" lookup and cancellation management
 */

document.addEventListener("DOMContentLoaded", () => {
  // Ensure HOTELS data exists
  if (!window.HOTELS || !window.HOTELS.length) {
    console.error("HOTELS data not loaded.");
    return;
  }

  const STORAGE_KEY_RESERVATIONS = "northpeak_reservations_v1";

  // =========================================================================
  // 1. DOM Element References
  // =========================================================================
  
  // Progress indicators
  const stepIndicator1 = document.getElementById("stepIndicator1");
  const stepIndicator2 = document.getElementById("stepIndicator2");
  const stepIndicator3 = document.getElementById("stepIndicator3");

  // Step Panels
  const step1Panel = document.getElementById("step1Panel");
  const step2Panel = document.getElementById("step2Panel");
  const step3Panel = document.getElementById("step3Panel");
  const confirmationPanel = document.getElementById("confirmationPanel");

  // Step 1 Form Controls
  const stayHotelSelect = document.getElementById("stayHotelSelect");
  const stayRoomSelect = document.getElementById("stayRoomSelect");
  const stayCheckin = document.getElementById("stayCheckin");
  const stayCheckout = document.getElementById("stayCheckout");
  const stayAdults = document.getElementById("stayAdults");
  const stayChildren = document.getElementById("stayChildren");
  const totalGuestsDisplay = document.getElementById("totalGuestsDisplay");
  const roomCapacityDisplay = document.getElementById("roomCapacityDisplay");
  const capacityStatusBar = document.getElementById("capacityStatusBar");
  const winterWarningAlert = document.getElementById("winterWarningAlert");
  const winterWarningMsg = document.getElementById("winterWarningMsg");
  const step1ValidationAlert = document.getElementById("step1ValidationAlert");

  // Extras
  const extraBreakfast = document.getElementById("extraBreakfast");
  const extraAirport = document.getElementById("extraAirport");
  const extraBed = document.getElementById("extraBed");

  // Step Navigation Buttons
  const btnToStep2 = document.getElementById("btnToStep2");
  const btnBackToStep1 = document.getElementById("btnBackToStep1");
  const btnToStep3 = document.getElementById("btnToStep3");
  const btnBackToStep2 = document.getElementById("btnBackToStep2");
  const btnConfirmReservation = document.getElementById("btnConfirmReservation");

  // Step 2 Form Controls
  const leadGuestName = document.getElementById("leadGuestName");
  const leadGuestEmail = document.getElementById("leadGuestEmail");
  const leadGuestPhone = document.getElementById("leadGuestPhone");
  const leadGuestCnic = document.getElementById("leadGuestCnic");
  const leadGuestNationality = document.getElementById("leadGuestNationality");
  const estimatedArrival = document.getElementById("estimatedArrival");
  const specialRequests = document.getElementById("specialRequests");
  const additionalGuestsContainer = document.getElementById("additionalGuestsContainer");
  const btnAddGuestField = document.getElementById("btnAddGuestField");
  const guestSlotsBadge = document.getElementById("guestSlotsBadge");
  const guestSlotNotice = document.getElementById("guestSlotNotice");
  const step2ValidationAlert = document.getElementById("step2ValidationAlert");

  // Step 2 Inline Field Errors
  const leadGuestNameError = document.getElementById("leadGuestNameError");
  const leadGuestEmailError = document.getElementById("leadGuestEmailError");
  const leadGuestPhoneError = document.getElementById("leadGuestPhoneError");
  const leadGuestCnicError = document.getElementById("leadGuestCnicError");

  // Step 3 Review Elements
  const reviewHotelName = document.getElementById("reviewHotelName");
  const reviewHotelLocation = document.getElementById("reviewHotelLocation");
  const reviewRoomName = document.getElementById("reviewRoomName");
  const reviewRoomBed = document.getElementById("reviewRoomBed");
  const reviewDates = document.getElementById("reviewDates");
  const reviewNights = document.getElementById("reviewNights");
  const reviewGuests = document.getElementById("reviewGuests");
  const reviewLeadName = document.getElementById("reviewLeadName");
  const reviewLeadContact = document.getElementById("reviewLeadContact");
  const reviewLeadCnic = document.getElementById("reviewLeadCnic");
  const reviewLeadNationality = document.getElementById("reviewLeadNationality");
  const reviewArrival = document.getElementById("reviewArrival");
  const reviewAdditionalGuests = document.getElementById("reviewAdditionalGuests");
  const reviewExtrasList = document.getElementById("reviewExtrasList");
  const reviewSpecialRequests = document.getElementById("reviewSpecialRequests");
  const termsAgree = document.getElementById("termsAgree");
  const termsAgreeError = document.getElementById("termsAgreeError");
  const step3ValidationAlert = document.getElementById("step3ValidationAlert");

  // Confirmation Elements
  const confirmRefCode = document.getElementById("confirmRefCode");
  const btnCopyRef = document.getElementById("btnCopyRef");
  const voucherHotel = document.getElementById("voucherHotel");
  const voucherRoom = document.getElementById("voucherRoom");
  const voucherDates = document.getElementById("voucherDates");
  const voucherGuests = document.getElementById("voucherGuests");
  const voucherLead = document.getElementById("voucherLead");
  const voucherContact = document.getElementById("voucherContact");
  const voucherPayment = document.getElementById("voucherPayment");
  const voucherTotal = document.getElementById("voucherTotal");
  const btnPrintVoucher = document.getElementById("btnPrintVoucher");
  const btnBookAnother = document.getElementById("btnBookAnother");

  // Sticky Sidebar Elements
  const sidebarHotelPhoto = document.getElementById("sidebarHotelPhoto");
  const sidebarHotelName = document.getElementById("sidebarHotelName");
  const sidebarHotelLocation = document.getElementById("sidebarHotelLocation");
  const sidebarRoomName = document.getElementById("sidebarRoomName");
  const sidebarRoomMeta = document.getElementById("sidebarRoomMeta");
  const sidebarCheckinDisplay = document.getElementById("sidebarCheckinDisplay");
  const sidebarCheckoutDisplay = document.getElementById("sidebarCheckoutDisplay");
  const sidebarNightsDisplay = document.getElementById("sidebarNightsDisplay");
  const sidebarGuestsDisplay = document.getElementById("sidebarGuestsDisplay");
  const priceNights = document.getElementById("priceNights");
  const priceRoomSubtotal = document.getElementById("priceRoomSubtotal");
  const seasonRow = document.getElementById("seasonRow");
  const seasonLabel = document.getElementById("seasonLabel");
  const seasonCost = document.getElementById("seasonCost");
  const discountRow = document.getElementById("discountRow");
  const discountLabel = document.getElementById("discountLabel");
  const discountAmount = document.getElementById("discountAmount");
  const extrasSummaryContainer = document.getElementById("extrasSummaryContainer");
  const priceTax = document.getElementById("priceTax");
  const grandTotal = document.getElementById("grandTotal");

  // Find My Reservation Elements
  const findResForm = document.getElementById("findResForm");
  const lookupRefInput = document.getElementById("lookupRefInput");
  const lookupEmailInput = document.getElementById("lookupEmailInput");
  const lookupResultContainer = document.getElementById("lookupResultContainer");

  // =========================================================================
  // 2. State Management & Initial URL Query Parsing
  // =========================================================================
  
  const params = new URLSearchParams(window.location.search);
  const qHotelId = params.get("id");
  const qRoomId = params.get("room");
  let qCheckin = params.get("checkin");
  let qCheckout = params.get("checkout");
  let qAdults = parseInt(params.get("adults"), 10);
  let qChildren = parseInt(params.get("children"), 10);
  let qGuests = parseInt(params.get("guests"), 10);

  // Fallback defaults
  let initialHotel = window.HOTELS.find((h) => h.id === qHotelId) || window.HOTELS[0];
  let initialRoom = (initialHotel.rooms && initialHotel.rooms.find((r) => r.id === qRoomId)) || initialHotel.rooms[0];

  // Default dates: Today + 3 days for checkin, Today + 5 days for checkout
  const formatDateISO = (d) => {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const today = new Date();
  const minCheckinDate = formatDateISO(today);

  if (!qCheckin || isNaN(new Date(qCheckin).getTime())) {
    const defIn = new Date();
    defIn.setDate(today.getDate() + 3);
    qCheckin = formatDateISO(defIn);
  }

  if (!qCheckout || isNaN(new Date(qCheckout).getTime()) || qCheckout <= qCheckin) {
    const dIn = new Date(qCheckin);
    dIn.setDate(dIn.getDate() + 2);
    qCheckout = formatDateISO(dIn);
  }

  if (isNaN(qAdults)) {
    if (!isNaN(qGuests)) {
      qAdults = Math.min(Math.max(qGuests, 1), 6);
    } else {
      qAdults = 2;
    }
  }

  if (isNaN(qChildren)) {
    qChildren = 0;
  }

  // Active state
  const state = {
    currentStep: 1,
    hotel: initialHotel,
    room: initialRoom,
    checkin: qCheckin,
    checkout: qCheckout,
    adults: qAdults,
    children: qChildren,
    get totalGuests() {
      return this.adults + this.children;
    },
    extras: {
      breakfast: false,
      airportPickup: false,
      extraBed: false
    },
    leadGuest: {
      name: "",
      email: "",
      phone: "",
      cnic: "",
      nationality: "Pakistani",
      arrivalTime: "14:00 - 16:00 (Standard Afternoon Check-in)",
      specialRequests: ""
    },
    additionalGuests: [],
    paymentMethod: "Pay at Hotel",
    confirmedReservation: null
  };

  // =========================================================================
  // 3. Populate Hotel and Room Select Options
  // =========================================================================

  function populateHotelDropdown() {
    stayHotelSelect.innerHTML = window.HOTELS.map((h) => {
      const isSelected = h.id === state.hotel.id ? "selected" : "";
      return `<option value="${h.id}" ${isSelected}>${h.name} (${h.destinationLabel})</option>`;
    }).join("");
  }

  function populateRoomDropdown(hotel) {
    stayRoomSelect.innerHTML = hotel.rooms.map((r) => {
      const isSelected = r.id === state.room.id ? "selected" : "";
      return `<option value="${r.id}" ${isSelected}>${r.name} - ${window.formatPKR(r.pricePerNight)}/night (Max ${r.capacity} guests)</option>`;
    }).join("");
  }

  function syncCheckoutMin() {
    if (!stayCheckin.value) return;
    const d = new Date(stayCheckin.value);
    d.setDate(d.getDate() + 1);
    const minCheckoutStr = formatDateISO(d);
    stayCheckout.min = minCheckoutStr;

    if (stayCheckout.value && stayCheckout.value <= stayCheckin.value) {
      stayCheckout.value = minCheckoutStr;
      state.checkout = minCheckoutStr;
    }
  }

  // =========================================================================
  // 4. Capacity & Winter Advisory Validation
  // =========================================================================

  function checkWinterStatus() {
    const isWinter = window.isWinterDate(state.checkin);
    const isClosed = !state.hotel.winterOpen;

    if (isWinter && isClosed) {
      winterWarningAlert.classList.remove("d-none");
      winterWarningMsg.innerHTML = `
        <strong>${state.hotel.name}</strong> is completely closed from December through February due to severe alpine snow and high-altitude road transit closures. 
        <div class="mt-1 small">Please choose dates between March and November or switch to a year-round property (e.g. Karimabad Heritage Lodge, Duikar Horizon Ridge, or Kachura Lakeside Pavilion).</div>
      `;
      return false; // winter blocked
    } else {
      winterWarningAlert.classList.add("d-none");
      return true; // winter ok
    }
  }

  function checkCapacityStatus() {
    const roomCap = state.room ? state.room.capacity : 2;
    const totalG = state.totalGuests;

    totalGuestsDisplay.textContent = `${totalG} Guest${totalG > 1 ? "s" : ""} (${state.adults} Adult${state.adults > 1 ? "s" : ""}, ${state.children} Child${state.children !== 1 ? "ren" : ""})`;
    roomCapacityDisplay.textContent = `Up to ${roomCap} Guest${roomCap > 1 ? "s" : ""}`;

    if (totalG > roomCap) {
      capacityStatusBar.classList.add("capacity-exceeded");
      roomCapacityDisplay.innerHTML = `<span class="text-danger fw-bold">Up to ${roomCap} Guests (Exceeded by ${totalG - roomCap})</span>`;
      return false;
    } else {
      capacityStatusBar.classList.remove("capacity-exceeded");
      return true;
    }
  }

  // =========================================================================
  // 5. Live Sticky Sidebar Price Calculation
  // =========================================================================

  function updateSidebarPricing() {
    const nights = window.calculateNights(state.checkin, state.checkout);

    // Call calculateStayTotal from hotels-data.js
    const breakdown = window.calculateStayTotal(
      state.hotel,
      state.room,
      state.checkin,
      state.checkout,
      state.totalGuests,
      state.extras
    );

    // Update Property Info
    sidebarHotelPhoto.src = `../images/${state.hotel.image}`;
    sidebarHotelPhoto.alt = `${state.hotel.name} exterior`;
    sidebarHotelName.textContent = state.hotel.name;
    sidebarHotelLocation.textContent = `📍 ${state.hotel.location}`;

    // Update Room Info
    sidebarRoomName.textContent = state.room.name;
    sidebarRoomMeta.textContent = `${state.room.bedType} • Max ${state.room.capacity} Guests`;

    // Format readable dates: "Dec 5, 2026"
    const formatReadable = (str) => {
      if (!str) return "-";
      const parts = str.split("-");
      if (parts.length !== 3) return str;
      const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
      return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
    };

    sidebarCheckinDisplay.textContent = formatReadable(state.checkin);
    sidebarCheckoutDisplay.textContent = formatReadable(state.checkout);
    sidebarNightsDisplay.textContent = `${nights} Night${nights > 1 ? "s" : ""}`;
    sidebarGuestsDisplay.textContent = `${state.totalGuests} Guest${state.totalGuests > 1 ? "s" : ""}`;

    // Pricing elements
    priceNights.textContent = `${nights} night${nights > 1 ? "s" : ""}`;
    priceRoomSubtotal.textContent = window.formatPKR(breakdown.roomSubtotal);

    // Seasonal Surcharge
    if (breakdown.seasonSurcharge > 0) {
      seasonRow.classList.remove("d-none");
      seasonLabel.textContent = breakdown.seasonLabel;
      seasonCost.textContent = `+ ${window.formatPKR(breakdown.seasonSurcharge)}`;
    } else {
      seasonRow.classList.add("d-none");
    }

    // Long stay discount
    if (breakdown.longStayDiscount > 0) {
      discountRow.classList.remove("d-none");
      discountLabel.textContent = breakdown.longStayLabel;
      discountAmount.textContent = `- ${window.formatPKR(breakdown.longStayDiscount)}`;
    } else {
      discountRow.classList.add("d-none");
    }

    // Extras in sidebar
    if (breakdown.extrasBreakdown && breakdown.extrasBreakdown.length > 0) {
      extrasSummaryContainer.classList.remove("d-none");
      extrasSummaryContainer.innerHTML = breakdown.extrasBreakdown
        .map(
          (ex) => `
          <div class="np-price-row text-primary">
            <span>+ ${ex.name}</span>
            <span class="fw-semibold">${window.formatPKR(ex.price)}</span>
          </div>
        `
        )
        .join("");
    } else {
      extrasSummaryContainer.classList.add("d-none");
      extrasSummaryContainer.innerHTML = "";
    }

    // Tax & Total
    priceTax.textContent = window.formatPKR(breakdown.tax);
    grandTotal.textContent = window.formatPKR(breakdown.grandTotal);

    return breakdown;
  }

  // =========================================================================
  // 6. Dynamic Additional Guest Fields Management (Step 2)
  // Dynamically adjusts to available slots and strictly prevents adding more
  // guest details than the available guest count (totalGuests - 1)
  // =========================================================================

  function syncAdditionalGuestsList() {
    const maxAdditional = Math.max(0, state.totalGuests - 1);

    // If existing entries exceed max allowed for the current party size, trim them
    if (state.additionalGuests.length > maxAdditional) {
      state.additionalGuests = state.additionalGuests.slice(0, maxAdditional);
    } else {
      // Auto-expand so each available guest slot has an input field ready
      while (state.additionalGuests.length < maxAdditional) {
        state.additionalGuests.push("");
      }
    }

    renderAdditionalGuestInputs();
  }

  function renderAdditionalGuestInputs() {
    const maxAdditional = Math.max(0, state.totalGuests - 1);
    const currentCount = state.additionalGuests.length;

    // Update guest slots counter badge
    if (guestSlotsBadge) {
      if (maxAdditional === 0) {
        guestSlotsBadge.textContent = "Solo Traveler";
        guestSlotsBadge.className = "np-guest-slots-badge";
      } else {
        guestSlotsBadge.textContent = `${currentCount} / ${maxAdditional} Slots`;
        guestSlotsBadge.className = `np-guest-slots-badge ${currentCount >= maxAdditional ? "slots-full" : ""}`;
      }
    }

    // Strictly disable button if slots are full or solo traveler
    if (btnAddGuestField) {
      if (currentCount >= maxAdditional) {
        btnAddGuestField.disabled = true;
        btnAddGuestField.setAttribute("aria-disabled", "true");
        btnAddGuestField.title = maxAdditional === 0
          ? "Party size is 1 guest (Lead guest details above)"
          : `All ${maxAdditional} available guest slots have been allocated`;
      } else {
        btnAddGuestField.disabled = false;
        btnAddGuestField.removeAttribute("aria-disabled");
        const remaining = maxAdditional - currentCount;
        btnAddGuestField.title = `Add another guest (${remaining} remaining)`;
      }
    }

    // Dynamic slot status message
    if (guestSlotNotice) {
      if (maxAdditional === 0) {
        guestSlotNotice.innerHTML = `
          <span class="text-muted">ℹ️ <strong>Solo Traveler:</strong> Your party size is 1 guest. Lead guest details above are sufficient; no additional guest slots available.</span>
        `;
      } else if (currentCount >= maxAdditional) {
        guestSlotNotice.innerHTML = `
          <span class="text-success fw-semibold">✓ All ${maxAdditional} accompanying guest slot(s) for your party of ${state.totalGuests} have been allocated. No further guest details can be added.</span>
        `;
      } else {
        const rem = maxAdditional - currentCount;
        guestSlotNotice.innerHTML = `
          <span class="text-primary">ℹ️ <strong>${rem}</strong> guest slot${rem > 1 ? "s" : ""} remaining for your party of ${state.totalGuests}.</span>
        `;
      }
    }

    // Empty list container render
    if (currentCount === 0) {
      additionalGuestsContainer.innerHTML = `
        <div class="text-muted small p-3 text-center border rounded bg-white">
          ${maxAdditional === 0
            ? "Party size is 1 guest (Lead Guest). No additional guest details required."
            : `All accompanying guest slots have been removed. Click <strong>+ Add Guest Field</strong> above to add up to ${maxAdditional} guest(s).`}
        </div>
      `;
      return;
    }

    additionalGuestsContainer.innerHTML = state.additionalGuests
      .map((name, idx) => `
        <div class="np-guest-row" data-index="${idx}">
          <span class="np-guest-label">Guest #${idx + 2} Full Name:</span>
          <input type="text" class="np-input np-guest-input" placeholder="e.g. Ayesha Farooq" value="${escapeHTML(name)}" data-index="${idx}" aria-label="Guest ${idx + 2} Full Name" maxlength="100" />
          <button type="button" class="np-guest-remove-btn remove-guest-btn" data-index="${idx}" title="Remove guest #${idx + 2}" aria-label="Remove guest ${idx + 2}">
            ✕
          </button>
        </div>
      `)
      .join("");

    // Wire inputs
    additionalGuestsContainer.querySelectorAll(".np-guest-input").forEach((inp) => {
      inp.addEventListener("input", (e) => {
        const index = parseInt(e.target.dataset.index, 10);
        state.additionalGuests[index] = e.target.value;
        inp.classList.remove("is-invalid");
      });
    });

    // Wire remove buttons
    additionalGuestsContainer.querySelectorAll(".remove-guest-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const index = parseInt(e.currentTarget.dataset.index, 10);
        state.additionalGuests.splice(index, 1);
        renderAdditionalGuestInputs();
      });
    });
  }

  if (btnAddGuestField) {
    btnAddGuestField.addEventListener("click", () => {
      const maxAdditional = Math.max(0, state.totalGuests - 1);
      // Strictly prevent adding more guest details than there are guests available
      if (state.additionalGuests.length >= maxAdditional) {
        return;
      }
      state.additionalGuests.push("");
      renderAdditionalGuestInputs();
    });
  }

  // =========================================================================
  // 7. Event Listeners for Step 1 Controls
  // =========================================================================

  // Hotel changed
  stayHotelSelect.addEventListener("change", (e) => {
    const selectedHotelId = e.target.value;
    const newHotel = window.HOTELS.find((h) => h.id === selectedHotelId) || window.HOTELS[0];
    state.hotel = newHotel;

    // Check if previous room exists in new hotel, else select first
    const roomMatch = newHotel.rooms.find((r) => r.id === state.room.id);
    state.room = roomMatch || newHotel.rooms[0];

    populateRoomDropdown(newHotel);
    stayRoomSelect.value = state.room.id;

    checkWinterStatus();
    checkCapacityStatus();
    updateSidebarPricing();
    step1ValidationAlert.classList.add("d-none");
  });

  // Room changed
  stayRoomSelect.addEventListener("change", (e) => {
    const selectedRoomId = e.target.value;
    const newRoom = state.hotel.rooms.find((r) => r.id === selectedRoomId) || state.hotel.rooms[0];
    state.room = newRoom;

    checkCapacityStatus();
    updateSidebarPricing();
    step1ValidationAlert.classList.add("d-none");
  });

  // Checkin changed
  stayCheckin.addEventListener("change", (e) => {
    state.checkin = e.target.value;
    syncCheckoutMin();
    checkWinterStatus();
    updateSidebarPricing();
    step1ValidationAlert.classList.add("d-none");
  });

  // Checkout changed
  stayCheckout.addEventListener("change", (e) => {
    state.checkout = e.target.value;
    updateSidebarPricing();
    step1ValidationAlert.classList.add("d-none");
  });

  // Adults changed
  stayAdults.addEventListener("change", (e) => {
    state.adults = parseInt(e.target.value, 10) || 1;
    checkCapacityStatus();
    syncAdditionalGuestsList();
    updateSidebarPricing();
    step1ValidationAlert.classList.add("d-none");
  });

  // Children changed
  stayChildren.addEventListener("change", (e) => {
    state.children = parseInt(e.target.value, 10) || 0;
    checkCapacityStatus();
    syncAdditionalGuestsList();
    updateSidebarPricing();
    step1ValidationAlert.classList.add("d-none");
  });

  // Extras checkboxes
  extraBreakfast.addEventListener("change", (e) => {
    state.extras.breakfast = e.target.checked;
    updateSidebarPricing();
  });

  extraAirport.addEventListener("change", (e) => {
    state.extras.airportPickup = e.target.checked;
    updateSidebarPricing();
  });

  extraBed.addEventListener("change", (e) => {
    state.extras.extraBed = e.target.checked;
    updateSidebarPricing();
  });

  // =========================================================================
  // 8. Step Navigation & Validation Logic
  // =========================================================================

  function setStep(stepNum) {
    state.currentStep = stepNum;

    // Toggle panels
    step1Panel.classList.toggle("d-none", stepNum !== 1);
    step2Panel.classList.toggle("d-none", stepNum !== 2);
    step3Panel.classList.toggle("d-none", stepNum !== 3);
    confirmationPanel.classList.add("d-none");

    // Update Progress Indicator
    [stepIndicator1, stepIndicator2, stepIndicator3].forEach((ind, i) => {
      const stepIndex = i + 1;
      ind.classList.remove("active", "completed");
      if (stepIndex === stepNum) {
        ind.classList.add("active");
      } else if (stepIndex < stepNum) {
        ind.classList.add("completed");
      }
    });

    // Scroll to top of step card smoothly
    const mainSection = document.querySelector(".np-res-main-section");
    if (mainSection) {
      window.scrollTo({
        top: mainSection.offsetTop - 70,
        behavior: "smooth"
      });
    }
  }

  // --- Step 1 Validation & Proceed to Step 2 ---
  btnToStep2.addEventListener("click", () => {
    const isCapacityValid = checkCapacityStatus();
    const isWinterOpen = checkWinterStatus();
    const nights = window.calculateNights(state.checkin, state.checkout);

    const errors = [];

    if (!state.checkin || !state.checkout) {
      errors.push("Please enter both check-in and check-out dates.");
    } else if (state.checkout <= state.checkin) {
      errors.push("Check-out date must be at least one day after check-in.");
    } else if (nights < 1) {
      errors.push("The stay must be for at least one night.");
    }

    if (!isCapacityValid) {
      errors.push(`Your party of ${state.totalGuests} guests exceeds the selected room capacity (${state.room.capacity} guests). Please choose a larger room tier or decrease guest party size.`);
    }

    if (!isWinterOpen) {
      errors.push(`Selected hotel (${state.hotel.name}) is closed for the winter season (Dec-Feb). Please choose different dates or select a year-round hotel.`);
    }

    if (errors.length > 0) {
      step1ValidationAlert.classList.remove("d-none");
      step1ValidationAlert.innerHTML = `<strong>Please correct the following:</strong><ul class="mb-0 mt-1 ps-3">${errors.map((e) => `<li>${e}</li>`).join("")}</ul>`;
      step1ValidationAlert.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    step1ValidationAlert.classList.add("d-none");
    syncAdditionalGuestsList();
    setStep(2);
  });

  // --- Back to Step 1 ---
  btnBackToStep1.addEventListener("click", () => {
    setStep(1);
  });

  // --- Pakistani Phone & CNIC Formatter Helpers ---
  leadGuestPhone.addEventListener("input", (e) => {
    let val = e.target.value.trim();
    // Clear field-level error on typing
    leadGuestPhone.classList.remove("is-invalid");
    leadGuestPhoneError.classList.remove("visible");
  });

  leadGuestCnic.addEventListener("input", (e) => {
    // Auto-hyphenate CNIC: 12345-1234567-1
    let val = e.target.value.replace(/\D/g, "");
    if (val.length > 13) val = val.substring(0, 13);
    
    let formatted = val;
    if (val.length > 5 && val.length <= 12) {
      formatted = `${val.substring(0, 5)}-${val.substring(5)}`;
    } else if (val.length > 12) {
      formatted = `${val.substring(0, 5)}-${val.substring(5, 12)}-${val.substring(12, 13)}`;
    }
    e.target.value = formatted;
    leadGuestCnic.classList.remove("is-invalid");
    leadGuestCnicError.classList.remove("visible");
  });

  // --- Step 2 Validation & Proceed to Step 3 ---
  btnToStep3.addEventListener("click", () => {
    const nameVal = leadGuestName.value.trim();
    const emailVal = leadGuestEmail.value.trim();
    const phoneVal = leadGuestPhone.value.trim();
    const cnicVal = leadGuestCnic.value.trim();

    let hasErrors = false;
    const errorsList = [];

    // Reset inline errors
    [leadGuestName, leadGuestEmail, leadGuestPhone, leadGuestCnic].forEach((el) => el.classList.remove("is-invalid"));
    [leadGuestNameError, leadGuestEmailError, leadGuestPhoneError, leadGuestCnicError].forEach((el) => el.classList.remove("visible"));

    // 1. Lead Name
    if (!nameVal || nameVal.length < 2) {
      leadGuestName.classList.add("is-invalid");
      leadGuestNameError.textContent = "Please enter the lead guest's full name (at least 2 characters).";
      leadGuestNameError.classList.add("visible");
      errorsList.push("Lead guest name is required.");
      hasErrors = true;
    }

    // 2. Email Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailVal || !emailRegex.test(emailVal)) {
      leadGuestEmail.classList.add("is-invalid");
      leadGuestEmailError.textContent = "Please provide a valid email address (e.g. name@domain.pk).";
      leadGuestEmailError.classList.add("visible");
      errorsList.push("A valid email address is required.");
      hasErrors = true;
    }

    // 3. Pakistani Phone Validation: +92 3XX XXXXXXX or 03XX XXXXXXX
    // Allows optional spaces, dashes, or plain digits
    const cleanedPhone = phoneVal.replace(/[\s-]/g, "");
    const pkPhoneRegex = /^(?:\+92|0092|0)?3[0-9]{9}$/;
    if (!phoneVal || !pkPhoneRegex.test(cleanedPhone)) {
      leadGuestPhone.classList.add("is-invalid");
      leadGuestPhoneError.textContent = "Please provide a valid Pakistani mobile number starting with +92 3XX or 03XX (e.g. +92 300 1234567).";
      leadGuestPhoneError.classList.add("visible");
      errorsList.push("Valid Pakistani mobile number is required.");
      hasErrors = true;
    }

    // 4. Optional CNIC Validation: if provided, must be 13 digits (XXXXX-XXXXXXX-X)
    if (cnicVal) {
      const cnicRegex = /^\d{5}-\d{7}-\d{1}$/;
      if (!cnicRegex.test(cnicVal)) {
        leadGuestCnic.classList.add("is-invalid");
        leadGuestCnicError.textContent = "CNIC format must be 12345-1234567-1 (13 digits).";
        leadGuestCnicError.classList.add("visible");
        errorsList.push("CNIC format must match 12345-1234567-1.");
        hasErrors = true;
      }
    }

    // 5. Additional Guests Validation (Do not allow more than available slots)
    const maxAdditional = Math.max(0, state.totalGuests - 1);
    const guestInputs = additionalGuestsContainer.querySelectorAll(".np-guest-input");

    if (guestInputs.length > maxAdditional) {
      errorsList.push(`You cannot enter details for more guests than your party size allows (Maximum ${maxAdditional} additional guest${maxAdditional !== 1 ? "s" : ""}).`);
      hasErrors = true;
    }

    guestInputs.forEach((inp, idx) => {
      if (!inp.value.trim()) {
        inp.classList.add("is-invalid");
        errorsList.push(`Please provide the full name for Guest #${idx + 2}, or remove the slot.`);
        hasErrors = true;
      } else {
        inp.classList.remove("is-invalid");
      }
    });

    if (hasErrors) {
      step2ValidationAlert.classList.remove("d-none");
      step2ValidationAlert.innerHTML = `<strong>Please fix the errors below:</strong><ul class="mb-0 mt-1 ps-3">${errorsList.map((e) => `<li>${e}</li>`).join("")}</ul>`;
      step2ValidationAlert.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    step2ValidationAlert.classList.add("d-none");

    // Save lead guest in state
    state.leadGuest = {
      name: nameVal,
      email: emailVal,
      phone: phoneVal,
      cnic: cnicVal,
      nationality: leadGuestNationality.value,
      arrivalTime: estimatedArrival.value,
      specialRequests: specialRequests.value.trim()
    };

    // Gather additional guest names (strictly capped at maxAdditional)
    state.additionalGuests = Array.from(guestInputs)
      .slice(0, maxAdditional)
      .map((i) => i.value.trim())
      .filter((n) => n.length > 0);

    // Populate Step 3 Review Card
    populateStep3Review();
    setStep(3);
  });

  // --- Back to Step 2 ---
  btnBackToStep2.addEventListener("click", () => {
    setStep(2);
  });

  // =========================================================================
  // 9. Step 3: Populate Review Card
  // =========================================================================

  function populateStep3Review() {
    const nights = window.calculateNights(state.checkin, state.checkout);
    const breakdown = updateSidebarPricing();

    reviewHotelName.textContent = state.hotel.name;
    reviewHotelLocation.textContent = `📍 ${state.hotel.location}`;
    reviewRoomName.textContent = state.room.name;
    reviewRoomBed.textContent = `${state.room.bedType} (Max ${state.room.capacity} Guests)`;
    reviewDates.textContent = `${state.checkin} to ${state.checkout}`;
    reviewNights.textContent = `${nights} Night${nights > 1 ? "s" : ""}`;
    reviewGuests.textContent = `${state.totalGuests} Guests (${state.adults} Adults, ${state.children} Children)`;

    reviewLeadName.textContent = state.leadGuest.name;
    reviewLeadContact.textContent = `${state.leadGuest.email} • ${state.leadGuest.phone}`;
    reviewLeadCnic.textContent = state.leadGuest.cnic || "Not Provided";
    reviewLeadNationality.textContent = state.leadGuest.nationality;
    reviewArrival.textContent = state.leadGuest.arrivalTime;

    if (state.additionalGuests && state.additionalGuests.length > 0) {
      reviewAdditionalGuests.innerHTML = state.additionalGuests
        .map((g, idx) => `<span class="badge bg-light text-dark border me-1">${idx + 2}. ${escapeHTML(g)}</span>`)
        .join("");
    } else {
      reviewAdditionalGuests.textContent = "None specified";
    }

    // Review Extras
    if (breakdown.extrasBreakdown && breakdown.extrasBreakdown.length > 0) {
      reviewExtrasList.innerHTML = breakdown.extrasBreakdown
        .map((ex) => `<div class="text-success fw-semibold">✓ ${ex.name} (${window.formatPKR(ex.price)})</div>`)
        .join("");
    } else {
      reviewExtrasList.innerHTML = '<span class="text-muted">No optional extras selected</span>';
    }

    // Special Requests
    if (state.leadGuest.specialRequests) {
      reviewSpecialRequests.textContent = state.leadGuest.specialRequests;
    } else {
      reviewSpecialRequests.textContent = "None specified";
    }
  }

  // =========================================================================
  // 10. Step 3: Confirm & Complete Reservation
  // =========================================================================

  btnConfirmReservation.addEventListener("click", () => {
    termsAgreeError.classList.remove("visible");
    step3ValidationAlert.classList.add("d-none");

    if (!termsAgree.checked) {
      termsAgreeError.textContent = "You must agree to the Booking Terms and prototype notice to confirm your reservation.";
      termsAgreeError.classList.add("visible");
      step3ValidationAlert.classList.remove("d-none");
      step3ValidationAlert.textContent = "Please agree to the booking terms checkbox before proceeding.";
      step3ValidationAlert.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    // Get selected payment preference
    const selectedPayRadio = document.querySelector('input[name="paymentMethod"]:checked');
    state.paymentMethod = selectedPayRadio ? selectedPayRadio.value : "Pay at Hotel";

    // 1. Generate 6-character random alphanumeric reference: NP-STAY-XXXXXX
    const generateRefCode = () => {
      const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // readable chars
      let code = "";
      for (let i = 0; i < 6; i++) {
        code += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      return `NP-STAY-${code}`;
    };

    const refCode = generateRefCode();
    const nights = window.calculateNights(state.checkin, state.checkout);
    const pricing = window.calculateStayTotal(
      state.hotel,
      state.room,
      state.checkin,
      state.checkout,
      state.totalGuests,
      state.extras
    );

    // 2. Build reservation record
    const reservation = {
      reference: refCode,
      createdAt: new Date().toISOString(),
      status: "Confirmed",
      hotelId: state.hotel.id,
      hotelName: state.hotel.name,
      hotelLocation: state.hotel.location,
      hotelImage: state.hotel.image,
      roomId: state.room.id,
      roomName: state.room.name,
      checkin: state.checkin,
      checkout: state.checkout,
      nights: nights,
      adults: state.adults,
      children: state.children,
      totalGuests: state.totalGuests,
      leadGuest: { ...state.leadGuest },
      additionalGuests: [...state.additionalGuests],
      extras: { ...state.extras },
      pricing: pricing,
      paymentMethod: state.paymentMethod
    };

    // 3. Save reservation into localStorage
    saveReservation(reservation);
    state.confirmedReservation = reservation;

    // 4. Display confirmation voucher panel
    displayConfirmationVoucher(reservation);
  });

  function saveReservation(reservation) {
    try {
      const existing = getSavedReservations();
      existing.unshift(reservation);
      localStorage.setItem(STORAGE_KEY_RESERVATIONS, JSON.stringify(existing));
    } catch (e) {
      console.warn("Could not save reservation to localStorage:", e);
    }
  }

  function getSavedReservations() {
    try {
      const data = localStorage.getItem(STORAGE_KEY_RESERVATIONS);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.warn("Could not read reservations from localStorage:", e);
      return [];
    }
  }

  function updateStoredReservation(updatedReservation) {
    try {
      const existing = getSavedReservations();
      const index = existing.findIndex((r) => r.reference === updatedReservation.reference);
      if (index !== -1) {
        existing[index] = updatedReservation;
        localStorage.setItem(STORAGE_KEY_RESERVATIONS, JSON.stringify(existing));
      }
    } catch (e) {
      console.warn("Could not update reservation:", e);
    }
  }

  function displayConfirmationVoucher(res) {
    // Hide form steps
    step1Panel.classList.add("d-none");
    step2Panel.classList.add("d-none");
    step3Panel.classList.add("d-none");
    confirmationPanel.classList.remove("d-none");

    // Update Progress Indicator
    [stepIndicator1, stepIndicator2, stepIndicator3].forEach((ind) => {
      ind.classList.remove("active");
      ind.classList.add("completed");
    });

    // Populate Voucher Fields
    confirmRefCode.textContent = res.reference;
    voucherHotel.textContent = `${res.hotelName} (${res.hotelLocation})`;
    voucherRoom.textContent = res.roomName;
    voucherDates.textContent = `${res.checkin} to ${res.checkout} (${res.nights} Nights)`;
    voucherGuests.textContent = `${res.totalGuests} Guests (${res.adults} Adults, ${res.children} Children)`;
    voucherLead.textContent = res.leadGuest.name;
    voucherContact.textContent = `${res.leadGuest.phone} | ${res.leadGuest.email}`;
    voucherPayment.textContent = `${res.paymentMethod} (Prototype)`;
    voucherTotal.textContent = window.formatPKR(res.pricing.grandTotal);

    // Scroll to confirmation
    confirmationPanel.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // --- Copy Reference Code ---
  btnCopyRef.addEventListener("click", () => {
    const code = confirmRefCode.textContent;
    navigator.clipboard.writeText(code).then(() => {
      const originalText = btnCopyRef.textContent;
      btnCopyRef.textContent = "Copied!";
      btnCopyRef.classList.replace("np-btn-secondary", "np-btn-primary");
      setTimeout(() => {
        btnCopyRef.textContent = originalText;
        btnCopyRef.classList.replace("np-btn-primary", "np-btn-secondary");
      }, 2000);
    });
  });

  // --- Print Voucher ---
  btnPrintVoucher.addEventListener("click", () => {
    window.print();
  });

  // --- Book Another Stay ---
  btnBookAnother.addEventListener("click", () => {
    // Reset fields
    leadGuestName.value = "";
    leadGuestEmail.value = "";
    leadGuestPhone.value = "";
    leadGuestCnic.value = "";
    specialRequests.value = "";
    termsAgree.checked = false;
    extraBreakfast.checked = false;
    extraAirport.checked = false;
    extraBed.checked = false;
    state.extras = { breakfast: false, airportPickup: false, extraBed: false };
    state.additionalGuests = [];
    syncAdditionalGuestsList();
    setStep(1);
    updateSidebarPricing();
  });

  // =========================================================================
  // 11. "Find My Reservation" Lookup & Cancel Management
  // =========================================================================

  findResForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const refQuery = lookupRefInput.value.trim().toUpperCase();
    const emailQuery = lookupEmailInput.value.trim().toLowerCase();

    lookupResultContainer.classList.remove("d-none");

    if (!refQuery || !emailQuery) {
      lookupResultContainer.innerHTML = `
        <div class="np-inline-error">
          Please enter both the Reservation Reference code (e.g. NP-STAY-XXXXXX) and your Email Address.
        </div>
      `;
      return;
    }

    const allReservations = getSavedReservations();
    const match = allReservations.find(
      (r) => r.reference.toUpperCase() === refQuery && r.leadGuest.email.trim().toLowerCase() === emailQuery
    );

    if (!match) {
      lookupResultContainer.innerHTML = `
        <div class="np-inline-error">
          No reservation found matching reference <strong>${escapeHTML(refQuery)}</strong> and email <strong>${escapeHTML(emailQuery)}</strong>. Please verify your reference and email address.
        </div>
      `;
      return;
    }

    renderLookupCard(match);
  });

  function renderLookupCard(res) {
    const isCancelled = res.status === "Cancelled";

    lookupResultContainer.innerHTML = `
      <div class="np-lookup-result ${isCancelled ? "is-cancelled" : ""}">
        <div class="d-flex justify-content-between align-items-start flex-wrap gap-2 mb-2">
          <div>
            <span class="badge ${isCancelled ? "bg-danger" : "bg-success"} text-white me-2">
              ${res.status}
            </span>
            <strong class="fs-6">${res.reference}</strong>
            <span class="text-muted small ms-2">• Booked on ${new Date(res.createdAt).toLocaleDateString()}</span>
          </div>
          <div class="fw-bold fs-6 text-primary">
            ${window.formatPKR(res.pricing.grandTotal)}
          </div>
        </div>

        <div class="row g-2 small mt-2">
          <div class="col-sm-6">
            <strong>Lodge:</strong> ${res.hotelName}
          </div>
          <div class="col-sm-6">
            <strong>Room:</strong> ${res.roomName}
          </div>
          <div class="col-sm-6">
            <strong>Dates:</strong> ${res.checkin} to ${res.checkout} (${res.nights} Nights)
          </div>
          <div class="col-sm-6">
            <strong>Guests:</strong> ${res.totalGuests} Guests (${res.adults} Adults, ${res.children} Children)
          </div>
          <div class="col-sm-6">
            <strong>Lead Guest:</strong> ${res.leadGuest.name} (${res.leadGuest.phone})
          </div>
          <div class="col-sm-6">
            <strong>Payment:</strong> ${res.paymentMethod}
          </div>
        </div>

        ${
          !isCancelled
            ? `
          <div class="mt-3 pt-2 border-top d-flex justify-content-between align-items-center flex-wrap gap-2">
            <span class="text-muted small">Need to change plans? You can cancel without penalty.</span>
            <button type="button" class="np-btn np-btn-danger np-btn-sm" id="btnCancelRes" data-ref="${res.reference}">
              Cancel This Reservation
            </button>
          </div>
        `
            : `
          <div class="mt-3 pt-2 border-top text-danger small">
            ⚠️ This reservation was marked as cancelled. No room is held for this booking.
          </div>
        `
        }
      </div>
    `;

    // Wire cancellation button
    const cancelBtn = lookupResultContainer.querySelector("#btnCancelRes");
    if (cancelBtn) {
      cancelBtn.addEventListener("click", () => {
        const confirmCancel = window.confirm(
          `Are you sure you want to cancel your reservation at ${res.hotelName} (Ref: ${res.reference})? This action cannot be undone.`
        );
        if (confirmCancel) {
          res.status = "Cancelled";
          updateStoredReservation(res);
          renderLookupCard(res);
        }
      });
    }
  }

  // =========================================================================
  // 12. Utility Helper
  // =========================================================================

  function escapeHTML(str) {
    if (!str) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  // =========================================================================
  // 13. Initialization Run
  // =========================================================================
  
  populateHotelDropdown();
  populateRoomDropdown(state.hotel);
  stayHotelSelect.value = state.hotel.id;
  stayRoomSelect.value = state.room.id;

  stayCheckin.value = state.checkin;
  stayCheckin.min = minCheckinDate;
  syncCheckoutMin();
  stayCheckout.value = state.checkout;

  stayAdults.value = String(state.adults);
  stayChildren.value = String(state.children);

  checkWinterStatus();
  checkCapacityStatus();
  syncAdditionalGuestsList();
  updateSidebarPricing();
});
