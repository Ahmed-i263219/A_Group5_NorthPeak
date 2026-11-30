// ==========================================================================
// North Peak - Shared Site Scripts
// Handles responsive navigation toggle and footer copyright year.
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.getElementById("nav-toggle");
  const navLinks = document.getElementById("nav-links");
  const yearSpan = document.getElementById("current-year");

  if (yearSpan) {
    yearSpan.textContent = String(new Date().getFullYear());
  }

  if (!navToggle || !navLinks) {
    return;
  }

  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Close the mobile menu after selecting a link
  navLinks.addEventListener("click", (event) => {
    if (event.target.classList.contains("nav-link") && navLinks.classList.contains("open")) {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });

  // Close mobile menu when pressing Escape
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navLinks.classList.contains("open")) {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
});
