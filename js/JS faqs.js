// ==========================================================================
// North Peak - FAQs Page Scripts
// Features:
//   1. Accessible accordion expand/collapse per question
//   2. Expand All / Collapse All controls for visible items
//   3. Combined category filter + live keyword search
//   4. Empty-state reset helper
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
  const faqItems = Array.from(document.querySelectorAll(".faq-item"));
  const filterButtons = document.querySelectorAll(".faq-filter-btn");
  const searchInput = document.getElementById("faq-search-input");
  const clearSearchBtn = document.getElementById("faq-search-clear");
  const expandAllBtn = document.getElementById("expand-all-btn");
  const collapseAllBtn = document.getElementById("collapse-all-btn");
  const faqCountEl = document.getElementById("faq-count");
  const faqEmptyEl = document.getElementById("faq-empty");
  const resetBtn = document.getElementById("faq-reset-btn");

  let activeCategory = "all";

  // Toggle open/closed state for a single FAQ item
  function setItemExpanded(item, expanded) {
    const button = item.querySelector(".faq-question");
    const panel = item.querySelector(".faq-answer");
    const icon = item.querySelector(".faq-icon");

    item.classList.toggle("open", expanded);
    if (button) {
      button.setAttribute("aria-expanded", String(expanded));
    }
    if (panel) {
      panel.hidden = !expanded;
    }
    if (icon) {
      icon.textContent = expanded ? "\u2212" : "+";
    }
  }

  // Accordion click behavior
  faqItems.forEach((item) => {
    const button = item.querySelector(".faq-question");
    if (!button) return;

    button.addEventListener("click", () => {
      const isExpanded = button.getAttribute("aria-expanded") === "true";
      setItemExpanded(item, !isExpanded);
    });
  });

  // Apply both category filter and search query
  function applyFilters() {
    const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
    let visibleCount = 0;

    faqItems.forEach((item) => {
      const category = item.dataset.category || "";
      const matchesCategory = activeCategory === "all" || category === activeCategory;
      const itemText = item.textContent.toLowerCase();
      const matchesQuery = !query || itemText.includes(query);

      const isVisible = matchesCategory && matchesQuery;
      item.classList.toggle("is-hidden", !isVisible);
      if (isVisible) {
        visibleCount += 1;
      }
    });

    if (faqCountEl) {
      faqCountEl.textContent = `Showing ${visibleCount} of ${faqItems.length} questions`;
    }
    if (faqEmptyEl) {
      faqEmptyEl.hidden = visibleCount > 0;
    }
    if (clearSearchBtn) {
      clearSearchBtn.hidden = query.length === 0;
    }
  }

  // Category filter buttons
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");
      activeCategory = button.dataset.category || "all";
      applyFilters();
    });
  });

  // Live keyword search
  if (searchInput) {
    searchInput.addEventListener("input", applyFilters);
  }

  if (clearSearchBtn) {
    clearSearchBtn.addEventListener("click", () => {
      if (searchInput) {
        searchInput.value = "";
        searchInput.focus();
      }
      applyFilters();
    });
  }

  // Expand / Collapse all currently visible FAQ items
  if (expandAllBtn) {
    expandAllBtn.addEventListener("click", () => {
      faqItems.forEach((item) => {
        if (!item.classList.contains("is-hidden")) {
          setItemExpanded(item, true);
        }
      });
    });
  }

  if (collapseAllBtn) {
    collapseAllBtn.addEventListener("click", () => {
      faqItems.forEach((item) => {
        if (!item.classList.contains("is-hidden")) {
          setItemExpanded(item, false);
        }
      });
    });
  }

  // Reset filters from empty state
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      activeCategory = "all";
      filterButtons.forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.category === "all");
      });
      if (searchInput) {
        searchInput.value = "";
      }
      applyFilters();
    });
  }

  // Open the first FAQ item by default so visitors see how answers appear
  if (faqItems.length > 0) {
    setItemExpanded(faqItems[0], true);
  }
  applyFilters();
});
