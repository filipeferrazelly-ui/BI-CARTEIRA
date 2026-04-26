(function () {
  'use strict';

  const STORAGE_KEY = 'bi-carteira-separado-v1';
  const WIDTH_KEY = 'bi-carteira-colwidths-v1';
  const grid = document.getElementById('biGrid');
  const tableViewport = document.getElementById('tableViewport');
  const floatingMenu = document.getElementById('floatingMenu');
  const toast = document.getElementById('toast');
  const iconTooltip = document.getElementById('iconTooltip');
  let tooltipTarget = null;
  const statusMessage = document.getElementById('statusMessage');
  const rowCount = document.getElementById('rowCount');
  const moduleDrawer = document.getElementById('moduleDrawer');

  const sortIcon = `<svg viewBox="0 0 28 28" fill="none" aria-hidden="true"><path d="M4.5 12.5 8 3.8 11.5 12.5M5.7 9.2h4.6" stroke="#F3F5F7" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><path d="M4.5 16.5h7L4.5 24h7" stroke="#F3F5F7" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><path d="M18.2 4.2v18.2" stroke="#E5393F" stroke-width="2.3" stroke-linecap="round"/><path d="m14.8 19.8 3.4 3.8 3.5-3.8" stroke="#E5393F" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const filterIcon = `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 5.5h16l-6.3 7.2v5.1l-3.4 1.8v-6.9L4 5.5Z" stroke="#F3F5F7" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><path d="M12.9 16.7h3.9" stroke="#E5393F" stroke-width="2.3" stroke-linecap="round"/></svg>`;
  const calendarIcon = `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="4.5" y="6" width="15" height="13.5" rx="2" stroke="#4A5562" stroke-width="1.9"/><path d="M8 4.6v3.1M16 4.6v3.1" stroke="#D81922" stroke-width="2.1" stroke-linecap="round"/><path d="M4.8 9.2h14.4" stroke="#4A5562" stroke-width="1.9" stroke-linecap="round"/><path d="M9.4 10.8v7.1M13.0 10.8v7.1M16.6 10.8v7.1M6.4 13.2h11.2M6.4 16.0h11.2" stroke="#D81922" stroke-width="1.65" stroke-linecap="round"/></svg>`;
  const calcIcon = `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12.8 3.2 7.9 11h3.6l-1.1 9.8 5.5-8.7h-3.7l.6-8.9Z" fill="#D81922" stroke="#FF4C56" stroke-width="0.9" stroke-linejoin="round"/></svg>`;
  const insertAboveIcon = `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4.6 15.7V6.2" stroke="#D81922" stroke-width="2.2" stroke-linecap="round"/><path d="m2.3 8.6 2.3-2.4 2.3 2.4" stroke="#D81922" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><rect x="8.1" y="3.8" width="10.2" height="6.1" rx="1.7" stroke="#4A5562" stroke-width="1.9"/><path d="M10.4 6.7h5.7" stroke="#4A5562" stroke-width="1.9" stroke-linecap="round"/><rect x="8.1" y="13.2" width="10.2" height="6.1" rx="1.7" stroke="#4A5562" stroke-width="1.9"/></svg>`;
  const insertBelowIcon = `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4.6 8.3v9.5" stroke="#D81922" stroke-width="2.2" stroke-linecap="round"/><path d="m2.3 15.4 2.3 2.4 2.3-2.4" stroke="#D81922" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><rect x="8.1" y="3.8" width="10.2" height="6.1" rx="1.7" stroke="#4A5562" stroke-width="1.9"/><path d="M10.4 6.7h5.7" stroke="#4A5562" stroke-width="1.9" stroke-linecap="round"/><rect x="8.1" y="13.2" width="10.2" height="6.1" rx="1.7" stroke="#4A5562" stroke-width="1.9"/></svg>`;
  const deleteIcon = `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8.7 5.8h6.6" stroke="#4A5562" stroke-width="1.9" stroke-linecap="round"/><path d="M9.9 4.2h4.2" stroke="#4A5562" stroke-width="1.9" stroke-linecap="round"/><path d="M7.8 7.3h8.4l-.7 10.1a1.7 1.7 0 0 1-1.7 1.6h-3.6a1.7 1.7 0 0 1-1.7-1.6L7.8 7.3Z" stroke="#4A5562" stroke-width="1.9" stroke-linejoin="round"/><path d="M10.3 10.1v5.8M13.7 10.1v5.8" stroke="#D81922" stroke-width="2.1" stroke-linecap="round"/></svg>`;

  const columns = [
    { key: 'acao', label: 'Ação', width: 96, group: '' },
    { key: 'pedido', label: 'Pedido', width: 118, group: '' },
    { key: 'cliente', label: 'Cliente', width: 150, group: '' },
    { key: 'data', label: 'Data', width: 116, group: 'PLANEJAMENTO' },
    { key: 'entrega', label: 'Entrega', width: 122, group: 'PLANEJAMENTO' },
    { key: 'pzo', label: 'Pzo', width: 92, group: 'PLANEJAMENTO', calculated: true },
    { key: 'diasEntrega', label: 'Dias p/ Ent.', width: 126, group: 'PLANEJAMENTO', calculated: true },
    { key: 'entregaProd', label: 'Entrega Prod.', width: 150, group: 'PRODUÇÃO' },
    { key: 'pzoProd', label: 'Pzo Prod.', width: 132, group: 'PRODUÇÃO', calculated: true },
    { key: 'statusEnt', label: 'Status Ent', width: 142, group: 'PRODUÇÃO', calculated: true },
    { key: 'observacoes', label: 'Observações', width: 146, group: 'PRODUÇÃO' },
    { key: 'codProd', label: 'Cód Prod', width: 126, group: 'PRODUÇÃO' },
    { key: 'descricao', label: 'Descrição', width: 146, group: 'PRODUÇÃO' },
    { key: 'qtd', label: 'Qtd', width: 116, group: 'PRODUÇÃO' },
    { key: 'semFat', label: 'Sem. Fat.', width: 126, group: 'PRODUÇÃO' },
    { key: 'mpStatus', label: 'Status Prod.', width: 142, group: 'PRODUÇÃO' }
  ];

  let state = {
    rows: [emptyRow()],
    sort: null,
    filter: null,
    dirty: false
  };
  let widths = loadWidths();
  let menuTimer = null;
  let focused = null;
  let actionColumnExpanded = false;
  let actionCollapseTimer = null;

  const ACTION_COLUMN_EXPANDED_WIDTH = 96;
  const ACTION_COLUMN_COLLAPSED_WIDTH = 0;
  const ACTION_COLUMN_TRIGGER_WIDTH = 14;
  const ACTION_COLUMN_KEEP_WIDTH = 120;

  function emptyRow() {
    return {
      id: cryptoId(),
      pedido: '', cliente: '', data: '', entrega: '', pzo: '', diasEntrega: '',
      entregaProd: '', pzoProd: '', statusEnt: '', observacoes: '', codProd: '',
      descricao: '', qtd: '', semFat: '', mpStatus: ''
    };
  }

  function cryptoId() {
    if (window.crypto && window.crypto.randomUUID) return window.crypto.randomUUID();
    return 'row-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.rows)) {
        state = { ...state, ...parsed, rows: parsed.rows.length ? parsed.rows : [emptyRow()] };
      }
    } catch (_) {}
  }

  function loadWidths() {
    try {
      const raw = localStorage.getItem(WIDTH_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (_) {
      return {};
    }
  }

  function saveState() {
    recalculateAllRows();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    localStorage.setItem(WIDTH_KEY, JSON.stringify(widths));
    state.dirty = false;
    setStatus('Visual e dados salvos');
    showToast('BI salvo no navegador');
  }

  function autosave() {
    state.dirty = true;
    recalculateAllRows();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    localStorage.setItem(WIDTH_KEY, JSON.stringify(widths));
    updateCounter();
  }

  function setStatus(text) {
    statusMessage.textContent = text;
  }

  function showToast(text) {
    toast.textContent = text;
    toast.classList.add('show');
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => toast.classList.remove('show'), 1800);
  }

  function render() {
    recalculateAllRows();
    const visibleRows = getVisibleRows();
    grid.innerHTML = '';
    const colgroup = document.createElement('colgroup');
    columns.forEach((column) => {
      const col = document.createElement('col');
      const width = getColumnRenderWidth(column);
      col.style.setProperty('--col-w', `${width}px`);
      colgroup.appendChild(col);
    });
    grid.appendChild(colgroup);

    const thead = document.createElement('thead');
    thead.appendChild(renderGroupRow());
    thead.appendChild(renderTitleRow());
    grid.appendChild(thead);

    const tbody = document.createElement('tbody');
    visibleRows.forEach((row, index) => tbody.appendChild(renderBodyRow(row, index)));
    tbody.appendChild(renderTotalsRow(visibleRows));
    grid.appendChild(tbody);

    updateCounter();
  }

  function getColumnRenderWidth(column) {
    if (column.key === 'acao') {
      return actionColumnExpanded ? ACTION_COLUMN_EXPANDED_WIDTH : ACTION_COLUMN_COLLAPSED_WIDTH;
    }
    return Number(widths[column.key] || column.width);
  }

  function updateActionColumnWidth() {
    const col = grid.querySelector('col:first-child');
    if (col) {
      col.style.setProperty('--col-w', `${getColumnRenderWidth(columns[0])}px`);
    }
  }

  function setActionColumnExpanded(expanded) {
    const next = Boolean(expanded);
    if (actionColumnExpanded === next) return;
    actionColumnExpanded = next;
    document.body.classList.toggle('action-column-expanded', actionColumnExpanded);
    document.body.classList.toggle('action-column-collapsed', !actionColumnExpanded);
    window.clearTimeout(actionCollapseTimer);
    updateActionColumnWidth();
  }

  function scheduleActionColumnCollapse(delay = 360) {
    window.clearTimeout(actionCollapseTimer);
    actionCollapseTimer = window.setTimeout(() => setActionColumnExpanded(false), delay);
  }

  function handleActionColumnAutoExpand(event) {
    if (!tableViewport) return;
    const rect = tableViewport.getBoundingClientRect();
    const insideVerticalArea = event.clientY >= rect.top && event.clientY <= rect.bottom;
    if (!insideVerticalArea) return;

    const distanceFromLeft = event.clientX - rect.left;
    if (distanceFromLeft <= ACTION_COLUMN_TRIGGER_WIDTH) {
      setActionColumnExpanded(true);
      return;
    }

    if (actionColumnExpanded && distanceFromLeft > ACTION_COLUMN_KEEP_WIDTH) {
      scheduleActionColumnCollapse(420);
    }
  }

  function renderGroupRow() {
    const tr = document.createElement('tr');
    tr.className = 'group-row';
    let i = 0;
    while (i < columns.length) {
      const group = columns[i].group || '';
      let span = 1;
      while (i + span < columns.length && (columns[i + span].group || '') === group) span += 1;
      const th = document.createElement('th');
      th.colSpan = span;
      th.textContent = group || '';
      if (!group) th.className = 'empty-group';
      tr.appendChild(th);
      i += span;
    }
    return tr;
  }

  function renderTitleRow() {
    const tr = document.createElement('tr');
    tr.className = 'title-row';
    columns.forEach((column) => {
      const th = document.createElement('th');
      th.dataset.key = column.key;
      if (column.key === 'acao') {
        th.innerHTML = `
          <div class="header-cell action-header-cell action-header-only-label">
            <span class="header-label" title="${escapeAttr(column.label)}">${escapeHtml(column.label)}</span>
          </div>`;
      } else {
        th.innerHTML = `
          <div class="header-cell">
            <span class="sort-stack" aria-hidden="true">${sortIcon}</span>
            <span class="header-label-wrap">
              <span class="header-label" title="${escapeAttr(column.label)}">${escapeHtml(column.label)}</span>
              ${column.calculated ? `<span class="calc-badge" data-tooltip="Coluna calculada" aria-hidden="true">${calcIcon}</span>` : ''}
            </span>
            <button class="filter-btn" data-filter="${column.key}" data-tooltip="Ordenar e filtrar" aria-label="Ordenar e filtrar">${filterIcon}</button>
          </div>`;
      }
      tr.appendChild(th);
    });
    return tr;
  }

  function renderBodyRow(row, index) {
    const tr = document.createElement('tr');
    tr.className = 'body-row';
    tr.dataset.id = row.id;

    columns.forEach((column) => {
      const td = document.createElement('td');
      td.dataset.key = column.key;
      td.dataset.id = row.id;
      if (column.key === 'acao') {
        td.className = 'action-cell';
        td.innerHTML = `
          <button class="action-btn insert-above-row" data-row-action="insert-before" data-tooltip="Inserir linha acima" aria-label="Inserir linha acima">${insertAboveIcon}</button>
          <button class="action-btn insert-below-row" data-row-action="insert-after" data-tooltip="Inserir linha abaixo" aria-label="Inserir linha abaixo">${insertBelowIcon}</button>
          <button class="action-btn delete-row" data-row-action="delete" data-tooltip="Excluir linha" aria-label="Excluir linha">${deleteIcon}</button>`;
      } else if (column.key === 'data' || column.key === 'entrega' || column.key === 'entregaProd') {
        const entregaProdDisabled = column.key === 'entregaProd' && !isEntregaProdStatusAllowed(row);
        td.className = `date-cell${entregaProdDisabled ? ' date-cell-disabled' : ''}`;
        td.tabIndex = entregaProdDisabled ? -1 : 0;
        td.innerHTML = `
          <div class="date-cell-inner">
            <span class="date-value">${escapeHtml(formatDisplayValue(column.key, row[column.key] || ''))}</span>
            <button class="date-trigger${entregaProdDisabled ? ' is-disabled' : ''}" data-row-date-trigger="${row.id}" data-tooltip="${entregaProdDisabled ? 'Disponível somente para ENTREGUE ou ENT. PARCIAL' : 'Selecionar data'}" aria-label="Selecionar data" ${entregaProdDisabled ? 'disabled aria-disabled="true"' : ''}>${calendarIcon}</button>
            <input class="date-native-input" type="date" value="${escapeAttr(toDateInputValue(row[column.key] || ''))}" min="${escapeAttr(getDateInputMin(row, column.key))}" data-row-date-input="${row.id}" ${entregaProdDisabled ? 'disabled' : ''} />
          </div>`;
        if (focused && focused.id === row.id && focused.key === column.key) td.classList.add('focused');
      } else if (column.key === 'pzo' || column.key === 'diasEntrega' || column.key === 'pzoProd' || column.key === 'statusEnt') {
        td.className = 'readonly-cell';
        td.textContent = formatDisplayValue(column.key, row[column.key] || '');
        if (focused && focused.id === row.id && focused.key === column.key) td.classList.add('focused');
      } else {
        td.contentEditable = 'true';
        td.spellcheck = false;
        td.textContent = formatDisplayValue(column.key, row[column.key] || '');
        if (focused && focused.id === row.id && focused.key === column.key) td.classList.add('focused');
      }
      tr.appendChild(td);
    });
    return tr;
  }

  function formatDisplayValue(key, value) {
    const text = String(value || '');
    if (!text) return '';
    if (key === 'data' || key === 'entrega' || key === 'entregaProd') return formatDisplayDate(text);
    if (key === 'pedido') return text.replace(/\D+/g, '');
    if (key === 'cliente') return text
      .toUpperCase()
      .replace(/[^A-ZÀ-ÖØ-Þ\s]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    return text.toUpperCase();
  }

  function sanitizeCellValue(key, value) {
    const text = String(value || '').replace(/\n+/g, ' ').replace(/\s{2,}/g, ' ').trimStart();
    if (!text) return '';
    if (key === 'pedido') {
      return text.replace(/\D+/g, '');
    }
    if (key === 'cliente') {
      return text
        .toUpperCase()
        .replace(/[^A-ZÀ-ÖØ-Þ\s]/g, '')
        .replace(/\s+/g, ' ')
        .trim();
    }
    if (key === 'data' || key === 'entrega' || key === 'entregaProd') {
      return formatDisplayDate(text);
    }
    return text.toUpperCase();
  }

  function placeCaretAtEnd(element) {
    if (!element) return;
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(element);
    range.collapse(false);
    selection.removeAllRanges();
    selection.addRange(range);
  }

  function formatDisplayDate(value) {
    const text = String(value || '').trim();
    if (!text) return '';
    const isoMatch = text.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (isoMatch) return `${isoMatch[3]}/${isoMatch[2]}/${isoMatch[1]}`;
    const brMatch = text.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
    if (brMatch) return text;
    const date = new Date(text);
    if (!Number.isNaN(date.getTime())) {
      const day = String(date.getDate()).padStart(2, '0');
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const year = String(date.getFullYear());
      return `${day}/${month}/${year}`;
    }
    return text;
  }

  function toDateInputValue(value) {
    const text = String(value || '').trim();
    if (!text) return '';
    if (/^\d{4}-\d{2}-\d{2}$/.test(text)) return text;
    const brMatch = text.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
    if (brMatch) return `${brMatch[3]}-${brMatch[2]}-${brMatch[1]}`;
    const date = new Date(text);
    if (!Number.isNaN(date.getTime())) {
      const day = String(date.getDate()).padStart(2, '0');
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const year = String(date.getFullYear());
      return `${year}-${month}-${day}`;
    }
    return '';
  }

  function normalizeStatusValue(value) {
    return String(value || '')
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .toUpperCase()
      .replace(/\s+/g, ' ')
      .trim();
  }

  function isEntregaProdStatusAllowed(row) {
    const status = normalizeStatusValue(row?.mpStatus || row?.statusProd || '');
    return status === 'ENTREGUE' || status === 'ENT. PARCIAL' || status === 'ENT PARCIAL';
  }

  function getDateInputMin(row, key) {
    if (key !== 'entrega' && key !== 'entregaProd') return '';
    return toDateInputValue(row?.data || '');
  }

  function configureDateInput(dateInput, cell) {
    if (!dateInput || !cell) return;
    const row = state.rows.find((item) => item.id === cell.dataset.id);
    if (!row) return;
    const min = getDateInputMin(row, cell.dataset.key);
    if (min) dateInput.min = min;
    else dateInput.removeAttribute('min');
    if (cell.dataset.key === 'entregaProd') {
      const enabled = isEntregaProdStatusAllowed(row);
      dateInput.disabled = !enabled;
    } else {
      dateInput.disabled = false;
    }
  }

  function openDatePickerForCell(cell) {
    if (!cell) return;
    const dateInput = cell.querySelector('.date-native-input');
    if (!dateInput) return;
    configureDateInput(dateInput, cell);
    if (dateInput.disabled) {
      showToast('Entrega Prod. só habilita quando Status Prod. for ENTREGUE ou ENT. PARCIAL.');
      return;
    }
    if (dateInput.showPicker) dateInput.showPicker();
    else dateInput.click();
  }

  function isDateEarlier(first, second) {
    if (!first || !second) return false;
    return first < second;
  }

  function parseIsoDateOnly(isoValue) {
    if (!isoValue || !/^\d{4}-\d{2}-\d{2}$/.test(isoValue)) return null;
    const [year, month, day] = isoValue.split('-').map(Number);
    return new Date(year, month - 1, day);
  }

  function todayIso() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  function diffDaysFromIso(startIso, endIso) {
    const start = parseIsoDateOnly(startIso);
    const end = parseIsoDateOnly(endIso);
    if (!start || !end) return '';
    return String(Math.round((end - start) / 86400000));
  }

  function recalculateRow(row) {
    if (!row) return;
    const dataIso = toDateInputValue(row.data || '');
    let entregaIso = toDateInputValue(row.entrega || '');
    let entregaProdIso = toDateInputValue(row.entregaProd || '');

    if (dataIso && entregaIso && isDateEarlier(entregaIso, dataIso)) {
      entregaIso = dataIso;
      row.entrega = formatDisplayDate(dataIso);
    }
    if (dataIso && entregaProdIso && isDateEarlier(entregaProdIso, dataIso)) {
      entregaProdIso = dataIso;
      row.entregaProd = formatDisplayDate(dataIso);
    }

    row.pzo = (dataIso && entregaIso) ? diffDaysFromIso(dataIso, entregaIso) : '';
    row.diasEntrega = entregaIso ? diffDaysFromIso(todayIso(), entregaIso) : '';
    row.pzoProd = (dataIso && entregaProdIso) ? diffDaysFromIso(dataIso, entregaProdIso) : '';

    if (entregaIso && entregaProdIso) {
      row.statusEnt = entregaProdIso <= entregaIso ? 'EM DIA' : 'ATRASADO';
    } else {
      row.statusEnt = '';
    }
  }

  function recalculateAllRows() {
    state.rows.forEach((row) => recalculateRow(row));
  }

  function renderTotalsRow(rows) {
    const tr = document.createElement('tr');
    tr.className = 'total-row';
    const qtdTotal = rows.reduce((acc, row) => acc + (Number(String(row.qtd || '').replace(',', '.')) || 0), 0);
    columns.forEach((column, index) => {
      const td = document.createElement('td');
      if (index === 0) {
        td.className = 'total-label';
        td.textContent = 'TOTAIS';
      } else if (column.key === 'qtd') {
        td.className = 'total-green';
        td.textContent = formatNumber(qtdTotal);
      } else {
        td.textContent = '-';
      }
      tr.appendChild(td);
    });
    return tr;
  }

  function formatNumber(value) {
    return Number.isInteger(value) ? String(value) : value.toFixed(2).replace('.', ',');
  }

  function getVisibleRows() {
    let rows = state.rows.slice();
    if (state.filter && state.filter.key && state.filter.mode === 'blank') {
      rows = rows.filter((row) => !String(row[state.filter.key] || '').trim());
    }
    if (state.filter && state.filter.key && state.filter.mode === 'filled') {
      rows = rows.filter((row) => String(row[state.filter.key] || '').trim());
    }
    if (state.sort && state.sort.key) {
      const dir = state.sort.dir === 'desc' ? -1 : 1;
      rows.sort((a, b) => String(a[state.sort.key] || '').localeCompare(String(b[state.sort.key] || ''), 'pt-BR', { numeric: true }) * dir);
    }
    return rows;
  }

  function updateCounter() {
    const total = state.rows.length;
    rowCount.textContent = `${total} ${total === 1 ? 'linha' : 'linhas'}`;
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>'"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));
  }

  function escapeAttr(value) {
    return escapeHtml(value).replace(/`/g, '&#96;');
  }

  function openMenuAt(anchor, html, options = {}) {
    floatingMenu.innerHTML = html;
    floatingMenu.classList.add('open');
    floatingMenu.setAttribute('aria-hidden', 'false');
    const rect = anchor.getBoundingClientRect();
    const width = options.width || 244;
    floatingMenu.style.width = `${width}px`;
    const x = Math.min(rect.left, window.innerWidth - width - 10);
    const y = Math.min(rect.bottom + 7, window.innerHeight - floatingMenu.offsetHeight - 34);
    floatingMenu.style.left = `${Math.max(6, x)}px`;
    floatingMenu.style.top = `${Math.max(6, y)}px`;
    armMenuAutoClose();
  }

  function closeMenu() {
    floatingMenu.classList.remove('open');
    floatingMenu.setAttribute('aria-hidden', 'true');
    window.clearTimeout(menuTimer);
  }

  function armMenuAutoClose() {
    window.clearTimeout(menuTimer);
    menuTimer = window.setTimeout(() => {
      if (!floatingMenu.matches(':hover')) closeMenu();
    }, 3000);
  }

  function ribbonMenu(menu) {
    const packs = {
      home: ['Página Inicial', [['✓', 'Salvar', 'save'], ['⎌', 'Restaurar layout', 'reset-layout']]],
      insert: ['Inserir', [['▣', 'Duplicar linha selecionada', 'duplicate-row'], ['◫', 'Inserir observação', 'comment']]],
      layout: ['Layout da Página', [['↔', 'Ajustar colunas', 'fit-columns'], ['▤', 'Congelar cabeçalho', 'freeze'], ['⌁', 'Limpar filtros', 'clear-filter']]],
      data: ['Dados', [['A', 'Ordenar crescente', 'sort-asc'], ['Z', 'Ordenar decrescente', 'sort-desc'], ['⌕', 'Pesquisar', 'search'], ['⟲', 'Atualizar visão', 'refresh']]],
      review: ['Revisão', [['◌', 'Comentários', 'comment'], ['✓', 'Conferir pendências', 'validate'], ['!', 'Alertas de carteira', 'warnings']]],
      view: ['Exibir', [['◧', 'Tela cheia', 'fullscreen'], ['▦', 'Grade oficial', 'official-grid'], ['⌖', 'Fixar acesso rápido', 'pin']]],
      register: ['Cadastro', [['▣', 'Clientes', 'clients'], ['▧', 'Produtos', 'products'], ['◫', 'Vendedores', 'sellers']]],
      dashboard: ['Dashboard', [['▦', 'Resumo executivo', 'dashboard'], ['⇩', 'Exportar CSV', 'export'], ['⎙', 'Imprimir', 'print']]]
    };
    const [title, entries] = packs[menu] || packs.data;
    return `<div class="menu-title">${title}</div>${entries.map(([icon, label, action]) => `
      <button class="menu-item" data-action="${action}"><span class="menu-icon">${icon}</span><span class="menu-label">${label}</span><span class="menu-help">›</span></button>
    `).join('')}`;
  }

  function filterMenu(key) {
    const column = columns.find((item) => item.key === key);
    return `<div class="menu-title">${escapeHtml(column.label)}</div>
      <button class="menu-item" data-sort="asc" data-key="${key}"><span class="menu-icon">A</span><span class="menu-label">Ordenar crescente</span><span class="menu-help">A-Z</span></button>
      <button class="menu-item" data-sort="desc" data-key="${key}"><span class="menu-icon">Z</span><span class="menu-label">Ordenar decrescente</span><span class="menu-help">Z-A</span></button>
      <div class="menu-separator"></div>
      <button class="menu-item" data-filter-mode="filled" data-key="${key}"><span class="menu-icon">✓</span><span class="menu-label">Mostrar preenchidos</span><span class="menu-help"></span></button>
      <button class="menu-item" data-filter-mode="blank" data-key="${key}"><span class="menu-icon">□</span><span class="menu-label">Mostrar vazios</span><span class="menu-help"></span></button>
      <button class="menu-item" data-action="clear-filter"><span class="menu-icon">⌁</span><span class="menu-label">Limpar filtros</span><span class="menu-help"></span></button>`;
  }

  function runAction(action) {
    switch (action) {
      case 'add-row': {
        const targetId = focused?.id || state.rows[state.rows.length - 1]?.id;
        insertRowAfter(targetId);
        break;
      }
      case 'duplicate-row': {
        const base = focused ? state.rows.find((row) => row.id === focused.id) : state.rows[state.rows.length - 1];
        if (base) state.rows.push({ ...base, id: cryptoId() });
        autosave();
        render();
        showToast('Linha duplicada');
        break;
      }
      case 'save':
        saveState();
        break;
      case 'reset-layout':
        widths = {};
        localStorage.removeItem(WIDTH_KEY);
        render();
        showToast('Larguras restauradas');
        break;
      case 'fit-columns':
        columns.forEach((column) => widths[column.key] = Math.max(96, column.width));
        autosave();
        render();
        showToast('Colunas ajustadas');
        break;
      case 'clear-filter':
        state.filter = null;
        state.sort = null;
        autosave();
        render();
        showToast('Filtros removidos');
        break;
      case 'sort-asc':
        state.sort = { key: focused?.key || 'pedido', dir: 'asc' };
        render();
        break;
      case 'sort-desc':
        state.sort = { key: focused?.key || 'pedido', dir: 'desc' };
        render();
        break;
      case 'refresh':
        render();
        showToast('Visão atualizada');
        break;
      case 'export':
        exportCsv();
        break;
      case 'print':
        window.print();
        break;
      case 'fullscreen':
        if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
        else document.exitFullscreen?.();
        break;
      case 'validate':
        validateRows();
        break;
      case 'warnings':
        showToast('Alertas: campos críticos vazios na carteira');
        break;
      case 'comment':
        showToast('Comentários preparados para o bloco BI separado');
        break;
      default:
        showToast('Função preparada no BI separado');
    }
  }



  function insertRowBefore(rowId) {
    const index = state.rows.findIndex((row) => row.id === rowId);
    const nextRow = emptyRow();
    if (index <= 0) state.rows.unshift(nextRow);
    else state.rows.splice(index, 0, nextRow);
    focused = { id: nextRow.id, key: 'pedido' };
    autosave();
    render();
    showToast('Linha inserida acima pela coluna Ação');
    window.requestAnimationFrame(() => {
      const cell = grid.querySelector(`td[data-id="${nextRow.id}"][data-key="pedido"]`);
      if (cell) cell.focus();
    });
  }

  function insertRowAfter(rowId) {
    const index = state.rows.findIndex((row) => row.id === rowId);
    const nextRow = emptyRow();
    if (index === -1) state.rows.push(nextRow);
    else state.rows.splice(index + 1, 0, nextRow);
    focused = { id: nextRow.id, key: 'pedido' };
    autosave();
    render();
    showToast('Linha inserida abaixo pela coluna Ação');
    window.requestAnimationFrame(() => {
      const cell = grid.querySelector(`td[data-id="${nextRow.id}"][data-key="pedido"]`);
      if (cell) cell.focus();
    });
  }

  function removeRow(rowId) {
    if (state.rows.length === 1) {
      state.rows = [emptyRow()];
    } else {
      state.rows = state.rows.filter((row) => row.id !== rowId);
    }
    if (focused?.id === rowId) focused = null;
    autosave();
    render();
    showToast('Linha removida');
  }

  function validateRows() {
    const pending = state.rows.filter((row) => !row.pedido || !row.cliente || !row.qtd).length;
    showToast(pending ? `${pending} linha(s) com campos essenciais vazios` : 'Carteira sem pendência essencial');
  }

  function exportCsv() {
    const header = columns.filter((c) => c.key !== 'acao').map((c) => c.label);
    const lines = [header.join(';')];
    state.rows.forEach((row) => {
      lines.push(columns.filter((c) => c.key !== 'acao').map((c) => csvCell(row[c.key] || '')).join(';'));
    });
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'bi-carteira.csv';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('CSV exportado');
  }

  function csvCell(value) {
    return `"${String(value).replace(/"/g, '""')}"`;
  }

  function showIconTooltip(target) {
    if (!iconTooltip || !target?.dataset?.tooltip) return;
    tooltipTarget = target;
    iconTooltip.textContent = target.dataset.tooltip;
    iconTooltip.hidden = false;
    iconTooltip.classList.add('show');
    positionIconTooltip(target);
  }

  function hideIconTooltip() {
    if (!iconTooltip) return;
    iconTooltip.classList.remove('show');
    iconTooltip.hidden = true;
    tooltipTarget = null;
  }

  function positionIconTooltip(target) {
    if (!iconTooltip || !target || !target.isConnected) return;
    const rect = target.getBoundingClientRect();
    const tipRect = iconTooltip.getBoundingClientRect();
    let left;
    let top;
    if (rect.left < 84) {
      left = rect.right + 10;
      top = rect.top + ((rect.height - tipRect.height) / 2);
    } else {
      left = rect.left + ((rect.width - tipRect.width) / 2);
      top = rect.top - tipRect.height - 8;
      if (top < 8) top = rect.bottom + 8;
    }
    left = Math.max(8, Math.min(left, window.innerWidth - tipRect.width - 8));
    top = Math.max(8, Math.min(top, window.innerHeight - tipRect.height - 8));
    iconTooltip.style.left = `${Math.round(left)}px`;
    iconTooltip.style.top = `${Math.round(top)}px`;
  }

  function bindEvents() {
    document.getElementById('shellToggle').addEventListener('click', () => {
      moduleDrawer.classList.add('open');
      moduleDrawer.setAttribute('aria-hidden', 'false');
    });
    document.getElementById('closeDrawer').addEventListener('click', () => {
      moduleDrawer.classList.remove('open');
      moduleDrawer.setAttribute('aria-hidden', 'true');
    });

    document.querySelectorAll('.ribbon-tab').forEach((tab) => {
      tab.addEventListener('click', (event) => {
        document.querySelectorAll('.ribbon-tab').forEach((item) => item.classList.remove('active'));
        tab.classList.add('active');
        openMenuAt(event.currentTarget, ribbonMenu(tab.dataset.menu), { width: 258 });
      });
    });

    document.getElementById('quickActions').addEventListener('click', (event) => {
      const btn = event.target.closest('[data-action]');
      if (!btn || btn.disabled) return;
      if (btn.dataset.action === 'save') {
        openMenuAt(btn, `<div class="menu-title">Acesso rápido</div>
          <button class="menu-item" data-action="save"><span class="menu-icon">✓</span><span class="menu-label">Salvar visual</span><span class="menu-help"></span></button>
          <button class="menu-item" data-action="reset-layout"><span class="menu-icon">↔</span><span class="menu-label">Restaurar larguras</span><span class="menu-help"></span></button>
          <button class="menu-item" data-action="export"><span class="menu-icon">⇩</span><span class="menu-label">Exportar CSV</span><span class="menu-help"></span></button>`, { width: 248 });
      } else {
        runAction(btn.dataset.action);
      }
    });

    document.addEventListener('mouseover', (event) => {
      const target = event.target.closest('[data-tooltip]');
      if (target) {
        showIconTooltip(target);
        return;
      }
      if (tooltipTarget) hideIconTooltip();
    });

    document.addEventListener('mouseout', (event) => {
      if (!tooltipTarget) return;
      const next = event.relatedTarget;
      if (!next || (!tooltipTarget.contains(next) && !next.closest?.('[data-tooltip]'))) {
        hideIconTooltip();
      }
    });

    document.addEventListener('mousemove', () => {
      if (tooltipTarget) positionIconTooltip(tooltipTarget);
    });

    window.addEventListener('scroll', () => {
      if (tooltipTarget) positionIconTooltip(tooltipTarget);
    }, true);

    window.addEventListener('resize', () => {
      if (tooltipTarget) positionIconTooltip(tooltipTarget);
    });

    grid.addEventListener('click', (event) => {
      const filter = event.target.closest('[data-filter]');
      if (filter) {
        event.stopPropagation();
        openMenuAt(filter, filterMenu(filter.dataset.filter), { width: 260 });
        return;
      }
      const dateTrigger = event.target.closest('[data-row-date-trigger]');
      if (dateTrigger) {
        const cell = dateTrigger.closest('td.date-cell');
        if (cell) {
          focused = { id: cell.dataset.id, key: cell.dataset.key };
          grid.querySelectorAll('td.focused').forEach((td) => td.classList.remove('focused'));
          cell.classList.add('focused');
        }
        openDatePickerForCell(cell);
        return;
      }
      const dateCell = event.target.closest('td.date-cell');
      if (dateCell && !event.target.closest('.date-native-input')) {
        openDatePickerForCell(dateCell);
        return;
      }
      const actionButton = event.target.closest('[data-row-action]');
      if (actionButton) {
        const tr = actionButton.closest('tr');
        const rowId = tr?.dataset.id;
        if (!rowId) return;
        if (actionButton.dataset.rowAction === 'insert-before') {
          insertRowBefore(rowId);
          return;
        }
        if (actionButton.dataset.rowAction === 'insert-after') {
          insertRowAfter(rowId);
          return;
        }
        if (actionButton.dataset.rowAction === 'delete') {
          removeRow(rowId);
        }
      }
    });

    grid.addEventListener('focusin', (event) => {
      const cell = event.target.closest('td[contenteditable="true"], td.date-cell');
      if (!cell) return;
      focused = { id: cell.dataset.id, key: cell.dataset.key };
      setStatus(cell.classList.contains('date-cell') ? 'Selecionando data' : `Editando ${cell.dataset.key}`);
      grid.querySelectorAll('td.focused').forEach((td) => td.classList.remove('focused'));
      cell.classList.add('focused');
    });

    grid.addEventListener('input', (event) => {
      const cell = event.target.closest('td[contenteditable="true"]');
      if (!cell) return;
      const row = state.rows.find((item) => item.id === cell.dataset.id);
      if (!row) return;
      const sanitized = sanitizeCellValue(cell.dataset.key, cell.textContent);
      if (cell.textContent !== sanitized) {
        cell.textContent = sanitized;
        placeCaretAtEnd(cell);
      }
      row[cell.dataset.key] = sanitized;
      applyBusinessRules(row, cell.dataset.key);
      autosave();
      if (cell.dataset.key === 'qtd') renderDebounced();
    });

    grid.addEventListener('change', (event) => {
      const dateInput = event.target.closest('.date-native-input');
      if (!dateInput) return;
      const cell = dateInput.closest('td.date-cell');
      const row = state.rows.find((item) => item.id === cell?.dataset.id);
      if (!row || !cell) return;
      const key = cell.dataset.key;
      const min = getDateInputMin(row, key);
      if ((key === 'entrega' || key === 'entregaProd') && dateInput.value && min && isDateEarlier(dateInput.value, min)) {
        showToast(`${key === 'entregaProd' ? 'Entrega Prod.' : 'Entrega'} deve ser igual ou posterior à Data.`);
        dateInput.value = min;
      }
      row[key] = formatDisplayDate(dateInput.value);
      applyBusinessRules(row, key);
      autosave();
      render();
      requestAnimationFrame(() => {
        const nextCell = grid.querySelector(`td[data-id="${row.id}"][data-key="${key}"]`);
        if (nextCell) nextCell.classList.add('focused');
      });
    });

    grid.addEventListener('keydown', (event) => {
      const editableCell = event.target.closest('td[contenteditable="true"]');
      if (editableCell) {
        if (event.key === 'Enter') {
          event.preventDefault();
          moveFocus(editableCell, 1, 0);
        }
        if (event.key === 'Tab') {
          event.preventDefault();
          moveFocus(editableCell, 0, event.shiftKey ? -1 : 1);
        }
        return;
      }
      const dateCell = event.target.closest('td.date-cell');
      if (dateCell && (event.key === 'Enter' || event.key === ' ')) {
        event.preventDefault();
        openDatePickerForCell(dateCell);
      }
    });

    grid.addEventListener('dblclick', autoFitColumnFromResizeBorder);
    grid.addEventListener('mousedown', startResize);
    grid.addEventListener('mousemove', updateResizeCursor);
    grid.addEventListener('mouseleave', clearResizeCursor);

    document.addEventListener('mousemove', handleActionColumnAutoExpand);
    tableViewport.addEventListener('mouseleave', () => scheduleActionColumnCollapse(180));

    floatingMenu.addEventListener('mouseenter', () => window.clearTimeout(menuTimer));
    floatingMenu.addEventListener('mouseleave', armMenuAutoClose);
    floatingMenu.addEventListener('click', (event) => {
      const item = event.target.closest('button');
      if (!item) return;
      if (item.dataset.sort) {
        state.sort = { key: item.dataset.key, dir: item.dataset.sort };
        autosave();
        render();
        closeMenu();
        return;
      }
      if (item.dataset.filterMode) {
        state.filter = { key: item.dataset.key, mode: item.dataset.filterMode };
        autosave();
        render();
        closeMenu();
        return;
      }
      if (item.dataset.action) {
        runAction(item.dataset.action);
        closeMenu();
      }
    });

    document.addEventListener('click', (event) => {
      if (!floatingMenu.contains(event.target) && !event.target.closest('[data-filter]') && !event.target.closest('.ribbon-tab') && !event.target.closest('[data-action]')) {
        closeMenu();
      }
    });

    window.addEventListener('resize', () => closeMenu());
  }

  let renderDebouncedTimer = null;
  function renderDebounced() {
    window.clearTimeout(renderDebouncedTimer);
    renderDebouncedTimer = window.setTimeout(render, 250);
  }

  function applyBusinessRules(row, key) {
    recalculateRow(row);
  }

  function moveFocus(cell, rowDelta, colDelta) {
    const tr = cell.parentElement;
    const rows = Array.from(grid.querySelectorAll('.body-row'));
    const currentRow = rows.indexOf(tr);
    const cells = Array.from(tr.querySelectorAll('td'));
    const currentCol = cells.indexOf(cell);
    const rowDirection = rowDelta === 0 ? 0 : (rowDelta > 0 ? 1 : -1);
    const colDirection = colDelta === 0 ? 0 : (colDelta > 0 ? 1 : -1);

    let nextRow = currentRow;
    let nextCol = currentCol;

    for (let i = 0; i < 200; i += 1) {
      nextRow = Math.max(0, Math.min(rows.length - 1, nextRow + rowDirection));
      nextCol = Math.max(1, Math.min(cells.length - 1, nextCol + colDirection));
      const next = rows[nextRow]?.children[nextCol];
      if (!next) return;
      if (next.contentEditable === 'true' || next.classList.contains('date-cell')) {
        next.focus();
        return;
      }
      if (rowDirection === 0 && colDirection === 0) return;
      if (nextRow === 0 && nextCol === 1 && rowDirection < 0) return;
      if (nextRow === rows.length - 1 && nextCol === cells.length - 1 && (rowDirection > 0 || colDirection > 0)) return;
    }
  }

  function measureTextWidth(text, font) {
    const value = String(text || '');
    if (!measureTextWidth.canvas) measureTextWidth.canvas = document.createElement('canvas');
    const context = measureTextWidth.canvas.getContext('2d');
    context.font = font || '12px Segoe UI';
    return Math.ceil(context.measureText(value).width);
  }

  function getElementFont(selector, fallback) {
    const element = grid.querySelector(selector) || document.querySelector(selector);
    if (!element) return fallback;
    return window.getComputedStyle(element).font || fallback;
  }

  function getColumnDisplayValue(column, row) {
    const key = column.key;
    if (!row) return '';
    if (key === 'data' || key === 'entrega' || key === 'entregaProd') return formatDisplayDate(row[key] || '');
    return formatDisplayValue(key, row[key] || '');
  }

  function calculateAutoColumnWidth(key) {
    const column = columns.find((item) => item.key === key);
    if (!column || key === 'acao') return null;

    const titleFont = getElementFont('.title-row th', '700 12px Segoe UI');
    const bodyFont = getElementFont('.body-row td', '400 12px Segoe UI');
    const hasFilterAndSort = key !== 'acao';
    const isCalculated = Boolean(column.calculated);
    const isDate = key === 'data' || key === 'entrega' || key === 'entregaProd';

    let maxContent = measureTextWidth(column.label, titleFont);
    state.rows.forEach((row) => {
      const valueWidth = measureTextWidth(getColumnDisplayValue(column, row), bodyFont);
      if (valueWidth > maxContent) maxContent = valueWidth;
    });

    let chromeWidth = 18; // padding/borders
    if (hasFilterAndSort) chromeWidth += 52; // sort + filtro + gaps
    if (isCalculated) chromeWidth += 18; // raio calculado
    if (isDate) chromeWidth += 28; // calendário alinhado na borda

    return Math.max(74, Math.min(420, Math.ceil(maxContent + chromeWidth)));
  }

  function applyColumnWidth(key, width) {
    const next = Math.max(74, Number(width) || 74);
    widths[key] = next;
    const index = columns.findIndex((column) => column.key === key);
    const col = grid.querySelectorAll('col')[index];
    if (col) col.style.setProperty('--col-w', `${next}px`);
  }

  function autoFitColumn(key) {
    const next = calculateAutoColumnWidth(key);
    if (!next) return;
    applyColumnWidth(key, next);
    autosave();
    setStatus(`Largura automática aplicada na coluna ${columns.find((column) => column.key === key)?.label || key}`);
    showToast('Largura ajustada automaticamente');
  }

  function autoFitColumnFromResizeBorder(event) {
    const target = getResizeTarget(event);
    if (!target) return;
    event.preventDefault();
    event.stopPropagation();
    autoFitColumn(target.key);
  }

  function getResizeTarget(event) {
    if (event.target.closest('[data-filter]')) return null;
    const th = event.target.closest('.title-row th');
    if (!th) return null;
    const rect = th.getBoundingClientRect();
    const borderHitArea = 7;
    const isRightBorder = Math.abs(rect.right - event.clientX) <= borderHitArea;
    if (!isRightBorder) return null;
    const key = th.dataset.key;
    if (!key || key === 'acao') return null;
    return { th, key };
  }

  function updateResizeCursor(event) {
    grid.style.cursor = getResizeTarget(event) ? 'col-resize' : '';
  }

  function clearResizeCursor() {
    grid.style.cursor = '';
  }

  function startResize(event) {
    const target = getResizeTarget(event);
    if (!target) return;
    event.preventDefault();

    const key = target.key;
    const startX = event.clientX;
    const startWidth = Number(widths[key] || columns.find((c) => c.key === key).width);
    document.body.classList.add('is-resizing-column');

    const onMove = (moveEvent) => {
      const next = Math.max(74, startWidth + moveEvent.clientX - startX);
      widths[key] = next;
      const index = columns.findIndex((column) => column.key === key);
      const col = grid.querySelectorAll('col')[index];
      if (col) col.style.setProperty('--col-w', `${next}px`);
    };

    const onUp = () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseup', onUp);
      document.body.classList.remove('is-resizing-column');
      clearResizeCursor();
      autosave();
      setStatus('Largura de coluna salva pela borda');
    };

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseup', onUp);
  }

  loadState();
  document.body.classList.toggle('action-column-expanded', actionColumnExpanded);
  document.body.classList.toggle('action-column-collapsed', !actionColumnExpanded);
  bindEvents();
  render();
  setStatus('BI separado carregado');
})();
