// Supercraft Media — Core Lightweight Interactions (ES6 Module, zero dependencies)

(() => {
  'use strict';

  /* -------------------------------------------------------------------------
   * 1. Accessible Mobile Navigation Dialog
   * ---------------------------------------------------------------------- */
  const menuOpenBtn = document.getElementById('menu-open-btn');
  const menuCloseBtn = document.getElementById('menu-close-btn');
  const mobileDialog = document.getElementById('mobile-nav-dialog');

  if (menuOpenBtn && menuCloseBtn && mobileDialog) {
    const syncMenuExpanded = (isOpen) => {
      menuOpenBtn.setAttribute('aria-expanded', String(isOpen));
    };

    menuOpenBtn.addEventListener('click', () => {
      if (typeof mobileDialog.showModal === 'function') {
        mobileDialog.showModal();
        syncMenuExpanded(true);
      }
    });

    menuCloseBtn.addEventListener('click', () => {
      mobileDialog.close();
    });

    mobileDialog.addEventListener('close', () => {
      syncMenuExpanded(false);
    });

    // Fallback backdrop light-dismiss for browsers without native closedby="any"
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      mobileDialog.addEventListener('click', (e) => {
        if (e.target === mobileDialog) mobileDialog.close();
      });
    }

    mobileDialog.querySelectorAll('[data-close-nav]').forEach((link) => {
      link.addEventListener('click', () => mobileDialog.close());
    });
  }

  /* -------------------------------------------------------------------------
   * 2. Quarterly ROI Savings Estimator (Native Range Slider)
   * ---------------------------------------------------------------------- */
  const assetVolume = document.getElementById('asset-volume');
  const assetReadout = document.getElementById('asset-volume-readout');
  const estTrad = document.getElementById('est-trad');
  const estOurs = document.getElementById('est-ours');
  const estSaved = document.getElementById('est-saved');

  if (assetVolume && assetReadout && estTrad && estOurs && estSaved) {
    const usd = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    });

    const TRAD_RATE = 850;
    const OUR_RATE = 255; // 70% savings benchmark

    const updateEstimator = () => {
      const count = Number(assetVolume.value);
      const min = assetVolume.min || '10';
      const max = assetVolume.max || '160';
      const tradCost = count * TRAD_RATE;
      const ourCost = count * OUR_RATE;
      const savings = tradCost - ourCost;

      assetVolume.style.setProperty('--attr-min', min);
      assetVolume.style.setProperty('--attr-max', max);
      assetVolume.style.setProperty('--control-value', String(count));
      assetVolume.setAttribute(
        'aria-valuetext',
        `${count} visual assets per quarter, estimated savings ${usd.format(savings)}`
      );

      assetReadout.textContent = `${count} assets / qtr`;
      estTrad.textContent = usd.format(tradCost);
      estOurs.textContent = usd.format(ourCost);
      estSaved.textContent = usd.format(savings);
    };

    updateEstimator();
    assetVolume.addEventListener('input', updateEstimator, { passive: true });
  }

  /* -------------------------------------------------------------------------
   * 3. Lazy-Initialized Before / After Comparison Slider (IntersectionObserver)
   * ---------------------------------------------------------------------- */
  const compareStage = document.getElementById('compare-stage');

  const initCompareSlider = () => {
    if (!compareStage || compareStage.dataset.initialized === 'true') return;
    compareStage.dataset.initialized = 'true';

    const range = document.getElementById('compare-range');
    const resetBtn = document.getElementById('compare-reset-btn');
    if (!range) return;

    const applySplit = (value) => {
      const clamped = Math.min(100, Math.max(0, Number(value)));
      compareStage.style.setProperty('--split', `${clamped}%`);
      range.setAttribute(
        'aria-valuetext',
        `${clamped} percent split showing smartphone snapshot on left and studio campaign on right`
      );
    };

    applySplit(range.value);
    range.addEventListener('input', () => applySplit(range.value), { passive: true });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        range.value = '50';
        applySplit(50);
        range.focus();
      });
    }
  };

  if (compareStage) {
    if ('IntersectionObserver' in window) {
      const compareObserver = new IntersectionObserver(
        (entries, obs) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            initCompareSlider();
            obs.disconnect();
          }
        },
        { rootMargin: '250px 0px' }
      );
      compareObserver.observe(compareStage);
    } else {
      initCompareSlider();
    }
  }

  /* -------------------------------------------------------------------------
   * 4. Accessible Industry Solutions Tabs (with hidden="until-found")
   * ---------------------------------------------------------------------- */
  const tablist = document.querySelector('#solutions [role="tablist"]');
  if (tablist) {
    const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
    const panels = tabs.map((tab) => {
      const id = tab.id.replace('tab-', 'panel-');
      return document.getElementById(id);
    });

    const selectTab = (targetTab, { moveFocus = false } = {}) => {
      tabs.forEach((tab, idx) => {
        const isSelected = tab === targetTab;
        const panel = panels[idx];
        tab.setAttribute('aria-selected', String(isSelected));
        tab.setAttribute('tabindex', isSelected ? '0' : '-1');

        if (panel) {
          if (isSelected) {
            panel.removeAttribute('hidden');
          } else {
            // Sets hidden="until-found" where supported, boolean hidden elsewhere
            panel.hidden = 'until-found';
          }
        }
      });

      targetTab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      if (moveFocus) targetTab.focus();
    };

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => selectTab(tab));

      tab.addEventListener('keydown', (e) => {
        let nextIndex = -1;
        if (e.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') nextIndex = 0;
        else if (e.key === 'End') nextIndex = tabs.length - 1;

        if (nextIndex !== -1) {
          e.preventDefault();
          selectTab(tabs[nextIndex], { moveFocus: true });
        }
      });
    });

    // Support browser Find-in-Page revealing hidden="until-found" panels
    panels.forEach((panel, idx) => {
      if (!panel) return;
      panel.addEventListener('beforematch', () => {
        selectTab(tabs[idx]);
      });
    });
  }

  /* -------------------------------------------------------------------------
   * 5. Facade Pattern: Dynamic Import for Interactive 3D Explorers
   * ---------------------------------------------------------------------- */
  let explorersModulePromise = null;

  const loadExplorersModule = () => {
    if (!explorersModulePromise) {
      explorersModulePromise = import('./explorers.js');
    }
    return explorersModulePromise;
  };

  document.querySelectorAll('[data-launch-explorer]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const kind = btn.dataset.launchExplorer;
      const slot = btn.closest('[data-explorer-slot]');
      if (!kind || !slot) return;

      btn.disabled = true;
      const labelSpan = btn.querySelector('span');
      const originalText = labelSpan ? labelSpan.textContent : '';
      if (labelSpan) labelSpan.textContent = 'Loading interactive view...';

      try {
        const mod = await loadExplorersModule();
        if (kind === 'd2c') mod.mountD2CExplorer(slot);
        else if (kind === 'b2b') mod.mountB2BExplorer(slot);
        else if (kind === 're') mod.mountREExplorer(slot);

        const firstControl = slot.querySelector('button');
        if (firstControl) firstControl.focus();
      } catch (err) {
        btn.disabled = false;
        if (labelSpan) labelSpan.textContent = originalText || 'Try again';
        console.error('Could not load interactive explorer:', err);
      }
    });
  });

  /* -------------------------------------------------------------------------
   * 5B. Lazy-Loaded Sample & Concept Portfolio Gallery (IntersectionObserver)
   * ---------------------------------------------------------------------- */
  const portfolioSection = document.getElementById('portfolio');
  let portfolioPromise = null;

  const ensurePortfolioLoaded = async (preferredKey = null) => {
    if (!portfolioSection) return;
    if (!portfolioPromise) {
      portfolioPromise = import('./portfolio.js');
    }
    try {
      const mod = await portfolioPromise;
      mod.initPortfolio(preferredKey);
    } catch (err) {
      console.error('Could not load concept portfolio:', err);
    }
  };

  if (portfolioSection) {
    // Immediately load requested tab if clicked before observer fires
    portfolioSection.querySelectorAll('#portfolio-tablist [role="tab"]').forEach((tab) => {
      tab.addEventListener('click', () => ensurePortfolioLoaded(tab.dataset.portfolioKey), { once: true });
    });

    if ('IntersectionObserver' in window) {
      const pObserver = new IntersectionObserver(
        (entries, obs) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            ensurePortfolioLoaded();
            obs.disconnect();
          }
        },
        { rootMargin: '400px 0px' }
      );
      pObserver.observe(portfolioSection);
    } else {
      ensurePortfolioLoaded();
    }
  }

  /* -------------------------------------------------------------------------
   * 6. Accessible Lead Form Validation (Synced :user-invalid + ARIA + Live Region)
   * ---------------------------------------------------------------------- */
  const leadForm = document.getElementById('lead-form');
  const formSuccess = document.getElementById('form-success');
  const formSuccessHeading = document.getElementById('form-success-heading');
  const formSuccessSummary = document.getElementById('form-success-summary');
  const formResetBtn = document.getElementById('form-reset-btn');
  const submitBtn = document.getElementById('lead-submit-btn');

  if (leadForm) {
    const supportsUserInvalid = CSS.supports('selector(:user-invalid)');
    const dirtyState = new WeakMap();
    const flagged = new WeakSet();
    const announced = new WeakSet();
    let announceTimer = null;
    let announcedField = null;

    // Single polite live region for post-blur field error announcements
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

    const spokenText = (node) => {
      if (!node) return '';
      const copy = node.cloneNode(true);
      copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
      copy.querySelectorAll('[role="img"][aria-label]').forEach((n) => {
        n.replaceWith(`${n.getAttribute('aria-label')}: `);
      });
      return copy.textContent.replace(/\s+/g, ' ').trim();
    };

    const announceError = (el) => {
      const errorEl = document.getElementById(el.dataset?.error);
      if (!errorEl) return;
      const labelNode =
        el.type === 'radio'
          ? el.closest('fieldset')?.querySelector('legend')
          : el.labels?.[0];
      const prefix = labelNode ? `${spokenText(labelNode).replace(/\s*\*\s*$/, '')}: ` : '';
      clearTimeout(announceTimer);
      announcer.textContent = '';
      announcedField = el;
      announceTimer = setTimeout(() => {
        announcer.textContent = prefix + spokenText(errorEl);
      }, 450);
    };

    const isFieldInvalid = (el) => {
      if (el.classList.contains('user-invalid-fallback')) return true;
      if (supportsUserInvalid) {
        return el.matches(':user-invalid');
      }
      return false;
    };

    const setFallbackValidity = (el, showError, { force = false } = {}) => {
      if (!force && supportsUserInvalid) return;
      const isValid = el.validity.valid;
      el.classList.toggle('user-invalid-fallback', showError && !isValid);
      if (!supportsUserInvalid) {
        el.classList.toggle('user-valid-fallback', showError && isValid);
      }
    };

    const syncAria = (el, { announce = false } = {}) => {
      if (!el?.matches?.('input, select, textarea') || el.name === 'company_fax') return;
      const invalid = isFieldInvalid(el);

      if (el.type === 'radio' && el.name) {
        const group = Array.from(leadForm.querySelectorAll(`input[type="radio"][name="${CSS.escape(el.name)}"]`));
        const groupInvalid = group.some((r) => isFieldInvalid(r));
        group.forEach((r) => {
          r.setAttribute('aria-invalid', groupInvalid ? 'true' : 'false');
          linkError(r, groupInvalid);
        });
        if (groupInvalid && announce && !announced.has(group[0])) {
          announceError(group[0]);
          announced.add(group[0]);
        } else if (!groupInvalid) {
          announced.delete(group[0]);
        }
        return;
      }

      if (invalid) {
        if (announce && !announced.has(el)) {
          announceError(el);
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
        if (announcedField === el) {
          clearTimeout(announceTimer);
          announcer.textContent = '';
        }
      }
    };

    const controls = Array.from(leadForm.querySelectorAll('input, select, textarea')).filter(
      (el) => el.name !== 'company_fax'
    );
    controls.forEach((el) => syncAria(el));

    leadForm.addEventListener(
      'blur',
      (e) => {
        const el = e.target;
        if (!el.checkValidity) return;
        const state = dirtyState.get(el) || { hasInteracted: false, hasBlurred: false };
        state.hasBlurred = true;
        dirtyState.set(el, state);
        if (!supportsUserInvalid && state.hasInteracted) {
          setFallbackValidity(el, true);
        }
        syncAria(el, { announce: true });
      },
      true
    );

    leadForm.addEventListener('input', (e) => {
      const el = e.target;
      if (!el.checkValidity) return;
      const state = dirtyState.get(el) || { hasInteracted: false, hasBlurred: false };
      state.hasInteracted = true;
      dirtyState.set(el, state);
      if (el.validity.valid) {
        el.classList.remove('user-invalid-fallback');
      } else if (!supportsUserInvalid && state.hasBlurred) {
        setFallbackValidity(el, true);
      }
      if (el.hasAttribute('aria-invalid')) syncAria(el);
    });

    leadForm.addEventListener(
      'change',
      (e) => {
        const el = e.target;
        if (!el.checkValidity) return;
        if (el.type === 'radio' && el.name) {
          leadForm
            .querySelectorAll(`input[type="radio"][name="${CSS.escape(el.name)}"]`)
            .forEach((r) => r.classList.remove('user-invalid-fallback'));
        } else if (el.validity.valid) {
          el.classList.remove('user-invalid-fallback');
        } else if (!supportsUserInvalid) {
          setFallbackValidity(el, true);
        }
        syncAria(el, { announce: true });
      },
      true
    );

    leadForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Silent honeypot check
      const hp = document.getElementById('company-fax');
      if (hp && hp.value.trim() !== '') return;

      // Validate all fields and mark failing controls visibly even under novalidate
      const firstInvalid = controls.find((el) => !el.checkValidity());
      if (firstInvalid) {
        controls.forEach((el) => {
          if (!el.checkValidity()) {
            dirtyState.set(el, { hasInteracted: true, hasBlurred: true });
            setFallbackValidity(el, true, { force: true });
            announced.add(el); // Focus announces first error; avoid duplicate speech
            syncAria(el);
          }
        });
        firstInvalid.focus();
        return;
      }

      const data = new FormData(leadForm);
      const email = String(data.get('work_email') || '').trim();
      const industry = String(data.get('industry') || '');
      const bottleneck = String(data.get('bottleneck') || '');
      const assetLink = String(data.get('asset_link') || '').trim();

      const endpoint = leadForm.dataset.endpoint?.trim();
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Submitting brief...';
      }

      if (endpoint) {
        try {
          const res = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({ work_email: email, industry, bottleneck, asset_link: assetLink })
          });
          if (!res.ok) throw new Error(`Request failed (${res.status})`);
        } catch (err) {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Claim Your Free Custom Sample';
          }
          announcer.textContent = 'Unable to send right now. Please email hello@supercraftmedia.com directly.';
          return;
        }
      }

      if (formSuccess && formSuccessSummary) {
        const linkNote = assetLink ? ` using your reference link (${assetLink})` : '';
        formSuccessSummary.textContent = `Got it — we prepared a ${industry} sample request focused on "${bottleneck}"${linkNote}. A senior producer will send proof timelines to ${email} within 1 business day.`;
        leadForm.hidden = true;
        formSuccess.hidden = false;
        if (formSuccessHeading) formSuccessHeading.focus();
      }
    });

    if (formResetBtn && formSuccess) {
      formResetBtn.addEventListener('click', () => {
        leadForm.reset();
        controls.forEach((el) => {
          dirtyState.delete(el);
          flagged.delete(el);
          announced.delete(el);
          el.classList.remove('user-invalid-fallback', 'user-valid-fallback');
          el.setAttribute('aria-invalid', 'false');
          linkError(el, false);
        });
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Claim Your Free Custom Sample';
        }
        formSuccess.hidden = true;
        leadForm.hidden = false;
        const emailInput = document.getElementById('work-email');
        if (emailInput) emailInput.focus();
      });
    }
  }
})();
