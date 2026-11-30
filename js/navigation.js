/**
 * js/navigation.js
 * Universal Site Navigation and Offcanvas Directory Controller
 * Supports instant search filtering across all 15 site pages and active page highlighting.
 * Designed for NorthPeak Tours (A_Group5_NorthPeak)
 */

(function () {
  'use strict';

  function initNavigation() {
    // 1. Highlight Active Page in Dropdowns and Offcanvas Menu
    try {
      const currentPath = window.location.pathname;
      const currentPage = currentPath.substring(currentPath.lastIndexOf('/') + 1) || 'index.html';

      // Mark links in offcanvas menu
      const offcanvasLinks = document.querySelectorAll('.np-menu-page-link');
      offcanvasLinks.forEach((link) => {
        const href = link.getAttribute('href') || '';
        const targetPage = href.substring(href.lastIndexOf('/') + 1);

        if (targetPage && (targetPage === currentPage || (currentPage === '' && targetPage === 'index.html'))) {
          link.classList.add('active');
          const badge = link.querySelector('.np-menu-page-badge');
          if (badge) {
            badge.textContent = 'Current';
            badge.classList.add('bg-success', 'text-white');
          }
        }
      });

      // Mark links in desktop dropdowns
      const dropdownLinks = document.querySelectorAll('.np-dropdown-item');
      dropdownLinks.forEach((link) => {
        const href = link.getAttribute('href') || '';
        const targetPage = href.substring(href.lastIndexOf('/') + 1);

        if (targetPage && targetPage === currentPage) {
          link.classList.add('active');
          // Also highlight parent dropdown toggle
          const parentDropdown = link.closest('.dropdown');
          if (parentDropdown) {
            const toggle = parentDropdown.querySelector('.dropdown-toggle');
            if (toggle) {
              toggle.classList.add('active');
            }
          }
        }
      });
    } catch (e) {
      console.warn('Navigation active page highlighting encountered a non-critical error:', e);
    }

    // 2. Live Search Filter for 15-Page Offcanvas Directory
    const searchInput = document.getElementById('npMenuSearch');
    if (searchInput) {
      searchInput.addEventListener('input', function (e) {
        const query = (e.target.value || '').trim().toLowerCase();
        const categories = document.querySelectorAll('.np-menu-category');
        let totalVisible = 0;

        categories.forEach((cat) => {
          let visibleInCategory = 0;
          const items = cat.querySelectorAll('.np-menu-page-link');

          items.forEach((item) => {
            const title = (item.querySelector('.np-menu-page-name')?.textContent || '').toLowerCase();
            const desc = (item.querySelector('.np-menu-page-desc')?.textContent || '').toLowerCase();
            const badge = (item.querySelector('.np-menu-page-badge')?.textContent || '').toLowerCase();
            const keywords = item.getAttribute('data-keywords') || '';

            const isMatch = !query || title.includes(query) || desc.includes(query) || badge.includes(query) || keywords.includes(query);

            if (isMatch) {
              item.style.display = 'flex';
              visibleInCategory++;
              totalVisible++;
            } else {
              item.style.display = 'none';
            }
          });

          // Show or hide entire category if none of its items matched
          if (visibleInCategory === 0 && query) {
            cat.style.display = 'none';
          } else {
            cat.style.display = 'block';
          }
        });

        // Toggle "No pages found" state
        let noResults = document.getElementById('npMenuNoResults');
        if (!noResults) {
          noResults = document.createElement('div');
          noResults.id = 'npMenuNoResults';
          noResults.className = 'text-center py-4 text-muted small';
          noResults.innerHTML = `
            <div class="fs-4 mb-1">🔍</div>
            <strong>No matching pages found</strong>
            <p class="m-0 mt-1">Try searching for "stays", "tour", "meal", "jeep", "faqs", or "contact".</p>
          `;
          const container = document.getElementById('npMenuCategoriesContainer');
          if (container) {
            container.appendChild(noResults);
          }
        }

        if (totalVisible === 0 && query) {
          noResults.style.display = 'block';
        } else if (noResults) {
          noResults.style.display = 'none';
        }
      });
    }
  }

  // Auto-init on DOM readiness
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initNavigation);
  } else {
    initNavigation();
  }
})();
