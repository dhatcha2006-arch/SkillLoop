/**
 * SkillLoop Reusable Data Table Engine (ADM-02 OpenObserve + Master System Rule F)
 * Supports: search, filter chips, column sort, pagination, bulk selection,
 *           column visibility, CSV export, sticky headers, mobile card fallback.
 */
window.SkillLoopTable = {
  create(config) {
    const state = {
      data: [...config.rows],
      search: '',
      filter: 'all',
      sortKey: config.defaultSort || null,
      sortDir: 'asc',
      page: 1,
      pageSize: config.pageSize || 6,
      selected: new Set(),
      hiddenCols: new Set()
    };

    const root = document.getElementById(config.mountId);
    if (!root) return null;

    const getFiltered = () => {
      const q = state.search.trim().toLowerCase();
      let rows = state.data.filter((r) => {
        const matchFilter = !config.filterFn || state.filter === 'all' || config.filterFn(r, state.filter);
        const matchSearch = !q || config.searchFn(r, q);
        return matchFilter && matchSearch;
      });
      if (state.sortKey) {
        const col = config.columns.find((c) => c.key === state.sortKey);
        rows = [...rows].sort((a, b) => {
          const av = col && col.sortValue ? col.sortValue(a) : a[state.sortKey];
          const bv = col && col.sortValue ? col.sortValue(b) : b[state.sortKey];
          if (typeof av === 'number' && typeof bv === 'number') return state.sortDir === 'asc' ? av - bv : bv - av;
          return state.sortDir === 'asc' ? String(av).localeCompare(String(bv)) : String(bv).localeCompare(String(av));
        });
      }
      return rows;
    };

    const render = () => {
      const filtered = getFiltered();
      const total = filtered.length;
      const totalPages = Math.max(1, Math.ceil(total / state.pageSize));
      if (state.page > totalPages) state.page = totalPages;
      const start = (state.page - 1) * state.pageSize;
      const pageRows = filtered.slice(start, start + state.pageSize);
      const visCols = config.columns.filter((c) => !state.hiddenCols.has(c.key));
      const allPageSelected = pageRows.length > 0 && pageRows.every((r) => state.selected.has(r.id));

      root.innerHTML = `
        <div class="sl-table-card sl-table-responsive-cards">
          <div class="sl-table-toolbar">
            <div class="d-flex flex-wrap align-items-center gap-2">
              <div class="sl-filter-pills">
                ${(config.filters || []).map((f) => {
                  const cnt = f.value === 'all' ? state.data.length : state.data.filter((r) => config.filterFn(r, f.value)).length;
                  return `<button type="button" class="sl-filter-pill ${state.filter === f.value ? 'active' : ''}" data-tbl-filter="${f.value}">${f.label} <span class="count">${cnt}</span></button>`;
                }).join('')}
              </div>
            </div>
            <div class="d-flex flex-wrap align-items-center gap-2">
              <div class="sl-input-icon-wrap" style="min-width:210px;">
                <i class="bi bi-search"></i>
                <input type="text" class="sl-input" style="min-height:32px;font-size:12px;" data-tbl-search placeholder="${config.searchPlaceholder || 'Search...'}" value="${SkillLoopApp.escapeHtml(state.search)}">
              </div>
              <div class="dropdown">
                <button type="button" class="btn-sl btn-sl-outline btn-sl-sm btn-sl-sm-compact dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false">
                  <i class="bi bi-layout-three-columns"></i> Columns
                </button>
                <div class="dropdown-menu dropdown-menu-end p-2" style="min-width:170px;">
                  ${config.columns.map((c) => `
                    <label class="dropdown-item d-flex align-items-center gap-2 mb-0" style="cursor:pointer;">
                      <input type="checkbox" class="form-check-input m-0" data-tbl-col="${c.key}" ${state.hiddenCols.has(c.key) ? '' : 'checked'}>
                      <span>${c.label}</span>
                    </label>`).join('')}
                </div>
              </div>
              <button type="button" class="btn-sl btn-sl-outline btn-sl-sm btn-sl-sm-compact" data-tbl-export title="Export CSV">
                <i class="bi bi-download"></i> CSV
              </button>
            </div>
          </div>

          <div class="sl-bulk-bar ${state.selected.size ? 'is-visible' : ''}">
            <span><strong>${state.selected.size}</strong> selected</span>
            <div class="d-flex align-items-center gap-2">
              ${(config.bulkActions || []).map((a) => `<button type="button" class="btn-sl btn-sl-outline btn-sl-sm btn-sl-sm-compact" data-tbl-bulk="${a.id}">${a.label}</button>`).join('')}
              <button type="button" class="btn-sl btn-sl-ghost btn-sl-sm btn-sl-sm-compact" data-tbl-clear>Clear</button>
            </div>
          </div>

          ${!total ? `
            <div class="p-4">
              <div class="sl-state-box">
                <i class="bi bi-inbox"></i>
                <h3 class="h6 fw-semibold mb-1">No matching records</h3>
                <p class="small text-muted-custom mb-3">Try clearing your search or choosing another status filter.</p>
                <button type="button" class="btn-sl btn-sl-outline btn-sl-sm" data-tbl-reset>Reset filters</button>
              </div>
            </div>
          ` : `
            <div class="sl-table-wrap">
              <table class="sl-table">
                <thead>
                  <tr>
                    <th style="width:36px;"><input type="checkbox" class="form-check-input m-0" data-tbl-check-all ${allPageSelected ? 'checked' : ''} aria-label="Select all rows on page"></th>
                    ${visCols.map((c) => {
                      const active = state.sortKey === c.key;
                      const caret = active ? (state.sortDir === 'asc' ? 'bi-caret-up-fill' : 'bi-caret-down-fill') : 'bi-arrow-down-up';
                      return `<th class="${c.numeric ? 'num' : ''} ${c.sortable ? 'is-sortable' : ''}" ${c.sortable ? `data-tbl-sort="${c.key}"` : ''}>
                        ${c.label}${c.sortable ? ` <i class="bi ${caret} ms-1 opacity-50"></i>` : ''}
                      </th>`;
                    }).join('')}
                    ${config.renderActions ? '<th class="num">Actions</th>' : ''}
                  </tr>
                </thead>
                <tbody>
                  ${pageRows.map((row) => `
                    <tr class="${state.selected.has(row.id) ? 'is-selected' : ''}">
                      <td><input type="checkbox" class="form-check-input m-0" data-tbl-check="${row.id}" ${state.selected.has(row.id) ? 'checked' : ''} aria-label="Select ${row.id}"></td>
                      ${visCols.map((c) => `<td class="${c.numeric ? 'num' : ''}">${c.render ? c.render(row) : SkillLoopApp.escapeHtml(row[c.key])}</td>`).join('')}
                      ${config.renderActions ? `<td class="num text-nowrap">${config.renderActions(row)}</td>` : ''}
                    </tr>`).join('')}
                </tbody>
              </table>
            </div>

            <div class="sl-mobile-cards">
              ${pageRows.map((row) => `<div class="sl-mobile-row-card">${config.renderMobileCard ? config.renderMobileCard(row) : `<div class="fw-semibold">${SkillLoopApp.escapeHtml(row.id)}</div>`}</div>`).join('')}
            </div>

            <div class="sl-table-footer">
              <span class="tabular-nums">Showing <strong>${start + 1}–${Math.min(start + state.pageSize, total)}</strong> of <strong>${total}</strong></span>
              <div class="d-flex align-items-center gap-2">
                <label class="d-inline-flex align-items-center gap-1 mb-0">
                  <span>Rows</span>
                  <select class="sl-select" style="width:auto;min-height:28px;padding:1px 24px 1px 8px;font-size:12px;" data-tbl-pagesize>
                    ${[5, 6, 10, 20].map((n) => `<option value="${n}" ${state.pageSize === n ? 'selected' : ''}>${n}</option>`).join('')}
                  </select>
                </label>
                <div class="d-flex align-items-center gap-1">
                  <button type="button" class="btn-sl btn-sl-outline btn-sl-sm btn-sl-sm-compact" data-tbl-prev ${state.page <= 1 ? 'disabled' : ''} aria-label="Previous page"><i class="bi bi-chevron-left"></i></button>
                  <span class="px-2 tabular-nums">${state.page} / ${totalPages}</span>
                  <button type="button" class="btn-sl btn-sl-outline btn-sl-sm btn-sl-sm-compact" data-tbl-next ${state.page >= totalPages ? 'disabled' : ''} aria-label="Next page"><i class="bi bi-chevron-right"></i></button>
                </div>
              </div>
            </div>
          `}
        </div>
      `;

      // Bind toolbar & table events
      root.querySelectorAll('[data-tbl-filter]').forEach((b) => b.addEventListener('click', () => {
        state.filter = b.dataset.tblFilter;
        state.page = 1;
        render();
      }));

      const searchInp = root.querySelector('[data-tbl-search]');
      if (searchInp) {
        searchInp.addEventListener('input', () => {
          const pos = searchInp.selectionStart;
          state.search = searchInp.value;
          state.page = 1;
          render();
          const refocused = root.querySelector('[data-tbl-search]');
          if (refocused) { refocused.focus(); refocused.setSelectionRange(pos, pos); }
        });
      }

      root.querySelectorAll('[data-tbl-sort]').forEach((th) => th.addEventListener('click', () => {
        const k = th.dataset.tblSort;
        if (state.sortKey === k) state.sortDir = state.sortDir === 'asc' ? 'desc' : 'asc';
        else { state.sortKey = k; state.sortDir = 'asc'; }
        render();
      }));

      root.querySelectorAll('[data-tbl-col]').forEach((cb) => cb.addEventListener('change', () => {
        const k = cb.dataset.tblCol;
        if (cb.checked) state.hiddenCols.delete(k);
        else if (visCols.length > 1) state.hiddenCols.add(k);
        render();
      }));

      const checkAll = root.querySelector('[data-tbl-check-all]');
      if (checkAll) {
        checkAll.addEventListener('change', () => {
          pageRows.forEach((r) => checkAll.checked ? state.selected.add(r.id) : state.selected.delete(r.id));
          render();
        });
      }

      root.querySelectorAll('[data-tbl-check]').forEach((cb) => cb.addEventListener('change', () => {
        const id = cb.dataset.tblCheck;
        if (cb.checked) state.selected.add(id); else state.selected.delete(id);
        render();
      }));

      const clearBtn = root.querySelector('[data-tbl-clear]');
      if (clearBtn) clearBtn.addEventListener('click', () => { state.selected.clear(); render(); });

      const resetBtn = root.querySelector('[data-tbl-reset]');
      if (resetBtn) resetBtn.addEventListener('click', () => { state.search = ''; state.filter = 'all'; state.page = 1; render(); });

      root.querySelectorAll('[data-tbl-bulk]').forEach((b) => b.addEventListener('click', () => {
        const action = config.bulkActions.find((a) => a.id === b.dataset.tblBulk);
        if (action && typeof action.handler === 'function') {
          action.handler(Array.from(state.selected), state.data, () => { state.selected.clear(); render(); });
        }
      }));

      const prevBtn = root.querySelector('[data-tbl-prev]');
      if (prevBtn) prevBtn.addEventListener('click', () => { if (state.page > 1) { state.page--; render(); } });
      const nextBtn = root.querySelector('[data-tbl-next]');
      if (nextBtn) nextBtn.addEventListener('click', () => { if (state.page < totalPages) { state.page++; render(); } });

      const psSel = root.querySelector('[data-tbl-pagesize]');
      if (psSel) psSel.addEventListener('change', () => { state.pageSize = Number(psSel.value); state.page = 1; render(); });

      const exportBtn = root.querySelector('[data-tbl-export]');
      if (exportBtn) {
        exportBtn.addEventListener('click', () => {
          const cols = visCols;
          SkillLoopApp.exportCsv(
            config.csvName || 'skillloop-export.csv',
            cols.map((c) => c.label),
            filtered.map((r) => cols.map((c) => (c.exportValue ? c.exportValue(r) : r[c.key])))
          );
        });
      }

      if (typeof config.onRendered === 'function') config.onRendered(root, state.data);
    };

    render();
    return {
      refresh: render,
      setRows(rows) { state.data = [...rows]; state.selected.clear(); state.page = 1; render(); },
      getRows: () => state.data,
      setFilter(f) { state.filter = f; state.page = 1; render(); }
    };
  }
};
