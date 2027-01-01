/**
 * SkillLoop UI Animation Layer powered by Motion (motion.dev vanilla JS ESM)
 * Adds spring-physics UI feedback on buttons, mode pills, accordions, and cards.
 * Gracefully degrades to CSS transitions if offline or prefers-reduced-motion is enabled.
 */
(async () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let motion;
  try {
    motion = await import('https://cdn.jsdelivr.net/npm/motion@11.15.0/+esm');
  } catch (_) {
    return; // Offline graceful fallback (CSS transitions still active)
  }

  const { animate, spring } = motion;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // Spring press tactile bounce on primary CTAs & mode chips
  document.addEventListener('pointerdown', (e) => {
    const btn = e.target.closest('.btn-sl, .deck3d-mode-btn, .orbit-mode-btn');
    if (!btn) return;
    animate(btn, { scale: [1, 0.95] }, { duration: 0.1 });
  });

  document.addEventListener('pointerup', (e) => {
    const btn = e.target.closest('.btn-sl, .deck3d-mode-btn, .orbit-mode-btn');
    if (!btn) return;
    animate(btn, { scale: 1 }, { easing: spring({ stiffness: 460, damping: 24 }) });
  });

  // Spring reveal bounce on FAQ accordion expand
  document.addEventListener('shown.bs.collapse', (e) => {
    const body = e.target.querySelector('.accordion-body');
    if (!body) return;
    animate(body, { opacity: [0, 1], y: [-6, 0] }, { duration: 0.28, easing: [0.16, 1, 0.3, 1] });
  });

  // Spring scale pulse when switching 3D deck modes or orbit modes
  document.addEventListener('click', (e) => {
    const pill = e.target.closest('.deck3d-mode-btn, .orbit-mode-btn');
    if (!pill) return;
    animate(pill, { scale: [0.92, 1] }, { easing: spring({ stiffness: 520, damping: 22 }) });
  });

  // Smooth spring reset feedback on .sl-tilt-3d cards (CSS 3D perspective depth)
  if (finePointer) {
    const bindTilts = () => {
      document.querySelectorAll('.sl-tilt-3d').forEach((card) => {
        if (card.dataset.tiltBound) return;
        card.dataset.tiltBound = '1';
        card.addEventListener('pointermove', (e) => {
          const r = card.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;
          const ry = (px - 0.5) * 10;
          const rx = (0.5 - py) * 8;
          card.style.transform = `perspective(950px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateZ(6px)`;
          card.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
          card.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
        });
        card.addEventListener('pointerleave', () => {
          card.style.transform = '';
          animate(card, { scale: [1.01, 1] }, { easing: spring({ stiffness: 360, damping: 26 }) });
        });
      });
    };
    bindTilts();
    // Re-bind after dynamic JS card renders
    setTimeout(bindTilts, 250);
  }
})();
