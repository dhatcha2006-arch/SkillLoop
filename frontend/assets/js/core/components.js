/**
 * SkillLoop Reusable Layout Component Injector
 * - Public Shell (WEB-01 clean header + Light/Dark toggle + footer)
 * - User Dashboard Shell (USR-01 collapsible sidebar + breadcrumb + Ctrl+K + notification menu)
 * - Admin Operational Shell (ADM-01 slim rail + environment badge + time-range + theme toggle)
 */
window.SkillLoopComponents = {
  getBasePath() {
    return document.body.getAttribute('data-base') || '.';
  },

  themeButtonHtml() {
    const isDark = (document.documentElement.getAttribute('data-theme') || 'light') === 'dark';
    return `
      <label class="sl-theme-switch" title="${isDark ? 'Switch to light mode' : 'Switch to dark mode'}">
        <input type="checkbox" data-theme-toggle ${isDark ? 'checked' : ''} aria-label="Toggle dark mode" onchange="SkillLoopApp.toggleTheme()">
        <span class="sl-theme-thumb" aria-hidden="true"></span>
        <i class="bi bi-sun" aria-hidden="true"></i>
        <i class="bi bi-moon" aria-hidden="true"></i>
      </label>`;
  },

  injectSkipLink() {
    if (!document.querySelector('.skip-link')) {
      const a = document.createElement('a');
      a.className = 'skip-link';
      a.href = '#main-content';
      a.textContent = 'Skip to main content';
      document.body.prepend(a);
    }
  },

  injectQuickJumpModal(base, isAdmin) {
    if (document.getElementById('slQuickJumpModal')) return;
    const links = isAdmin ? [
      { label: 'Admin Overview (Ops Home)', icon: 'bi-speedometer2', href: `${base}/pages/admin/overview.html` },
      { label: 'User Management', icon: 'bi-people', href: `${base}/pages/admin/users.html` },
      { label: 'Reports & Safety Triage', icon: 'bi-flag', href: `${base}/pages/admin/reports.html` },
      { label: 'Skill Categories', icon: 'bi-tags', href: `${base}/pages/admin/categories.html` },
      { label: 'Exchange Monitor', icon: 'bi-arrow-left-right', href: `${base}/pages/admin/exchanges.html` },
      { label: 'Platform Analytics', icon: 'bi-graph-up', href: `${base}/pages/admin/analytics.html` },
      { label: 'Content & FAQs', icon: 'bi-file-earmark-text', href: `${base}/pages/admin/content.html` },
      { label: 'Feature Flags & Settings', icon: 'bi-toggles', href: `${base}/pages/admin/settings.html` },
      { label: 'Switch to User Dashboard', icon: 'bi-person-workspace', href: `${base}/pages/dashboard/overview.html` }
    ] : [
      { label: 'Dashboard Overview', icon: 'bi-grid', href: `${base}/pages/dashboard/overview.html` },
      { label: 'Exchange Requests Pipeline', icon: 'bi-kanban', href: `${base}/pages/dashboard/requests.html` },
      { label: 'Find Learning Partners', icon: 'bi-search', href: `${base}/pages/dashboard/find-partners.html` },
      { label: 'Messages & Facts Rail', icon: 'bi-chat-dots', href: `${base}/pages/dashboard/messages.html` },
      { label: 'Learning Sessions Calendar', icon: 'bi-calendar3', href: `${base}/pages/dashboard/sessions.html` },
      { label: 'Learning Progress Tracks', icon: 'bi-journal-check', href: `${base}/pages/dashboard/progress.html` },
      { label: 'My Skills', icon: 'bi-lightning', href: `${base}/pages/dashboard/my-skills.html` },
      { label: 'My Profile', icon: 'bi-person', href: `${base}/pages/dashboard/profile.html` },
      { label: 'Settings', icon: 'bi-gear', href: `${base}/pages/dashboard/settings.html` },
      { label: 'Switch to Admin Console', icon: 'bi-shield-check', href: `${base}/pages/admin/overview.html` }
    ];

    const wrap = document.createElement('div');
    wrap.innerHTML = `
      <div class="modal fade" id="slQuickJumpModal" tabindex="-1" aria-label="Quick navigation">
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content">
            <div class="p-3 border-bottom border-muted-custom">
              <div class="sl-input-icon-wrap">
                <i class="bi bi-search"></i>
                <input type="text" id="slQuickJumpInput" class="sl-input" placeholder="Jump to page..." aria-label="Filter pages">
              </div>
            </div>
            <div class="p-2" id="slQuickJumpList" style="max-height:320px;overflow-y:auto;">
              ${links.map(l => `
                <a href="${l.href}" class="sl-cmd-item" data-cmd-label="${l.label.toLowerCase()}">
                  <span class="d-flex align-items-center gap-2"><i class="bi ${l.icon} text-muted-custom"></i>${l.label}</span>
                  <i class="bi bi-arrow-return-left text-muted-custom small"></i>
                </a>`).join('')}
            </div>
          </div>
        </div>
      </div>`;
    document.body.appendChild(wrap.firstElementChild);

    const input = document.getElementById('slQuickJumpInput');
    if (input) {
      input.addEventListener('input', () => {
        const q = input.value.trim().toLowerCase();
        document.querySelectorAll('#slQuickJumpList .sl-cmd-item').forEach((item) => {
          item.style.display = item.dataset.cmdLabel.includes(q) ? 'flex' : 'none';
        });
      });
    }
  },

  renderPublicLayout(activePage) {
    this.injectSkipLink();
    const base = this.getBasePath();
    const navMount = document.getElementById('pub-navbar-mount');
    const footerMount = document.getElementById('pub-footer-mount');

    if (navMount) {
      navMount.innerHTML = `
        <header class="pub-navbar">
          <div class="container-custom d-flex align-items-center justify-content-between gap-3">
            <a href="${base}/index.html" class="pub-brand">
              <span class="pub-brand-mark"><i class="bi bi-arrow-repeat"></i></span>
              <span>SkillLoop</span>
            </a>
            <nav class="d-none d-lg-block" aria-label="Primary navigation">
              <ul class="pub-nav-links">
                <li><a href="${base}/pages/public/explore.html" class="pub-nav-link ${activePage === 'explore' ? 'active' : ''}">Explore Skills</a></li>
                <li><a href="${base}/pages/public/how-it-works.html" class="pub-nav-link ${activePage === 'how' ? 'active' : ''}">How It Works</a></li>
                <li><a href="${base}/pages/public/community.html" class="pub-nav-link ${activePage === 'community' ? 'active' : ''}">Community</a></li>
                <li><a href="${base}/pages/public/about.html" class="pub-nav-link ${activePage === 'about' ? 'active' : ''}">About</a></li>
                <li><a href="${base}/pages/public/contact.html" class="pub-nav-link ${activePage === 'contact' ? 'active' : ''}">Contact</a></li>
              </ul>
            </nav>
            <div class="d-none d-lg-flex align-items-center gap-2">
              ${this.themeButtonHtml()}
              <a href="${base}/pages/auth/login.html" class="btn-sl btn-sl-outline">Log in</a>
              <a href="${base}/pages/auth/register.html" class="btn-sl btn-sl-primary">Join free</a>
            </div>
            <div class="d-flex d-lg-none align-items-center gap-1">
              ${this.themeButtonHtml()}
              <button class="btn-sl btn-sl-outline btn-sl-icon" type="button" data-bs-toggle="offcanvas" data-bs-target="#pubMobileNav" aria-label="Open menu">
                <i class="bi bi-list fs-5"></i>
              </button>
            </div>
          </div>
        </header>
        <div class="offcanvas offcanvas-end" tabindex="-1" id="pubMobileNav" aria-label="Mobile menu">
          <div class="offcanvas-header border-bottom border-muted-custom">
            <span class="pub-brand"><span class="pub-brand-mark"><i class="bi bi-arrow-repeat"></i></span>SkillLoop</span>
            <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
          </div>
          <div class="offcanvas-body d-flex flex-column gap-2">
            <a href="${base}/pages/public/explore.html" class="app-nav-link ${activePage === 'explore' ? 'active' : ''}">Explore Skills</a>
            <a href="${base}/pages/public/how-it-works.html" class="app-nav-link ${activePage === 'how' ? 'active' : ''}">How It Works</a>
            <a href="${base}/pages/public/community.html" class="app-nav-link ${activePage === 'community' ? 'active' : ''}">Community</a>
            <a href="${base}/pages/public/about.html" class="app-nav-link ${activePage === 'about' ? 'active' : ''}">About Us</a>
            <a href="${base}/pages/public/contact.html" class="app-nav-link ${activePage === 'contact' ? 'active' : ''}">Contact Us</a>
            <hr class="border-muted-custom my-2">
            <a href="${base}/pages/dashboard/overview.html" class="app-nav-link">User Dashboard Demo</a>
            <a href="${base}/pages/admin/overview.html" class="app-nav-link">Admin Console Demo</a>
            <hr class="border-muted-custom my-2">
            <a href="${base}/pages/auth/login.html" class="btn-sl btn-sl-outline w-100">Log in</a>
            <a href="${base}/pages/auth/register.html" class="btn-sl btn-sl-primary w-100">Join free</a>
          </div>
        </div>
      `;
    }

    if (footerMount) {
      footerMount.innerHTML = `
        <footer class="pub-footer">
          <div class="container-custom">
            <div class="row g-4 pb-4">
              <div class="col-lg-4">
                <a href="${base}/index.html" class="pub-brand mb-2">
                  <span class="pub-brand-mark"><i class="bi bi-arrow-repeat"></i></span>
                  <span>SkillLoop</span>
                </a>
                <p class="small text-muted-custom mb-3" style="max-width:34ch;">
                  Structured peer-to-peer skill exchange. Teach what you know, learn what you want next—no fees, just balanced reciprocity.
                </p>
                <span class="sl-tag-chip"><i class="bi bi-palette"></i> SkillLoop Community</span>
              </div>
              <div class="col-6 col-lg-2">
                <div class="pub-footer-title">Platform</div>
                <ul class="pub-footer-links">
                  <li><a href="${base}/pages/public/explore.html">Explore Skills</a></li>
                  <li><a href="${base}/pages/public/how-it-works.html">How It Works</a></li>
                  <li><a href="${base}/pages/public/community.html">Community</a></li>
                </ul>
              </div>
              <div class="col-6 col-lg-2">
                <div class="pub-footer-title">Workspaces</div>
                <ul class="pub-footer-links">
                  <li><a href="${base}/pages/dashboard/overview.html">User Dashboard</a></li>
                  <li><a href="${base}/pages/admin/overview.html">Admin Console</a></li>
                  <li><a href="${base}/pages/public/about.html">About Us</a></li>
                  <li><a href="${base}/pages/public/contact.html">Contact</a></li>
                </ul>
              </div>
              <div class="col-lg-4">
                <div class="pub-footer-title">Weekly match digest</div>
                <p class="small text-muted-custom mb-2">One concise summary of new skill pairs and study circles.</p>
                <form class="d-flex gap-2" data-sl-validate data-success-msg="Subscribed to the weekly digest.">
                  <input type="email" class="sl-input" placeholder="you@example.com" required aria-label="Email address for digest">
                  <button type="submit" class="btn-sl btn-sl-primary">Subscribe</button>
                </form>
              </div>
            </div>
            <div class="border-top border-muted-custom pt-3 d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2 small text-muted-custom">
              <span>&copy; 2026 SkillLoop Community. Peer-to-peer skill exchange community.</span>
              <span class="font-mono" style="font-size:11px;">HTML5 &middot; CSS3 &middot; Bootstrap 5 &middot; Vanilla JS</span>
            </div>
          </div>
        </footer>
      `;
      if (window.SkillLoopApp) window.SkillLoopApp.initFormValidation();
    }
  },

  renderUserDashboardShell(activePage, pageTitle) {
    this.injectSkipLink();
    document.body.classList.add('app-dense');
    if (localStorage.getItem('sl-sidebar-collapsed') === '1') {
      document.body.classList.add('sidebar-collapsed');
    }
    const base = this.getBasePath();
    this.injectQuickJumpModal(base, false);

    const mount = document.getElementById('dashboard-shell-mount');
    if (!mount) return;

    const navGroups = [
      { group: 'Workspace', items: [
        { id: 'overview', label: 'Overview', icon: 'bi-grid', href: `${base}/pages/dashboard/overview.html` },
        { id: 'requests', label: 'Exchange Requests', icon: 'bi-kanban', badge: '3', href: `${base}/pages/dashboard/requests.html` },
        { id: 'find-partners', label: 'Find Partners', icon: 'bi-search', href: `${base}/pages/dashboard/find-partners.html` },
        { id: 'connections', label: 'Connections', icon: 'bi-people', href: `${base}/pages/dashboard/connections.html` },
        { id: 'messages', label: 'Messages', icon: 'bi-chat-dots', badge: '1', href: `${base}/pages/dashboard/messages.html` }
      ]},
      { group: 'Learning', items: [
        { id: 'sessions', label: 'Sessions', icon: 'bi-calendar3', href: `${base}/pages/dashboard/sessions.html` },
        { id: 'progress', label: 'Progress Tracks', icon: 'bi-journal-check', href: `${base}/pages/dashboard/progress.html` },
        { id: 'my-skills', label: 'My Skills', icon: 'bi-lightning', href: `${base}/pages/dashboard/my-skills.html` },
        { id: 'reviews', label: 'Ratings & Reviews', icon: 'bi-star', href: `${base}/pages/dashboard/reviews.html` },
        { id: 'achievements', label: 'Achievements', icon: 'bi-award', href: `${base}/pages/dashboard/achievements.html` }
      ]},
      { group: 'Account', items: [
        { id: 'profile', label: 'My Profile', icon: 'bi-person', href: `${base}/pages/dashboard/profile.html` },
        { id: 'notifications', label: 'Notifications', icon: 'bi-bell', badge: '3', href: `${base}/pages/dashboard/notifications.html` },
        { id: 'settings', label: 'Settings', icon: 'bi-gear', href: `${base}/pages/dashboard/settings.html` }
      ]}
    ];

    const navHtml = navGroups.map(g => `
      <div class="app-nav-group">${g.group}</div>
      ${g.items.map(i => `
        <a href="${i.href}" class="app-nav-link ${activePage === i.id ? 'active' : ''}" title="${i.label}">
          <span class="app-nav-link-inner"><i class="bi ${i.icon}"></i><span class="app-nav-label">${i.label}</span></span>
          ${i.badge ? `<span class="sl-tab-count app-nav-badge">${i.badge}</span>` : ''}
        </a>`).join('')}
    `).join('');

    mount.innerHTML = `
      <div class="app-sidebar-backdrop" id="sidebarBackdrop"></div>
      <aside class="app-sidebar" id="appSidebar" aria-label="Dashboard sidebar">
        <div class="app-sidebar-header">
          <a href="${base}/index.html" class="pub-brand">
            <span class="pub-brand-mark"><i class="bi bi-arrow-repeat"></i></span>
            <span class="pub-brand-text">SkillLoop</span>
          </a>
          <button type="button" class="btn-sl btn-sl-ghost btn-sl-icon d-lg-none" id="closeSidebarBtn" aria-label="Close sidebar">
            <i class="bi bi-x-lg"></i>
          </button>
        </div>
        <nav class="app-sidebar-nav" aria-label="User navigation">${navHtml}</nav>
        <div class="app-sidebar-footer">
          <button type="button" class="app-nav-link border-0 bg-transparent w-100 d-none d-lg-flex" id="collapseSidebarBtn" title="Toggle compact sidebar">
            <span class="app-nav-link-inner"><i class="bi bi-layout-sidebar-inset"></i><span class="app-sidebar-footer-text">Collapse</span></span>
          </button>
          <a href="${base}/pages/admin/overview.html" class="app-nav-link" title="Switch to Admin Console">
            <span class="app-nav-link-inner"><i class="bi bi-shield-check"></i><span class="app-sidebar-footer-text">Admin Console</span></span>
          </a>
        </div>
      </aside>
    `;

    const topbarMount = document.getElementById('dashboard-topbar-mount');
    if (topbarMount) {
      topbarMount.innerHTML = `
        <header class="app-topbar">
          <div class="d-flex align-items-center gap-2 min-w-0">
            <button type="button" class="btn-sl btn-sl-outline btn-sl-icon d-lg-none" id="openSidebarBtn" aria-label="Open sidebar">
              <i class="bi bi-list"></i>
            </button>
            <div class="app-breadcrumb">
              <span class="crumb-root d-none d-sm-inline">Workspace</span>
              <span class="crumb-sep d-none d-sm-inline">/</span>
              <span class="crumb-current">${pageTitle}</span>
            </div>
          </div>
          <div class="d-flex align-items-center gap-2">
            <button type="button" class="btn-sl btn-sl-outline btn-sl-sm d-none d-md-inline-flex gap-2" data-bs-toggle="modal" data-bs-target="#slQuickJumpModal">
              <i class="bi bi-search text-muted-custom"></i>
              <span class="text-muted-custom">Jump to...</span>
              <span class="sl-kbd">Ctrl K</span>
            </button>
            ${this.themeButtonHtml()}
            <div class="dropdown">
              <button type="button" class="btn-sl btn-sl-ghost btn-sl-icon position-relative" data-bs-toggle="dropdown" aria-expanded="false" aria-label="Notifications">
                <i class="bi bi-bell"></i>
                <span class="sl-dot sl-dot-danger position-absolute" style="top:6px;right:6px;"></span>
              </button>
              <div class="dropdown-menu dropdown-menu-end p-0" style="width:300px;">
                <div class="px-3 py-2 border-bottom border-muted-custom d-flex justify-content-between align-items-center">
                  <strong class="small">Notifications</strong>
                  <a href="${base}/pages/dashboard/notifications.html" class="small">View inbox</a>
                </div>
                <div class="sl-divider-y">
                  <a href="${base}/pages/dashboard/requests.html" class="dropdown-item py-2 text-wrap">
                    <div class="d-flex gap-2 align-items-start"><span class="feed-unread-dot"></span><div><div class="fw-semibold" style="font-size:12px;">Divya Natarajan sent a request</div><div class="text-muted-custom" style="font-size:11px;">Figma ↔ Python &middot; 2h ago</div></div></div>
                  </a>
                  <a href="${base}/pages/dashboard/sessions.html" class="dropdown-item py-2 text-wrap">
                    <div class="d-flex gap-2 align-items-start"><span class="feed-unread-dot"></span><div><div class="fw-semibold" style="font-size:12px;">Session today at 20:00</div><div class="text-muted-custom" style="font-size:11px;">Flask Routing &amp; Blueprints</div></div></div>
                  </a>
                </div>
              </div>
            </div>
            <div class="dropdown">
              <button type="button" class="btn-sl btn-sl-ghost btn-sl-sm dropdown-toggle gap-2 px-2" data-bs-toggle="dropdown" aria-expanded="false">
                <span class="sl-avatar sl-avatar-xs sl-avatar-tint-1"><img src="${base}/assets/img/avatar-karthik.jpg" alt="Karthik Subramanian"></span>
                <span class="d-none d-sm-inline fw-medium">Karthik</span>
              </button>
              <ul class="dropdown-menu dropdown-menu-end">
                <li class="px-3 py-2 border-bottom border-muted-custom">
                  <div class="fw-semibold small">Karthik Subramanian</div>
                  <div class="text-muted-custom" style="font-size:11px;">@karthik.sub &middot; Demo User</div>
                </li>
                <li><a class="dropdown-item mt-1" href="${base}/pages/dashboard/profile.html"><i class="bi bi-person me-2"></i>My Profile</a></li>
                <li><a class="dropdown-item" href="${base}/pages/dashboard/my-skills.html"><i class="bi bi-lightning me-2"></i>My Skills</a></li>
                <li><a class="dropdown-item" href="${base}/pages/dashboard/settings.html"><i class="bi bi-gear me-2"></i>Settings</a></li>
                <li><hr class="dropdown-divider"></li>
                <li><a class="dropdown-item text-danger-custom" href="${base}/index.html"><i class="bi bi-box-arrow-right me-2"></i>Log out</a></li>
              </ul>
            </div>
          </div>
        </header>
      `;
    }

    this.bindSidebarToggle();
  },

  renderAdminShell(activePage, pageTitle) {
    this.injectSkipLink();
    document.body.classList.add('app-dense');
    const base = this.getBasePath();
    this.injectQuickJumpModal(base, true);

    const mount = document.getElementById('admin-shell-mount');
    if (!mount) return;

    const navGroups = [
      { group: 'Operations', items: [
        { id: 'overview', label: 'Ops Home', icon: 'bi-activity', href: `${base}/pages/admin/overview.html` },
        { id: 'reports', label: 'Incidents', icon: 'bi-exclamation-octagon', badge: '2', href: `${base}/pages/admin/reports.html` },
        { id: 'analytics', label: 'Analytics', icon: 'bi-graph-up-arrow', href: `${base}/pages/admin/analytics.html` }
      ]},
      { group: 'Directory', items: [
        { id: 'users', label: 'Users', icon: 'bi-people', href: `${base}/pages/admin/users.html` },
        { id: 'categories', label: 'Categories & Skills', icon: 'bi-folder2-open', href: `${base}/pages/admin/categories.html` },
        { id: 'exchanges', label: 'Exchanges', icon: 'bi-arrow-left-right', href: `${base}/pages/admin/exchanges.html` }
      ]},
      { group: 'Platform', items: [
        { id: 'content', label: 'Content & FAQs', icon: 'bi-file-earmark-text', href: `${base}/pages/admin/content.html` },
        { id: 'settings', label: 'Flags & Audit', icon: 'bi-toggles', href: `${base}/pages/admin/settings.html` }
      ]}
    ];

    const navHtml = navGroups.map(g => `
      <div class="app-nav-group">${g.group}</div>
      ${g.items.map(i => `
        <a href="${i.href}" class="app-nav-link ${activePage === i.id ? 'active' : ''}">
          <span class="app-nav-link-inner"><i class="bi ${i.icon}"></i><span class="app-nav-label">${i.label}</span></span>
          ${i.badge ? `<span class="sl-badge sl-badge-danger">${i.badge}</span>` : ''}
        </a>`).join('')}
    `).join('');

    mount.innerHTML = `
      <div class="app-sidebar-backdrop" id="sidebarBackdrop"></div>
      <aside class="app-sidebar" id="appSidebar" aria-label="Admin sidebar">
        <div class="app-sidebar-header">
          <a href="${base}/pages/admin/overview.html" class="pub-brand">
            <span class="pub-brand-mark" style="background:var(--link);color:var(--on-primary);"><i class="bi bi-shield-check"></i></span>
            <span class="pub-brand-text">SkillLoop <span class="text-muted-custom fw-normal">Admin</span></span>
          </a>
          <button type="button" class="btn-sl btn-sl-ghost btn-sl-icon d-lg-none" id="closeSidebarBtn" aria-label="Close sidebar">
            <i class="bi bi-x-lg"></i>
          </button>
        </div>
        <nav class="app-sidebar-nav" aria-label="Admin navigation">${navHtml}</nav>
        <div class="app-sidebar-footer">
          <a href="${base}/pages/dashboard/overview.html" class="app-nav-link">
            <span class="app-nav-link-inner"><i class="bi bi-arrow-left"></i><span>User Workspace</span></span>
          </a>
        </div>
      </aside>
    `;

    const topbarMount = document.getElementById('admin-topbar-mount');
    if (topbarMount) {
      topbarMount.innerHTML = `
        <header class="app-topbar">
          <div class="d-flex align-items-center gap-2 min-w-0">
            <button type="button" class="btn-sl btn-sl-outline btn-sl-icon d-lg-none" id="openSidebarBtn" aria-label="Open sidebar">
              <i class="bi bi-list"></i>
            </button>
            <div class="app-breadcrumb">
              <span class="crumb-root d-none d-sm-inline">Admin</span>
              <span class="crumb-sep d-none d-sm-inline">/</span>
              <span class="crumb-current">${pageTitle}</span>
            </div>
            <span class="admin-env-pill d-none d-md-inline-flex"><i class="bi bi-circle-fill" style="font-size:6px;"></i> staging</span>
          </div>
          <div class="d-flex align-items-center gap-2">
            <button type="button" class="btn-sl btn-sl-outline btn-sl-sm d-none d-md-inline-flex gap-2" data-bs-toggle="modal" data-bs-target="#slQuickJumpModal">
              <i class="bi bi-search text-muted-custom"></i>
              <span class="sl-kbd">Ctrl K</span>
            </button>
            <select class="sl-select d-none d-sm-block" style="width:auto;min-height:30px;padding:2px 26px 2px 10px;font-size:12px;" id="adminTimeRange" aria-label="Time range">
              <option value="15m">Past 15 min</option>
              <option value="24h" selected>Past 24 hours</option>
              <option value="7d">Past 7 days</option>
              <option value="30d">Past 30 days</option>
            </select>
            <button type="button" class="btn-sl btn-sl-outline btn-sl-icon" id="adminRefreshBtn" title="Refresh data" aria-label="Refresh">
              <i class="bi bi-arrow-clockwise"></i>
            </button>
            ${this.themeButtonHtml()}
            <span class="sl-avatar sl-avatar-xs sl-avatar-tint-1" title="Admin Demo">AD</span>
          </div>
        </header>
      `;

      const refreshBtn = document.getElementById('adminRefreshBtn');
      if (refreshBtn) {
        refreshBtn.addEventListener('click', () => {
          const icon = refreshBtn.querySelector('i');
          if (icon) icon.style.transform = 'rotate(360deg)';
          icon.style.transition = 'transform 400ms ease';
          setTimeout(() => {
            icon.style.transition = '';
            icon.style.transform = '';
          }, 420);
          window.dispatchEvent(new CustomEvent('sl-admin-refresh'));
          window.SkillLoopApp.showToast('Operational snapshot refreshed.', 'info');
        });
      }
      const rangeSel = document.getElementById('adminTimeRange');
      if (rangeSel) {
        rangeSel.addEventListener('change', () => {
          window.dispatchEvent(new CustomEvent('sl-admin-range', { detail: { range: rangeSel.value } }));
        });
      }
    }

    this.bindSidebarToggle();
  },

  bindSidebarToggle() {
    const sidebar = document.getElementById('appSidebar');
    const backdrop = document.getElementById('sidebarBackdrop');
    const openBtn = document.getElementById('openSidebarBtn');
    const closeBtn = document.getElementById('closeSidebarBtn');
    const collapseBtn = document.getElementById('collapseSidebarBtn');

    const toggleMobile = (open) => {
      if (!sidebar || !backdrop) return;
      sidebar.classList.toggle('is-open', open);
      backdrop.classList.toggle('is-open', open);
    };

    if (openBtn) openBtn.addEventListener('click', () => toggleMobile(true));
    if (closeBtn) closeBtn.addEventListener('click', () => toggleMobile(false));
    if (backdrop) backdrop.addEventListener('click', () => toggleMobile(false));

    if (collapseBtn) {
      collapseBtn.addEventListener('click', () => {
        const collapsed = document.body.classList.toggle('sidebar-collapsed');
        localStorage.setItem('sl-sidebar-collapsed', collapsed ? '1' : '0');
      });
    }
  }
};
