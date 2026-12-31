/**
 * SkillLoop Core App & Motion Engine
 * Handbook Sections 04 (Buttons), 05 (Typography), 06 (Motion), Rule G (reduced-motion):
 * - Persisted COL-01 Light / Dark Theme Switcher
 * - Scroll Progress Bar & Scroll-reactive Navbar
 * - BTN-01 Magnetic Hero Button (pointer devices only)
 * - BTN-07 Loading -> Checkmark Success Morph on forms
 * - Pointer-tracked subtle radial Spotlight on cards (.sl-spotlight)
 * - Sliding Indicator Pill on .sl-segmented & .sl-tabs
 * - Count-up numbers ([data-count-to]) via IntersectionObserver
 * - GSAP + ScrollTrigger section choreography & TYP-05 Masked Headline Reveal
 * - Accessible Toast, Drawer, Confirm Modal, Ctrl+K Quick Jump
 */
(function () {
  const savedTheme = localStorage.getItem('sl-theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
})();

window.SkillLoopApp = {
  init() {
    this.initToastContainer();
    this.initScrollProgress();
    this.initScrollReveal();
    this.initFormValidation();
    this.initDrawerBackdrop();
    this.initConfirmModal();
    this.initCommandShortcut();
    this.initMagneticButtons();
    this.initSpotlights();
    this.initSlidingControls();
    this.initCountUps();
    this.initGsapChoreography();
  },

  prefersReduced() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  },

  isFinePointer() {
    return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  },

  /* Reusable portrait/initials avatar helper (graceful image fallback) */
  avatarHtml(person, sizeClass = '', basePath = null) {
    const base = basePath || document.body.getAttribute('data-base') || '.';
    const cls = `sl-avatar ${sizeClass} sl-avatar-tint-${person.tint || 1}`.trim();
    if (person.photo) {
      return `<span class="${cls}"><img src="${base}/${person.photo}" alt="${this.escapeHtml(person.name)}" loading="lazy" onerror="this.parentElement.textContent='${this.escapeHtml(person.initials || '?')}'"></span>`;
    }
    return `<span class="${cls}">${this.escapeHtml(person.initials || '?')}</span>`;
  },

  getTheme() {
    return document.documentElement.getAttribute('data-theme') || 'light';
  },

  toggleTheme() {
    const next = this.getTheme() === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('sl-theme', next);
    document.querySelectorAll('[data-theme-toggle] i').forEach((icon) => {
      icon.className = next === 'dark' ? 'bi bi-sun' : 'bi bi-moon';
    });
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.setAttribute('aria-label', next === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
      btn.setAttribute('title', next === 'dark' ? 'Light theme' : 'Dark theme');
    });
    window.dispatchEvent(new CustomEvent('sl-theme-change', { detail: { theme: next } }));
    return next;
  },

  /* Scroll Progress Hairline + Elevated Navbar */
  initScrollProgress() {
    if (this.prefersReduced()) return;
    let bar = document.querySelector('.sl-scroll-progress');
    if (!bar) {
      bar = document.createElement('div');
      bar.className = 'sl-scroll-progress';
      bar.setAttribute('aria-hidden', 'true');
      document.body.prepend(bar);
    }
    const update = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.transform = `scaleX(${ratio})`;
      const nav = document.querySelector('.pub-navbar');
      if (nav) nav.classList.toggle('is-scrolled', window.scrollY > 18);
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
  },

  /* BTN-01 Magnetic CTA (pointer devices only, never touch / reduced motion) */
  initMagneticButtons() {
    if (this.prefersReduced() || !this.isFinePointer()) return;
    document.querySelectorAll('.btn-sl-magnetic').forEach((btn) => {
      if (btn.dataset.magBound) return;
      btn.dataset.magBound = '1';
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.16;
        const y = (e.clientY - r.top - r.height / 2) * 0.22;
        btn.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      });
      btn.addEventListener('pointerleave', () => {
        btn.style.transform = '';
      });
    });
  },

  /* Pointer-tracked subtle radial spotlight across .sl-spotlight cards */
  initSpotlights() {
    if (this.prefersReduced() || !this.isFinePointer()) return;
    document.addEventListener('pointermove', (e) => {
      const card = e.target.closest('.sl-spotlight');
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    }, { passive: true });
  },

  /* Sliding pill / underline indicator for .sl-segmented & .sl-tabs */
  initSlidingControls() {
    const syncGroup = (group, itemSel, indClass) => {
      const active = group.querySelector(`${itemSel}.active`);
      if (!active) return;
      let ind = group.querySelector(`.${indClass}`);
      if (!ind) {
        ind = document.createElement('span');
        ind.className = indClass;
        ind.setAttribute('aria-hidden', 'true');
        group.classList.add('has-indicator');
        group.prepend(ind);
      }
      ind.style.width = `${active.offsetWidth}px`;
      ind.style.transform = `translateX(${active.offsetLeft}px)`;
    };

    const refreshAll = () => {
      document.querySelectorAll('.sl-segmented').forEach((g) => syncGroup(g, '.sl-seg-btn', 'sl-seg-indicator'));
      document.querySelectorAll('.sl-tabs').forEach((g) => syncGroup(g, '.sl-tab-btn', 'sl-tab-indicator'));
    };

    // Delegate click updates
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.sl-seg-btn, .sl-tab-btn');
      if (!btn) return;
      setTimeout(refreshAll, 16);
    });
    window.addEventListener('resize', refreshAll, { passive: true });
    setTimeout(refreshAll, 80);
  },

  /* Tabular count-up numbers when scrolled into view */
  initCountUps() {
    const els = document.querySelectorAll('[data-count-to]');
    if (!els.length) return;
    const animateOne = (el) => {
      const target = parseFloat(el.dataset.countTo);
      const decimals = Number(el.dataset.countDecimals || 0);
      const suffix = el.dataset.countSuffix || '';
      const prefix = el.dataset.countPrefix || '';
      if (this.prefersReduced()) {
        el.textContent = `${prefix}${target.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`;
        return;
      }
      const dur = 900;
      const start = performance.now();
      const step = (now) => {
        const t = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - t, 3);
        const val = target * eased;
        el.textContent = `${prefix}${val.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`;
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    if (!('IntersectionObserver' in window)) {
      els.forEach(animateOne);
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          animateOne(en.target);
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.35 });
    els.forEach((el) => io.observe(el));
  },

  /* Smooth GSAP + ScrollTrigger Choreography (TYP-05 masked reveal + section staggers) */
  initGsapChoreography() {
    if (this.prefersReduced() || typeof gsap === 'undefined') {
      document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
      return;
    }

    // TYP-05 Masked Hero Line Reveal
    const lines = document.querySelectorAll('.typ-line');
    if (lines.length) {
      gsap.from(lines, {
        yPercent: 108,
        opacity: 0,
        duration: 0.62,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity'
      });
    }

    const heroRest = document.querySelectorAll('.hero-enter');
    if (heroRest.length) {
      gsap.from(heroRest, {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.07,
        delay: 0.14,
        ease: 'power3.out',
        clearProps: 'transform,opacity'
      });
    }

    // ScrollTrigger staggered choreography for Bento tiles & section grids
    if (typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
      document.querySelectorAll('[data-gsap-stagger]').forEach((container) => {
        const items = container.children;
        if (!items.length) return;
        gsap.from(items, {
          y: 22,
          opacity: 0,
          scale: 0.985,
          duration: 0.5,
          stagger: 0.07,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: container, start: 'top 86%', once: true }
        });
      });
    }
  },

  /* Pulse a container briefly when view/filter swaps */
  animateSwap(el) {
    if (!el || this.prefersReduced()) return;
    el.classList.remove('sl-view-enter');
    void el.offsetWidth;
    el.classList.add('sl-view-enter');
  },

  initToastContainer() {
    if (!document.getElementById('sl-toast-container')) {
      const container = document.createElement('div');
      container.id = 'sl-toast-container';
      container.className = 'sl-toast-container';
      container.setAttribute('role', 'status');
      container.setAttribute('aria-live', 'polite');
      document.body.appendChild(container);
    }
  },

  showToast(message, type = 'info', undoFn = null) {
    this.initToastContainer();
    const container = document.getElementById('sl-toast-container');
    const toast = document.createElement('div');
    const typeClass = type === 'success' ? 'sl-toast-success' : type === 'danger' ? 'sl-toast-danger' : type === 'warning' ? 'sl-toast-warning' : '';
    const icon = type === 'success' ? 'bi-check-circle-fill text-success-custom'
      : type === 'danger' ? 'bi-exclamation-circle-fill text-danger-custom'
      : type === 'warning' ? 'bi-exclamation-triangle-fill text-warning-custom'
      : 'bi-info-circle-fill text-link-custom';
    toast.className = `sl-toast ${typeClass}`;
    toast.innerHTML = `<i class="bi ${icon}"></i><span class="flex-grow-1">${this.escapeHtml(message)}</span>`;
    if (typeof undoFn === 'function') {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-sl btn-sl-ghost btn-sl-sm btn-sl-sm-compact';
      btn.style.color = 'var(--link)';
      btn.textContent = 'Undo';
      btn.addEventListener('click', () => { undoFn(); toast.remove(); });
      toast.appendChild(btn);
    }
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(6px)';
      toast.style.transition = 'opacity 180ms ease, transform 180ms ease';
      setTimeout(() => toast.remove(), 200);
    }, undoFn ? 5200 : 3200);
  },

  escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  },

  initScrollReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    if (this.prefersReduced() || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    els.forEach((el) => observer.observe(el));
  },

  /* BTN-07 Loading -> Checkmark Success Morph on form submit */
  initFormValidation() {
    document.querySelectorAll('form[data-sl-validate]').forEach((form) => {
      if (form.dataset.slBound) return;
      form.dataset.slBound = '1';
      form.setAttribute('novalidate', 'true');

      form.querySelectorAll('input, select, textarea').forEach((field) => {
        field.addEventListener('input', () => {
          if (field.value.trim()) field.classList.remove('is-invalid');
        });
      });

      form.addEventListener('submit', (e) => {
        e.preventDefault();
        let valid = true;
        let firstInvalid = null;
        form.querySelectorAll('[required]').forEach((input) => {
          const isCheck = input.type === 'checkbox';
          const ok = isCheck ? input.checked : Boolean(input.value.trim());
          const emailOk = input.type !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
          if (!ok || !emailOk) {
            input.classList.add('is-invalid');
            if (!firstInvalid) firstInvalid = input;
            valid = false;
          } else {
            input.classList.remove('is-invalid');
          }
        });

        form.querySelectorAll('[data-match]').forEach((confirmInput) => {
          const target = document.getElementById(confirmInput.getAttribute('data-match'));
          if (target && confirmInput.value !== target.value) {
            confirmInput.classList.add('is-invalid');
            if (!firstInvalid) firstInvalid = confirmInput;
            valid = false;
          }
        });

        if (!valid) {
          this.showToast('Please review the highlighted fields.', 'danger');
          if (firstInvalid) firstInvalid.focus();
          return;
        }

        const submitBtn = form.querySelector('button[type="submit"]');
        const origHtml = submitBtn ? submitBtn.innerHTML : '';
        const origWidth = submitBtn ? submitBtn.offsetWidth : 0;
        if (submitBtn) {
          if (origWidth) submitBtn.style.minWidth = `${origWidth}px`;
          submitBtn.setAttribute('aria-busy', 'true');
          submitBtn.classList.add('is-loading');
          submitBtn.innerHTML = `<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Saving`;
        }

        setTimeout(() => {
          if (submitBtn) {
            submitBtn.classList.remove('is-loading');
            submitBtn.classList.add('is-success');
            submitBtn.removeAttribute('aria-busy');
            submitBtn.innerHTML = `<i class="bi bi-check2"></i> Done`;
          }
          const msg = form.getAttribute('data-success-msg') || 'Saved successfully (Demo Mode).';
          this.showToast(msg, 'success');
          const redirect = form.getAttribute('data-redirect');
          if (redirect) {
            setTimeout(() => { window.location.href = redirect; }, 750);
          } else if (submitBtn) {
            setTimeout(() => {
              submitBtn.classList.remove('is-success');
              submitBtn.innerHTML = origHtml;
              submitBtn.style.minWidth = '';
            }, 1500);
          }
        }, 420);
      });
    });
  },

  initDrawerBackdrop() {
    if (!document.getElementById('slDrawerBackdrop')) {
      const backdrop = document.createElement('div');
      backdrop.id = 'slDrawerBackdrop';
      backdrop.className = 'sl-drawer-backdrop';
      backdrop.addEventListener('click', () => this.closeAllDrawers());
      document.body.appendChild(backdrop);
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') this.closeAllDrawers();
    });
  },

  _lastFocused: null,

  openDrawer(drawerId) {
    const drawer = document.getElementById(drawerId);
    const backdrop = document.getElementById('slDrawerBackdrop');
    if (!drawer || !backdrop) return;
    this._lastFocused = document.activeElement;
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    backdrop.classList.add('is-open');
    const focusable = drawer.querySelector('button, [href], input, select, textarea');
    if (focusable) setTimeout(() => focusable.focus(), 60);
  },

  closeAllDrawers() {
    document.querySelectorAll('.sl-drawer.is-open').forEach((d) => {
      d.classList.remove('is-open');
      d.setAttribute('aria-hidden', 'true');
    });
    const backdrop = document.getElementById('slDrawerBackdrop');
    if (backdrop) backdrop.classList.remove('is-open');
    if (this._lastFocused && typeof this._lastFocused.focus === 'function') {
      this._lastFocused.focus();
      this._lastFocused = null;
    }
  },

  initConfirmModal() {
    if (document.getElementById('slConfirmModal')) return;
    const div = document.createElement('div');
    div.innerHTML = `
      <div class="modal fade" id="slConfirmModal" tabindex="-1" aria-labelledby="slConfirmTitle" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title fw-semibold" id="slConfirmTitle">Confirm action</h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
              <p class="small mb-0" id="slConfirmBody">Are you sure you want to continue?</p>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn-sl btn-sl-outline" data-bs-dismiss="modal">Cancel</button>
              <button type="button" class="btn-sl btn-sl-danger" id="slConfirmOkBtn">Confirm</button>
            </div>
          </div>
        </div>
      </div>`;
    document.body.appendChild(div.firstElementChild);
  },

  confirmAction({ title = 'Confirm action', body = 'Are you sure?', confirmLabel = 'Confirm', danger = true, onConfirm }) {
    this.initConfirmModal();
    const modalEl = document.getElementById('slConfirmModal');
    document.getElementById('slConfirmTitle').textContent = title;
    document.getElementById('slConfirmBody').textContent = body;
    const okBtn = document.getElementById('slConfirmOkBtn');
    okBtn.textContent = confirmLabel;
    okBtn.className = danger ? 'btn-sl btn-sl-danger' : 'btn-sl btn-sl-primary';
    const newBtn = okBtn.cloneNode(true);
    okBtn.parentNode.replaceChild(newBtn, okBtn);
    const modal = bootstrap.Modal.getOrCreateInstance(modalEl);
    newBtn.addEventListener('click', () => {
      modal.hide();
      if (typeof onConfirm === 'function') onConfirm();
    });
    modal.show();
  },

  initCommandShortcut() {
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        const modalEl = document.getElementById('slQuickJumpModal');
        if (modalEl && typeof bootstrap !== 'undefined') {
          e.preventDefault();
          bootstrap.Modal.getOrCreateInstance(modalEl).show();
          setTimeout(() => {
            const inp = document.getElementById('slQuickJumpInput');
            if (inp) inp.focus();
          }, 120);
        }
      }
    });
  },

  exportCsv(filename, headers, rows) {
    const csv = [headers, ...rows]
      .map((r) => r.map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    this.showToast(`Exported ${filename}`, 'success');
  }
};

document.addEventListener('DOMContentLoaded', () => {
  window.SkillLoopApp.init();
});
