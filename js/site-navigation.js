(function () {
  'use strict';

  const scriptUrl = document.currentScript.src;
  const stylesheet = document.createElement('link');
  stylesheet.rel = 'stylesheet';
  stylesheet.href = new URL('../css/site-navigation.css', scriptUrl).href;
  document.head.appendChild(stylesheet);

  const sections = [
    {
      title: 'Explore',
      pages: [
        { title: 'Home', path: 'index.html' },
        { title: 'Featured Destinations', path: 'pages/destination.html' },
        { title: 'Tour Details', path: 'pages/tour.html' },
        { title: 'Transport', path: 'pages/transport.html' }
      ]
    },
    {
      title: 'Stays',
      pages: [
        { title: 'Northern Valley Stays', path: 'pages/stays.html' },
        { title: 'Stays Directory', path: 'pages/stays-directory.html' },
        { title: 'Hotel Details', path: 'pages/hotel-details.html' },
        { title: 'Room Details', path: 'pages/room-details.html' },
        { title: 'Stay Reservation', path: 'pages/stay-reservation.html' }
      ]
    },
    {
      title: 'Food',
      pages: [
        { title: 'Local Cuisine & Dining', path: 'dining.html' },
        { title: 'KKH Snack Stopovers', path: 'snacks.html' },
        { title: 'Meal Planner', path: 'meal-planner.html' }
      ]
    },
    {
      title: 'Help & Information',
      pages: [
        { title: 'Reviews & Gallery', path: 'pages/reviews-gallery.html' },
        { title: 'FAQs', path: 'pages/faqs.html' },
        { title: 'About & Contact', path: 'pages/about-contact.html' }
      ]
    }
  ];

  const isInPagesDirectory = /\/pages\/[^/]+$/.test(window.location.pathname);
  const siteRoot = isInPagesDirectory ? '../' : '';
  const currentPath = window.location.pathname.replace(/\/+$/, '');
  const navigation = document.createElement('div');
  navigation.className = 'np-site-navigation';

  const brand = document.createElement('a');
  brand.className = 'np-site-navigation-brand';
  brand.href = siteRoot + 'index.html';
  brand.textContent = 'NorthPeak ';
  const brandAccent = document.createElement('span');
  brandAccent.textContent = 'Tours';
  brand.appendChild(brandAccent);
  navigation.appendChild(brand);

  const menu = document.createElement('details');
  menu.className = 'np-site-navigation-menu';
  const summary = document.createElement('summary');
  summary.textContent = 'Browse all pages';
  menu.appendChild(summary);

  const panel = document.createElement('div');
  panel.className = 'np-site-navigation-panel';
  panel.setAttribute('aria-label', 'All website pages');

  sections.forEach((section) => {
    const group = document.createElement('section');
    group.className = 'np-site-navigation-group';

    const heading = document.createElement('h2');
    heading.textContent = section.title;
    group.appendChild(heading);

    const list = document.createElement('ul');
    section.pages.forEach((page) => {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = siteRoot + page.path;
      link.textContent = page.title;

      const targetPath = new URL(link.href, window.location.href).pathname.replace(/\/+$/, '');
      if (targetPath === currentPath || (!currentPath && page.path === 'index.html')) {
        link.className = 'is-current';
        link.setAttribute('aria-current', 'page');
      }

      item.appendChild(link);
      list.appendChild(item);
    });

    group.appendChild(list);
    panel.appendChild(group);
  });

  menu.appendChild(panel);
  navigation.appendChild(menu);
  document.body.insertBefore(navigation, document.body.firstChild);
})();
