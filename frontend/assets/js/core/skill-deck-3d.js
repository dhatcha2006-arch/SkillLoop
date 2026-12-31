/**
 * 3D-09 Interactive CSS3D Skill Deck (Sphere | Helix | Ring | Grid)
 * Faithful adaptation of css3d_periodictable (Handbook p. 22)
 * - 16 real, clickable HTML skill cards arranged in true 3D space
 * - Smoothly morphs between Sphere, Helix, Ring, and Grid layouts
 * - Pointer drag-to-orbit with smooth velocity damping + gentle auto-rotate
 * - Pauses when tab is hidden, hovered, dragged, or prefers-reduced-motion
 */
window.SkillLoopDeck3D = {
  skills: [
    { code: 'PY', name: 'Python', cat: 'Engineering', peers: '54 swaps', q: 'Python' },
    { code: 'FG', name: 'Figma', cat: 'Design', peers: '61 swaps', q: 'Figma' },
    { code: 'SQ', name: 'SQL', cat: 'Data', peers: '41 swaps', q: 'SQL' },
    { code: 'ES', name: 'Spanish', cat: 'Languages', peers: '44 swaps', q: 'Spanish' },
    { code: 'FL', name: 'Flask', cat: 'Engineering', peers: '38 swaps', q: 'Flask' },
    { code: 'UX', name: 'UX Research', cat: 'Design', peers: '32 swaps', q: 'UX' },
    { code: 'PD', name: 'Pandas', cat: 'Data', peers: '29 swaps', q: 'Pandas' },
    { code: 'CW', name: 'Copywriting', cat: 'Languages', peers: '23 swaps', q: 'Copywriting' },
    { code: 'JS', name: 'JavaScript', cat: 'Engineering', peers: '49 swaps', q: 'JavaScript' },
    { code: 'A11', name: 'WCAG AA', cat: 'Design', peers: '27 swaps', q: 'Accessibility' },
    { code: 'ST', name: 'Statistics', cat: 'Data', peers: '24 swaps', q: 'Statistics' },
    { code: 'EN', name: 'Tech Writing', cat: 'Languages', peers: '21 swaps', q: 'Writing' },
    { code: 'GT', name: 'Git & PRs', cat: 'Engineering', peers: '38 swaps', q: 'Git' },
    { code: 'DS', name: 'Design Sys', cat: 'Design', peers: '35 swaps', q: 'Design' },
    { code: 'BI', name: 'Dashboards', cat: 'Data', peers: '26 swaps', q: 'Data' },
    { code: 'DK', name: 'Docker', cat: 'Engineering', peers: '19 swaps', q: 'Docker' }
  ],

  init(mountId, options = {}) {
    const world = document.getElementById(mountId);
    const stage = world ? world.parentElement : null;
    if (!world || !stage) return null;

    const base = options.basePath || '.';
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isNarrow = () => window.innerWidth < 576;

    // Build 16 real clickable HTML skill cards
    world.innerHTML = this.skills.map((s, i) => `
      <a href="${base}/pages/public/explore.html?cat=${encodeURIComponent(s.cat)}"
         class="deck3d-card" data-cat="${s.cat}" data-idx="${i}"
         aria-label="${s.name} — ${s.cat} (${s.peers})">
        <div class="deck3d-card-top"><span>${s.code}</span><span>${s.cat.slice(0, 3).toUpperCase()}</span></div>
        <div class="deck3d-card-title">${s.name}</div>
        <div class="deck3d-card-meta">${s.peers}</div>
      </a>`).join('');

    const cards = Array.from(world.querySelectorAll('.deck3d-card'));
    let mode = prefersReduced ? 'grid' : 'sphere';
    let rotY = -18;
    let rotX = 12;
    let velY = 0;
    let velX = 0;
    let dragging = false;
    let hovered = false;
    let lastX = 0;
    let lastY = 0;
    let paused = prefersReduced;
    let rafId = null;

    const applyLayout = (nextMode) => {
      mode = nextMode;
      const n = cards.length;
      const scale = isNarrow() ? 0.72 : 1;

      cards.forEach((card, i) => {
        if (nextMode === 'sphere') {
          const phi = Math.acos(-1 + (2 * i + 1) / n);
          const theta = Math.sqrt(n * Math.PI) * phi;
          const rad = 162 * scale;
          const x = rad * Math.cos(theta) * Math.sin(phi);
          const y = rad * Math.cos(phi) * 0.88;
          const z = rad * Math.sin(theta) * Math.sin(phi);
          const ry = (theta * 180) / Math.PI;
          const rx = 90 - (phi * 180) / Math.PI;
          card.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${(-ry + 90).toFixed(1)}deg) rotateX(${(rx * 0.25).toFixed(1)}deg)`;
        } else if (nextMode === 'helix') {
          const theta = i * 0.56;
          const y = (i - (n - 1) / 2) * (20 * scale);
          const rad = 205 * scale;
          const x = rad * Math.sin(theta);
          const z = rad * Math.cos(theta);
          const ry = (theta * 180) / Math.PI;
          card.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${ry.toFixed(1)}deg)`;
        } else if (nextMode === 'ring') {
          const angle = (i / n) * 360;
          const rad = 248 * scale;
          card.style.transform = `rotateY(${angle.toFixed(1)}deg) translateZ(${rad.toFixed(1)}px)`;
        } else {
          // Crisp 4×4 Grid facing forward
          const col = i % 4;
          const row = Math.floor(i / 4);
          const gx = (col - 1.5) * (126 * scale);
          const gy = (row - 1.5) * (92 * scale);
          card.style.transform = `translate3d(${gx.toFixed(1)}px, ${gy.toFixed(1)}px, 0px) rotateY(0deg) rotateX(0deg)`;
        }
      });

      if (nextMode === 'grid') {
        rotX = 0; rotY = 0; velX = 0; velY = 0;
        world.style.transition = 'transform 650ms cubic-bezier(0.16, 1, 0.3, 1)';
        world.style.transform = 'rotateX(0deg) rotateY(0deg)';
        setTimeout(() => { world.style.transition = ''; }, 680);
      }
    };

    const setWorldTransform = () => {
      world.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
    };

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      if (document.hidden) return;
      if (!dragging) {
        if (Math.abs(velY) > 0.01 || Math.abs(velX) > 0.01) {
          rotY += velY;
          rotX = Math.max(-42, Math.min(42, rotX + velX));
          velY *= 0.94;
          velX *= 0.94;
          setWorldTransform();
        } else if (!paused && !hovered && mode !== 'grid') {
          rotY += mode === 'ring' ? 0.16 : 0.22;
          setWorldTransform();
        }
      }
    };

    stage.addEventListener('pointerdown', (e) => {
      if (e.target.closest('a')) return;
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      stage.setPointerCapture(e.pointerId);
    });

    stage.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      velY = dx * 0.26;
      velX = -dy * 0.2;
      rotY += velY;
      rotX = Math.max(-42, Math.min(42, rotX + velX));
      setWorldTransform();
    });

    const endDrag = () => { dragging = false; };
    stage.addEventListener('pointerup', endDrag);
    stage.addEventListener('pointercancel', endDrag);
    stage.addEventListener('pointerenter', () => { hovered = true; });
    stage.addEventListener('pointerleave', () => { hovered = false; dragging = false; });

    window.addEventListener('resize', () => applyLayout(mode));
    window.addEventListener('beforeunload', () => { if (rafId) cancelAnimationFrame(rafId); });

    applyLayout(mode);
    setWorldTransform();
    tick();

    return {
      setMode: applyLayout,
      getMode: () => mode,
      togglePause() { paused = !paused; return paused; },
      isPaused: () => paused,
      reset() { rotX = mode === 'grid' ? 0 : 12; rotY = mode === 'grid' ? 0 : -18; velX = 0; velY = 0; setWorldTransform(); }
    };
  }
};
