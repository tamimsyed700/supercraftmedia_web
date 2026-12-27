// Supercraft Media — Nano Banana 3 Small Business Guide Interactions (zero dependencies)

const MAKE_WEBHOOK_URL = 'https://hook.us2.make.com/qw5v4hojglthjysrk8itk699yyl2xo2o';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

(() => {
  'use strict';

  /* -------------------------------------------------------------------------
   * 1. Mobile Navigation Dialog
   * ---------------------------------------------------------------------- */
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

  /* -------------------------------------------------------------------------
   * 2. Accessible Showcase Tabs (selection follows focus + hidden="until-found")
   * ---------------------------------------------------------------------- */
  const tablist = document.getElementById('showcase-tablist');
  const panelContainer = document.getElementById('showcase-panels');

  if (tablist && panelContainer) {
    const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
    const panels = Array.from(panelContainer.querySelectorAll('[role="tabpanel"]'));

    const activateTab = (targetTab, moveFocus = false) => {
      tabs.forEach((tab) => {
        const selected = tab === targetTab;
        tab.setAttribute('aria-selected', String(selected));
        tab.setAttribute('tabindex', selected ? '0' : '-1');
      });

      panels.forEach((panel) => {
        const match = panel.getAttribute('aria-labelledby') === targetTab.id;
        if (match) {
          panel.removeAttribute('hidden');
        } else {
          panel.setAttribute('hidden', 'until-found');
        }
      });

      targetTab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      if (moveFocus) targetTab.focus();
    };

    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => activateTab(tab));
      tab.addEventListener('keydown', (e) => {
        let next = -1;
        if (e.key === 'ArrowRight') next = (idx + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') next = (idx - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = tabs.length - 1;
        if (next !== -1) {
          e.preventDefault();
          activateTab(tabs[next], true);
        }
      });
    });

    // Keep tab state synced if browser find-in-page reveals a hidden="until-found" panel
    panels.forEach((panel) => {
      panel.addEventListener('beforematch', () => {
        const tabId = panel.getAttribute('aria-labelledby');
        const matchingTab = tabs.find((t) => t.id === tabId);
        if (matchingTab) activateTab(matchingTab, false);
      });
    });
  }

  /* -------------------------------------------------------------------------
   * 3. Before / After Interactive Comparison Slider
   * ---------------------------------------------------------------------- */
  const COMPARE_OUTPUTS = {
    lifestyle: {
      src: 'assets/blog/nano-banana-3/solis-lifestyle-1200w.webp',
      srcset: 'assets/blog/nano-banana-3/solis-lifestyle-800w.webp 800w, assets/blog/nano-banana-3/solis-lifestyle-1200w.webp 1152w',
      alt: 'Finished sunlit editorial lifestyle scene of the identical Solis Botanicals dropper bottle',
      label: 'Editorial Lifestyle'
    },
    promo: {
      src: 'assets/blog/nano-banana-3/solis-promo-ad-1200w.webp',
      srcset: 'assets/blog/nano-banana-3/solis-promo-ad-800w.webp 800w, assets/blog/nano-banana-3/solis-promo-ad-1200w.webp 1152w',
      alt: 'Finished brand-locked promotional ad graphic featuring the Solis Botanicals dropper bottle with exact HEX colors and launch headline',
      label: 'Brand Launch Ad'
    },
    packaging: {
      src: 'assets/blog/nano-banana-3/solis-gift-mockup-1200w.webp',
      srcset: 'assets/blog/nano-banana-3/solis-gift-mockup-800w.webp 800w, assets/blog/nano-banana-3/solis-gift-mockup-1200w.webp 1152w',
      alt: 'Finished holiday gift box packaging mockup beside the identical Solis Botanicals dropper bottle',
      label: 'Holiday Gift Mockup'
    }
  };

  const compareStage = document.getElementById('nb3-compare-stage');
  const compareRange = document.getElementById('nb3-compare-range');
  const compareReset = document.getElementById('nb3-compare-reset');
  const compareAfterImg = document.getElementById('nb3-compare-after-img');
  const compareAfterLabel = document.getElementById('nb3-compare-after-label');
  const modeButtons = Array.from(document.querySelectorAll('[data-compare-mode]'));

  let activeCompareLabel = COMPARE_OUTPUTS.lifestyle.label;

  const applySplit = (val) => {
    if (!compareStage || !compareRange) return;
    const clamped = Math.min(100, Math.max(0, Number(val)));
    compareStage.style.setProperty('--split', `${clamped}%`);
    compareRange.setAttribute(
      'aria-valuetext',
      `${clamped} percent split showing plain reference photo on left and ${activeCompareLabel} on right`
    );
  };

  if (compareStage && compareRange) {
    applySplit(compareRange.value);
    compareRange.addEventListener('input', () => applySplit(compareRange.value), { passive: true });
  }

  if (compareReset && compareRange) {
    compareReset.addEventListener('click', () => {
      compareRange.value = '50';
      applySplit(50);
      compareRange.focus();
    });
  }

  modeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.compareMode;
      const cfg = COMPARE_OUTPUTS[mode];
      if (!cfg || !compareAfterImg) return;

      modeButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      compareAfterImg.src = cfg.src;
      compareAfterImg.srcset = cfg.srcset;
      compareAfterImg.alt = cfg.alt;
      activeCompareLabel = cfg.label;
      if (compareAfterLabel) compareAfterLabel.textContent = cfg.label;
      if (compareRange) applySplit(compareRange.value);
    });
  });

  /* -------------------------------------------------------------------------
   * 4. Full-Size Image Lightbox Dialog
   * ---------------------------------------------------------------------- */
  const lightbox = document.getElementById('nb3-lightbox');
  const lbImg = document.getElementById('nb3-lb-img');
  const lbTitle = document.getElementById('nb3-lb-title');
  const lbCaption = document.getElementById('nb3-lb-caption');
  const lbClose = document.getElementById('nb3-lb-close');

  if (lightbox && lbImg && lbClose) {
    document.querySelectorAll('[data-lightbox-src]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        lbImg.src = trigger.dataset.lightboxSrc || '';
        lbImg.alt = trigger.dataset.lightboxTitle || 'Full-size visual preview';
        if (lbTitle) lbTitle.textContent = trigger.dataset.lightboxTitle || 'Showcase Preview';
        if (lbCaption) lbCaption.textContent = trigger.dataset.lightboxCaption || '';
        if (typeof lightbox.showModal === 'function') lightbox.showModal();
      });
    });

    lbClose.addEventListener('click', () => lightbox.close());
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) lightbox.close();
      });
    }
  }

  /* -------------------------------------------------------------------------
   * 5. Closing Inquiry Form (Accessible Validation + Make.com Webhook POST)
   * ---------------------------------------------------------------------- */
  const form = document.getElementById('nb3-inquiry-form');
  const submitBtn = document.getElementById('nb3-submit-btn');
  const submitError = document.getElementById('nb3-submit-error');
  const successBox = document.getElementById('nb3-success');
  const successHeading = document.getElementById('nb3-success-heading');
  const successSummary = document.getElementById('nb3-success-summary');
  const resetBtn = document.getElementById('nb3-reset-btn');

  if (form) {
    const supportsUserInvalid = CSS.supports('selector(:user-invalid)');
    const dirtyState = new WeakMap();
    const flagged = new WeakSet();
    const announced = new WeakSet();
    let announceTimer = null;

    const announcer = document.createElement('div');
    announcer.setAttribute('aria-live', 'polite');
    announcer.className = 'visually-hidden';
    document.body.append(announcer);

    const linkError = (el, shown) => {
      const errorId = el.dataset?.error;
      if (!errorId) return;
      const ids = (el.getAttribute('aria-describedby') || '')
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
      else el.removeAttribute('aria-describedby');
    };

    const applyCustomConstraints = (el) => {
      if (!el || typeof el.setCustomValidity !== 'function') return;
      if (el.type === 'email') {
        const v = el.value.trim();
        el.setCustomValidity(v && !EMAIL_PATTERN.test(v) ? 'Enter a valid email address in the format name@yourbrand.com.' : '');
      } else if (el.type === 'url') {
        const v = el.value.trim();
        if (!v) {
          el.setCustomValidity('');
        } else {
          try {
            const p = new URL(v);
            el.setCustomValidity(p.protocol === 'https:' || p.protocol === 'http:' ? '' : 'Enter a valid URL starting with https:// or leave this field blank.');
          } catch {
            el.setCustomValidity('Enter a valid URL starting with https:// or leave this field blank.');
          }
        }
      }
    };

    const isInvalid = (el) =>
      el.classList.contains('user-invalid-fallback') || (supportsUserInvalid && el.matches(':user-invalid'));

    const setFallback = (el, show, force = false) => {
      if (!force && supportsUserInvalid) return;
      const ok = el.validity.valid;
      el.classList.toggle('user-invalid-fallback', show && !ok);
      if (!supportsUserInvalid) el.classList.toggle('user-valid-fallback', show && ok);
    };

    const syncAria = (el, announce = false) => {
      if (!el?.matches?.('input, textarea') || el.name === 'company_fax') return;
      const invalid = isInvalid(el);
      if (el.type === 'radio' && el.name) {
        const grp = Array.from(form.querySelectorAll(`input[type="radio"][name="${CSS.escape(el.name)}"]`));
        const grpInv = grp.some(isInvalid);
        grp.forEach((r) => {
          r.setAttribute('aria-invalid', grpInv ? 'true' : 'false');
          linkError(r, grpInv);
        });
        return;
      }
      if (invalid) {
        if (announce && !announced.has(el)) {
          const errEl = document.getElementById(el.dataset.error);
          if (errEl) {
            clearTimeout(announceTimer);
            announcer.textContent = '';
            announceTimer = setTimeout(() => {
              announcer.textContent = errEl.textContent.replace(/\s+/g, ' ').trim();
            }, 450);
          }
          announced.add(el);
        }
        el.setAttribute('aria-invalid', 'true');
        linkError(el, true);
        flagged.add(el);
      } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
        el.setAttribute('aria-invalid', 'false');
        linkError(el, false);
        flagged.delete(el);
        announced.delete(el);
      }
    };

    const controls = Array.from(form.querySelectorAll('input, textarea')).filter((el) => el.name !== 'company_fax');
    controls.forEach((el) => syncAria(el));

    form.addEventListener(
      'blur',
      (e) => {
        const el = e.target;
        if (!el.checkValidity) return;
        applyCustomConstraints(el);
        const st = dirtyState.get(el) || { i: false, b: false };
        st.b = true;
        dirtyState.set(el, st);
        if (!supportsUserInvalid && st.i) setFallback(el, true);
        syncAria(el, true);
      },
      true
    );

    form.addEventListener('input', (e) => {
      const el = e.target;
      if (!el.checkValidity) return;
      if (el.type === 'email' || el.type === 'url') el.setCustomValidity('');
      const st = dirtyState.get(el) || { i: false, b: false };
      st.i = true;
      dirtyState.set(el, st);
      if (el.validity.valid) el.classList.remove('user-invalid-fallback');
      else if (!supportsUserInvalid && st.b) setFallback(el, true);
      syncAria(el);
    });

    form.addEventListener(
      'change',
      (e) => {
        const el = e.target;
        if (el.type === 'radio' && el.name) {
          form.querySelectorAll(`input[type="radio"][name="${CSS.escape(el.name)}"]`).forEach((r) => {
            r.classList.remove('user-invalid-fallback');
          });
        }
        syncAria(el, true);
      },
      true
    );

    const getLeadId = () => {
      const key = 'scm_lead_id';
      try {
        const ex = sessionStorage.getItem(key);
        if (ex) return ex;
        const fresh =
          typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
            ? crypto.randomUUID()
            : `lead-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
        sessionStorage.setItem(key, fresh);
        return fresh;
      } catch {
        return `lead-${Date.now()}`;
      }
    };

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (submitError) submitError.hidden = true;

      const hp = document.getElementById('nb3-fax');
      if (hp && hp.value.trim() !== '') return;

      controls.forEach(applyCustomConstraints);
      const firstInvalid = controls.find((el) => !el.checkValidity());
      if (firstInvalid) {
        controls.forEach((el) => {
          if (!el.checkValidity()) {
            dirtyState.set(el, { i: true, b: true });
            setFallback(el, true, true);
            announced.add(el);
            syncAria(el);
          }
        });
        firstInvalid.focus();
        return;
      }

      const data = new FormData(form);
      const email = String(data.get('work_email') || '').trim().toLowerCase();
      const goal = String(data.get('visual_goal') || '');
      const assetLink = String(data.get('asset_link') || '').trim();
      const notes = String(data.get('project_notes') || '').trim();

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending your brief...';
      }

      const body = new URLSearchParams({
        lead_id: getLeadId(),
        submitted_at: new Date().toISOString(),
        source: 'blog-nano-banana-3',
        work_email: email,
        industry: 'Small Business / D2C',
        bottleneck: notes ? `${goal} — ${notes}` : goal,
        asset_link: assetLink,
        page_url: window.location.href
      });

      try {
        const res = await fetch(MAKE_WEBHOOK_URL, { method: 'POST', body });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
      } catch (err) {
        console.error('Nano Banana 3 guide inquiry failed:', err);
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Build My Free Concept Sample';
        }
        if (submitError) {
          submitError.textContent = 'Unable to send right now. Please try again or email hello@supercraftmedia.com directly.';
          submitError.hidden = false;
        }
        return;
      }

      if (successBox && successSummary) {
        const linkNote = assetLink ? ` for ${assetLink}` : '';
        successSummary.textContent = `Received! We queued your "${goal}" request${linkNote}. A senior Supercraft Media producer will reply to ${email} within 1 business day.`;
        form.hidden = true;
        successBox.hidden = false;
        if (successHeading) successHeading.focus();
      }
    });

    if (resetBtn && successBox) {
      resetBtn.addEventListener('click', () => {
        form.reset();
        controls.forEach((el) => {
          el.setCustomValidity('');
          dirtyState.delete(el);
          flagged.delete(el);
          announced.delete(el);
          el.classList.remove('user-invalid-fallback', 'user-valid-fallback');
          el.setAttribute('aria-invalid', 'false');
          linkError(el, false);
        });
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Build My Free Concept Sample';
        }
        successBox.hidden = true;
        form.hidden = false;
        document.getElementById('nb3-email')?.focus();
      });
    }
  }
})();
