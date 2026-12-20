// Supercraft Media — 3D Floor Plans Page Interactions (zero dependencies on load)
// Three.js (floorplan-3d.js) is dynamically imported ONLY when the user clicks "Launch Live 3D Dollhouse".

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
   * 2. Lazy-Initialized 2D CAD ↔ 3D Render Slider + Plan Switcher Tabs
   * ---------------------------------------------------------------------- */
  const COMPARE_PLANS = {
    duplex: {
      beforeSrc: 'assets/floorplans/duplex-2d-1200w.webp',
      beforeSrcset: 'assets/floorplans/duplex-2d-800w.webp 800w, assets/floorplans/duplex-2d-1200w.webp 1200w',
      beforeAlt: 'Original black-and-white 2D two-level duplex floor plan showing Level 1 Living/Dining, Kitchen, Primary Bedroom, and Level 2 Bedroom 2, Bedroom 3, Den, and Laundry',
      afterSrc: 'assets/floorplans/duplex-3d-1200w.webp',
      afterSrcset: 'assets/floorplans/duplex-3d-800w.webp 800w, assets/floorplans/duplex-3d-1200w.webp 1152w',
      afterAlt: 'Photorealistic overhead 3D cutaway render of the exact same two-level 3-bedroom plus den duplex with European oak flooring, fully furnished rooms, closets, kitchen appliances, and U-shaped oak stairs',
      title: '3BR + Den Duplex (2 Levels):',
      summary: " Level 1 Living/Dining (12'×11'7\"), Galley Kitchen (R/Range/DW), Primary Suite (10'10\"×14') & Full Bath • Level 2 Bed 2 (11'4\"×13'10\"), Bed 3 (11'5\"×11'4\"), Den (11'5\"×8'2\"), W/D & 3 Walk-In Closets."
    },
    corner: {
      beforeSrc: 'assets/floorplans/hero-2d-wireframe-1200w.webp',
      beforeSrcset: 'assets/floorplans/hero-2d-wireframe-800w.webp 800w, assets/floorplans/hero-2d-wireframe-1200w.webp 1152w',
      beforeAlt: 'Flat monochrome black-and-white 2D wireframe floor plan of a 2-bedroom 2-bath corner apartment typical of rental portals',
      afterSrc: 'assets/floorplans/hero-3d-cutaway-1200w.webp',
      afterSrcset: 'assets/floorplans/hero-3d-cutaway-800w.webp 800w, assets/floorplans/hero-3d-cutaway-1200w.webp 1152w',
      afterAlt: 'Matching sunlit photorealistic 3D cutaway floor plan render with oak flooring, marble island, furnished bedrooms, and basalt balcony',
      title: '2BR / 2BA Corner Unit (1,188 sq ft):',
      summary: " Open Living/Dining Salon, Calacatta Marble Waterfall Kitchen Island, Primary Suite with Soaking Tub, Second Bedroom / Home Office & 108 sq ft Glass Corner Terrace."
    }
  };

  const compareStage = document.getElementById('compare-stage');
  const planTablist = document.getElementById('plan-compare-tablist');
  const beforeImg = document.getElementById('compare-before-img');
  const afterImg = document.getElementById('compare-after-img');
  const specBar = document.getElementById('compare-spec-bar');

  if (planTablist && compareStage && beforeImg && afterImg) {
    const planTabs = Array.from(planTablist.querySelectorAll('[role="tab"]'));

    const selectPlan = (targetTab, moveFocus = false) => {
      const key = targetTab.dataset.planKey;
      const plan = COMPARE_PLANS[key];
      if (!plan) return;

      planTabs.forEach((tab) => {
        const active = tab === targetTab;
        tab.setAttribute('aria-selected', String(active));
        tab.setAttribute('tabindex', active ? '0' : '-1');
      });

      compareStage.setAttribute('aria-labelledby', targetTab.id);
      beforeImg.src = plan.beforeSrc;
      beforeImg.srcset = plan.beforeSrcset;
      beforeImg.alt = plan.beforeAlt;
      afterImg.src = plan.afterSrc;
      afterImg.srcset = plan.afterSrcset;
      afterImg.alt = plan.afterAlt;

      if (specBar) {
        const strong = document.createElement('strong');
        strong.textContent = plan.title;
        specBar.replaceChildren(strong, document.createTextNode(plan.summary));
      }

      if (moveFocus) targetTab.focus();
    };

    planTabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => selectPlan(tab));
      tab.addEventListener('keydown', (e) => {
        let next = -1;
        if (e.key === 'ArrowRight') next = (idx + 1) % planTabs.length;
        else if (e.key === 'ArrowLeft') next = (idx - 1 + planTabs.length) % planTabs.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = planTabs.length - 1;
        if (next !== -1) {
          e.preventDefault();
          selectPlan(planTabs[next], true);
        }
      });
    });
  }

  const initCompare = () => {
    if (!compareStage || compareStage.dataset.initialized === 'true') return;
    compareStage.dataset.initialized = 'true';
    const range = document.getElementById('compare-range');
    const resetBtn = document.getElementById('compare-reset-btn');
    if (!range) return;

    const apply = (val) => {
      const clamped = Math.min(100, Math.max(0, Number(val)));
      compareStage.style.setProperty('--split', `${clamped}%`);
      range.setAttribute(
        'aria-valuetext',
        `${clamped} percent split showing 2D portal plan on left and 3D cutaway render on right`
      );
    };
    apply(range.value);
    range.addEventListener('input', () => apply(range.value), { passive: true });
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        range.value = '50';
        apply(50);
        range.focus();
      });
    }
  };

  if (compareStage) {
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        (entries, o) => {
          if (entries.some((e) => e.isIntersecting)) {
            initCompare();
            o.disconnect();
          }
        },
        { rootMargin: '250px 0px' }
      );
      obs.observe(compareStage);
    } else {
      initCompare();
    }
  }

  /* -------------------------------------------------------------------------
   * 3. Facade Loader & 2-Plan Switcher for Interactive Three.js 3D Tours
   * ---------------------------------------------------------------------- */
  const TOUR_CONFIGS = {
    duplex: {
      imgSrc: 'assets/floorplans/duplex-3d-1200w.webp',
      imgSrcset: 'assets/floorplans/duplex-3d-800w.webp 800w, assets/floorplans/duplex-3d-1200w.webp 1152w',
      imgAlt: 'Preview of interactive 3D tour for the 2-level 3-bedroom plus den duplex floor plan',
      btnLabel: 'Launch Live 3D Duplex Tour',
      hint: 'Real-time WebGL • Side-by-Side or Stacked 2-Story • Guided Room Tour • Morning / Dusk'
    },
    corner: {
      imgSrc: 'assets/floorplans/hero-3d-cutaway-1200w.webp',
      imgSrcset: 'assets/floorplans/hero-3d-cutaway-800w.webp 800w, assets/floorplans/hero-3d-cutaway-1200w.webp 1152w',
      imgAlt: 'Preview of interactive 3D dollhouse viewer for a 2-bedroom 2-bath corner rental apartment',
      btnLabel: 'Launch Live 3D Corner Dollhouse',
      hint: 'Real-time WebGL • Drag to orbit 360° • Toggle Morning / Dusk & Wall Height'
    }
  };

  const tourTablist = document.getElementById('tour-3d-tablist');
  const dollhouseSlot = document.getElementById('dollhouse-slot');
  const facadeImg = document.getElementById('dollhouse-facade-img');
  const launchBtn = document.getElementById('launch-3d-btn');
  const launchLabel = document.getElementById('launch-3d-label');
  const launchHint = document.getElementById('launch-3d-hint');

  let activeTourKey = 'duplex';
  let tourLaunched = false;
  let activeCleanup = null;
  let duplexModulePromise = null;
  let cornerModulePromise = null;

  const mountSelectedTour = async (key) => {
    if (!dollhouseSlot) return;
    if (typeof activeCleanup === 'function') {
      activeCleanup();
      activeCleanup = null;
    }

    if (key === 'duplex') {
      if (!duplexModulePromise) duplexModulePromise = import('./duplex-3d.js');
      const mod = await duplexModulePromise;
      activeCleanup = mod.mountDuplex3D(dollhouseSlot);
    } else {
      if (!cornerModulePromise) cornerModulePromise = import('./floorplan-3d.js');
      const mod = await cornerModulePromise;
      activeCleanup = mod.mountFloorPlan3D(dollhouseSlot);
    }
    tourLaunched = true;
  };

  if (tourTablist && dollhouseSlot) {
    const tourTabs = Array.from(tourTablist.querySelectorAll('[role="tab"]'));

    const selectTourTab = async (targetTab, moveFocus = false) => {
      const key = targetTab.dataset.tourKey;
      const cfg = TOUR_CONFIGS[key];
      if (!cfg) return;

      activeTourKey = key;
      tourTabs.forEach((t) => {
        const active = t === targetTab;
        t.setAttribute('aria-selected', String(active));
        t.setAttribute('tabindex', active ? '0' : '-1');
      });
      dollhouseSlot.setAttribute('aria-labelledby', targetTab.id);

      if (tourLaunched) {
        try {
          await mountSelectedTour(key);
        } catch (err) {
          console.error('Failed to switch interactive 3D tour:', err);
        }
      } else {
        if (facadeImg) {
          facadeImg.src = cfg.imgSrc;
          facadeImg.srcset = cfg.imgSrcset;
          facadeImg.alt = cfg.imgAlt;
        }
        if (launchLabel) launchLabel.textContent = cfg.btnLabel;
        if (launchHint) launchHint.textContent = cfg.hint;
      }

      if (moveFocus) targetTab.focus();
    };

    tourTabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => selectTourTab(tab));
      tab.addEventListener('keydown', (e) => {
        let next = -1;
        if (e.key === 'ArrowRight') next = (idx + 1) % tourTabs.length;
        else if (e.key === 'ArrowLeft') next = (idx - 1 + tourTabs.length) % tourTabs.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = tourTabs.length - 1;
        if (next !== -1) {
          e.preventDefault();
          selectTourTab(tourTabs[next], true);
        }
      });
    });
  }

  if (launchBtn && dollhouseSlot) {
    launchBtn.addEventListener('click', async () => {
      launchBtn.disabled = true;
      const prev = launchLabel ? launchLabel.textContent : '';
      if (launchLabel) launchLabel.textContent = 'Loading interactive 3D...';

      try {
        await mountSelectedTour(activeTourKey);
        const firstBtn = dollhouseSlot.querySelector('button');
        if (firstBtn) firstBtn.focus();
      } catch (err) {
        console.error('Failed to load interactive 3D tour:', err);
        launchBtn.disabled = false;
        if (launchLabel) launchLabel.textContent = prev || 'Try again';
      }
    });
  }

  /* -------------------------------------------------------------------------
   * 4. Pricing Card → Pre-Select Package in #order-form
   * ---------------------------------------------------------------------- */
  document.querySelectorAll('[data-select-package]').forEach((cta) => {
    cta.addEventListener('click', () => {
      const pkg = cta.dataset.selectPackage;
      if (!pkg) return;
      const radio = document.querySelector(`input[name="package"][value="${CSS.escape(pkg)}"]`);
      if (radio) {
        radio.checked = true;
        radio.dispatchEvent(new Event('change', { bubbles: true }));
      }
    });
  });

  /* -------------------------------------------------------------------------
   * 5. Order / Brief Form (Strict Validation + CORS-Safe Make.com POST)
   * ---------------------------------------------------------------------- */
  const form = document.getElementById('fp-order-form');
  const submitBtn = document.getElementById('fp-submit-btn');
  const submitError = document.getElementById('fp-submit-error');
  const successBox = document.getElementById('fp-success');
  const successHeading = document.getElementById('fp-success-heading');
  const successSummary = document.getElementById('fp-success-summary');
  const resetBtn = document.getElementById('fp-reset-btn');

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
        el.setCustomValidity(v && !EMAIL_PATTERN.test(v) ? 'Enter a valid email address in the format name@company.com.' : '');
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
      if (!el?.matches?.('input') || el.name === 'company_fax') return;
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

    const controls = Array.from(form.querySelectorAll('input')).filter((el) => el.name !== 'company_fax');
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

      const hp = document.getElementById('fp-fax');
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
      const pkg = String(data.get('package') || '');
      const assetLink = String(data.get('asset_link') || '').trim();

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Reserving your slot...';
      }

      const body = new URLSearchParams({
        lead_id: getLeadId(),
        submitted_at: new Date().toISOString(),
        source: 'floor-plans-bottom',
        work_email: email,
        industry: 'Real Estate',
        bottleneck: pkg,
        asset_link: assetLink,
        page_url: window.location.href
      });

      try {
        const res = await fetch(MAKE_WEBHOOK_URL, { method: 'POST', body });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
      } catch (err) {
        console.error('3D Floor Plan order submission failed:', err);
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Reserve My 3D Floor Plan';
        }
        if (submitError) {
          submitError.textContent = 'Unable to send right now. Please try again or email hello@supercraftmedia.com directly.';
          submitError.hidden = false;
        }
        return;
      }

      if (successBox && successSummary) {
        const linkNote = assetLink ? ` using ${assetLink}` : '';
        successSummary.textContent = `Reserved! We received your "${pkg}" request${linkNote}. A senior 3D producer will follow up at ${email} within 1 business day to confirm dimensions and send your invoice.`;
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
          submitBtn.textContent = 'Reserve My 3D Floor Plan';
        }
        successBox.hidden = true;
        form.hidden = false;
        document.getElementById('fp-email')?.focus();
      });
    }
  }
})();
