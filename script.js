(() => {
  'use strict';

  // Mobile navigation drawer
  const navToggle = document.getElementById('nav-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  if (navToggle && mobileDrawer) {
    const closeDrawer = () => {
      mobileDrawer.hidden = true;
      navToggle.setAttribute('aria-expanded', 'false');
    };

    navToggle.addEventListener('click', () => {
      const nextOpen = mobileDrawer.hidden;
      mobileDrawer.hidden = !nextOpen;
      navToggle.setAttribute('aria-expanded', String(nextOpen));
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !mobileDrawer.hidden) {
        closeDrawer();
        navToggle.focus();
      }
    });
  }

  // Interactive UI Preview tiles
  const demoTiles = document.querySelectorAll('[data-demo-tile]');
  const activeCountEl = document.getElementById('demo-active-count');

  const updateDemoCount = () => {
    if (!activeCountEl) return;
    let active = 0;
    demoTiles.forEach((tile) => {
      if (tile.classList.contains('is-on')) active++;
    });
    activeCountEl.textContent = `${active} / ${demoTiles.length} Active`;
  };

  demoTiles.forEach((tile) => {
    tile.addEventListener('click', () => {
      const isOn = tile.classList.toggle('is-on');
      tile.setAttribute('aria-pressed', String(isOn));
      const label = tile.querySelector('.tile-state-label');
      if (label) label.textContent = isOn ? 'ON' : 'OFF';
      updateDemoCount();
    });
  });
  updateDemoCount();

  // Instant download feedback toast
  const toastEl = document.getElementById('download-toast');
  const toastMsg = document.getElementById('toast-message');
  let toastTimer = null;

  const showToast = (message) => {
    if (!toastEl || !toastMsg) return;
    toastMsg.textContent = message;
    toastEl.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3600);
  };

  document.querySelectorAll('.download-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const label = btn.getAttribute('data-file-label') || 'file';
      showToast(`Downloading ${label}...`);
    });
  });
})();
