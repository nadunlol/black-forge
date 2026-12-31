// Dark mode for every page. Load in <head> so the theme is set before the page is drawn.
(function () {
  const root = document.documentElement;

  function savedTheme() {
    try { return localStorage.getItem('theme'); } catch (e) { return null; }
  }

  // Use the visitor's last choice; otherwise follow their device setting
  const deviceDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  root.setAttribute('data-bs-theme', savedTheme() || (deviceDark ? 'dark' : 'light'));

  document.addEventListener('DOMContentLoaded', function () {
    const menu = document.querySelector('.navbar .navbar-nav');
    if (!menu) return;

    const item = document.createElement('li');
    item.className = 'nav-item ms-lg-3 d-flex align-items-center';
    item.innerHTML = '<button type="button" class="theme-toggle"><i aria-hidden="true"></i></button>';
    menu.appendChild(item);

    const button = item.querySelector('button');
    const icon = item.querySelector('i');

    function updateButton() {
      const dark = root.getAttribute('data-bs-theme') === 'dark';
      const label = dark ? 'Switch to light mode' : 'Switch to dark mode';
      icon.className = dark ? 'fas fa-sun' : 'fas fa-moon';
      button.setAttribute('aria-label', label);
      button.title = label;
    }

    button.addEventListener('click', function () {
      const next = root.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-bs-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) { /* choice just isn't remembered */ }
      updateButton();
    });

    updateButton();
  });
})();
