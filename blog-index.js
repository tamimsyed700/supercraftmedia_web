// Supercraft Media — Blog Index Interactions (mobile navigation dialog)

(() => {
  'use strict';

  const menuOpenBtn = document.getElementById('menu-open-btn');
  const menuCloseBtn = document.getElementById('menu-close-btn');
  const mobileDialog = document.getElementById('mobile-nav-dialog');

  if (menuOpenBtn && menuCloseBtn && mobileDialog) {
    menuOpenBtn.addEventListener('click', () => {
      if (typeof mobileDialog.showModal === 'function') {
        mobileDialog.showModal();
        menuOpenBtn.setAttribute('aria-expanded', 'true');
      }
    });
    menuCloseBtn.addEventListener('click', () => mobileDialog.close());
    mobileDialog.addEventListener('close', () => menuOpenBtn.setAttribute('aria-expanded', 'false'));
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      mobileDialog.addEventListener('click', (e) => {
        if (e.target === mobileDialog) mobileDialog.close();
      });
    }
    mobileDialog.querySelectorAll('[data-close-nav]').forEach((a) => {
      a.addEventListener('click', () => mobileDialog.close());
    });
  }
})();
