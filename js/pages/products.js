(function () {
  'use strict';

  const { $, $$, esc, cards, cat, discount, byNewest, search, icon, emptyState, groupBySlug, catGroups } = MX;
  const D = MX.data;
  const PER_PAGE = 12;

  const PRICES = [
    { id: 'u1', min: 0, max: 1000000 },
    { id: '1-3', min: 1000000, max: 3000000 },
    { id: '3-7', min: 3000000, max: 7000000 },
    { id: '7-15', min: 7000000, max: 15000000 },
    { id: 'o15', min: 15000000, max: Infinity }
  ].map(range => {
    let label;
    if (!range.min) label = 'Dưới ' + MX.money(range.max);
    else if (!Number.isFinite(range.max)) label = 'Từ ' + MX.money(range.min) + ' trở lên';
    else label = MX.money(range.min) + ' – ' + MX.money(range.max);
    return { ...range, label };
  });
  const SORTS = {
    'new': byNewest,
    'price-asc': (a, b) => a.price - b.price,
    'price-desc': (a, b) => b.price - a.price,
    'off': (a, b) => discount(b) - discount(a) || byNewest(a, b),
    'name': (a, b) => a.name.localeCompare(b.name, 'vi')
  };

  const state = {};

  function readUrl() {
    const u = new URLSearchParams(location.search);
    state.cat = cat(u.get('cat')) ? u.get('cat') : '';
    state.group = !state.cat && groupBySlug(u.get('group')) ? u.get('group') : '';
    state.brand = (u.get('brand') || '').split(',').filter(Boolean);
    state.price = PRICES.some((p) => p.id === u.get('price')) ? u.get('price') : '';
    state.sale = u.get('sale') === '1';
    state.isNew = u.get('tag') === 'new';
    state.stock = u.get('stock') === '1';
    state.sort = SORTS[u.get('sort')] ? u.get('sort') : 'new';
    state.q = (u.get('q') || '').trim();
    state.page = Math.max(1, parseInt(u.get('page'), 10) || 1);
  }

  function toQuery(over) {
    const s = Object.assign({}, state, over || {});
    const u = new URLSearchParams();
    if (s.q) u.set('q', s.q);
    if (s.cat) u.set('cat', s.cat);
    if (s.group) u.set('group', s.group);
    if (s.brand.length) u.set('brand', s.brand.join(','));
    if (s.price) u.set('price', s.price);
    if (s.sale) u.set('sale', '1');
    if (s.isNew) u.set('tag', 'new');
    if (s.stock) u.set('stock', '1');
    if (s.sort !== 'new') u.set('sort', s.sort);
    if (s.page > 1) u.set('page', s.page);
    return u.toString();
  }

  function baseList() {
    let list = state.q ? search(state.q) : D.products.slice();
    if (state.cat) list = list.filter((p) => p.cat === state.cat);
    if (state.group) {
      const ids = groupBySlug(state.group).items.map((c) => c.id);
      list = list.filter((p) => ids.includes(p.cat));
    }
    return list;
  }

  function filtered() {
    let list = baseList();
    if (state.brand.length) list = list.filter((p) => state.brand.includes(p.brand));
    if (state.price) {
      const r = PRICES.find((x) => x.id === state.price);
      list = list.filter((p) => p.price >= r.min && p.price < r.max);
    }
    if (state.sale) list = list.filter((p) => discount(p) > 0);
    if (state.isNew) list = list.filter((p) => p.isNew);
    if (state.stock) list = list.filter((p) => p.stock > 0);
    return list.sort(SORTS[state.sort]);
  }

  function renderHead() {
    const c = cat(state.cat);
    const g = groupBySlug(state.group);
    let title = 'Tất cả sản phẩm';
    let lead = 'Linh kiện PC, màn hình, gear và bàn ghế. Dùng bộ lọc để thu hẹp theo thương hiệu, khoảng giá.';
    if (c) { title = c.full; lead = c.blurb; }
    else if (g) { title = g.name; lead = 'Gồm: ' + g.items.map((x) => MX.lc(x.name)).join(', ') + '.'; }
    else if (state.isNew && !state.q) { title = 'Hàng mới về'; lead = 'Sản phẩm vừa nhập kho trong những tuần gần đây.'; }
    if (state.q) { title = 'Kết quả cho “' + state.q + '”'; lead = c ? 'Trong danh mục ' + c.name + '.' : ''; }

    $('#page-title').textContent = title;
    $('#page-lead').textContent = lead;
    $('#page-lead').hidden = !lead;
    document.title = title + ' – QCMH';

    let crumbs = '<li><a href="index.html">Trang chủ</a></li>';
    if (c || g || state.q || state.isNew) crumbs += '<li><a href="products.html">Sản phẩm</a></li><li aria-current="page">' + esc(title) + '</li>';
    else crumbs += '<li aria-current="page">Sản phẩm</li>';
    $('#crumbs').innerHTML = crumbs;
  }

  function renderSidebar() {
    const countIn = (id) => D.products.filter((p) => p.cat === id).length;
    const qPart = state.q ? '&q=' + encodeURIComponent(state.q) : '';

    $('#f-cats').innerHTML =
      '<li><a href="products.html' + (state.q ? '?q=' + encodeURIComponent(state.q) : '') + '"' + (!state.cat && !state.group ? ' aria-current="true"' : '') + '><span>Tất cả</span><i>' + D.products.length + '</i></a></li>' +
      D.categories.map((c) =>
        '<li><a href="products.html?cat=' + c.id + qPart + '"' + (state.cat === c.id ? ' aria-current="true"' : '') + '><span>' + esc(c.name) + '</span><i>' + countIn(c.id) + '</i></a></li>').join('');

    const base = baseList();
    const brandCount = {};
    base.forEach((p) => { brandCount[p.brand] = (brandCount[p.brand] || 0) + 1; });
    const brands = Object.keys(brandCount).sort((a, b) => a.localeCompare(b, 'vi'));
    $('#f-brands').innerHTML = brands.length
      ? brands.map((b) => '<label class="check"><input type="checkbox" name="brand" value="' + esc(b) + '"><span>' + esc(b) + '</span><i>' + brandCount[b] + '</i></label>').join('')
      : '<p class="hint">Không có thương hiệu nào.</p>';

    $('#f-prices').innerHTML =
      '<label class="check"><input type="radio" name="price" value=""><span>Tất cả mức giá</span></label>' +
      PRICES.map((r) => '<label class="check"><input type="radio" name="price" value="' + r.id + '"><span>' + r.label + '</span></label>').join('');

    syncInputs();
  }

  function syncInputs() {
    const form = $('#filter-form');
    $$('input[name="brand"]', form).forEach((i) => { i.checked = state.brand.includes(i.value); });
    $$('input[name="price"]', form).forEach((i) => { i.checked = i.value === state.price; });
    form.elements.sale.checked = state.sale;
    form.elements.tag.checked = state.isNew;
    form.elements.stock.checked = state.stock;
    $('#sort').value = state.sort;
  }

  function renderChips() {
    const chips = [];
    const chip = (key, value, label) => '<button class="chip" type="button" data-chip="' + key + '" data-value="' + esc(value) + '" aria-label="Bỏ lọc: ' + esc(label) + '">' + esc(label) + icon('x') + '</button>';
    state.brand.forEach((b) => chips.push(chip('brand', b, b)));
    if (state.price) chips.push(chip('price', '', PRICES.find((x) => x.id === state.price).label));
    if (state.sale) chips.push(chip('sale', '', 'Đang giảm giá'));
    if (state.isNew) chips.push(chip('isNew', '', 'Hàng mới về'));
    if (state.stock) chips.push(chip('stock', '', 'Còn hàng'));
    $('#chips').innerHTML = chips.join('');
  }

  function renderPager(total) {
    const pages = Math.ceil(total / PER_PAGE);
    const box = $('#pager');
    if (pages <= 1) { box.innerHTML = ''; return; }
    const link = (n, label, aria) => '<a href="?' + toQuery({ page: n }) + '" data-page="' + n + '"' + (aria ? ' aria-label="' + aria + '"' : '') + (n === state.page && !aria ? ' aria-current="page"' : '') + '>' + label + '</a>';
    let html = state.page > 1 ? link(state.page - 1, icon('left'), 'Trang trước') : '<span class="is-off" aria-hidden="true">' + icon('left') + '</span>';
    for (let n = 1; n <= pages; n++) html += link(n, n);
    html += state.page < pages ? link(state.page + 1, icon('right'), 'Trang sau') : '<span class="is-off" aria-hidden="true">' + icon('right') + '</span>';
    box.innerHTML = html;
  }

  function renderResults() {
    const list = filtered();
    const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
    if (state.page > pages) state.page = pages;
    const start = (state.page - 1) * PER_PAGE;
    const pageItems = list.slice(start, start + PER_PAGE);

    $('#result-count').textContent = list.length
      ? list.length + ' sản phẩm' + (pages > 1 ? ', trang ' + state.page + ' trên ' + pages : '')
      : 'Không có sản phẩm phù hợp';

    const hasFilter = state.brand.length || state.price || state.sale || state.isNew || state.stock;
    if (!list.length) {
      $('#grid').innerHTML = emptyState(
        'Chưa tìm thấy sản phẩm nào',
        state.q
          ? 'Không có sản phẩm khớp “' + esc(state.q) + '”' + (hasFilter ? ' với bộ lọc đang chọn' : '') + '. Thử từ khoá ngắn hơn như “RTX 5070” hoặc “DDR5”.'
          : 'Không có sản phẩm khớp với bộ lọc đang chọn. Bỏ bớt một điều kiện để xem thêm.',
        hasFilter
          ? '<button class="btn btn--board" type="button" data-clear-filters>Xoá bộ lọc</button>'
          : '<a class="btn btn--board" href="products.html">Xem tất cả sản phẩm</a>');
    } else {
      $('#grid').innerHTML = '<div class="tray tray--4">' + cards(pageItems) + '</div>';
    }
    renderChips();
    renderPager(list.length);
  }

  function commit(keepPage) {
    if (!keepPage) state.page = 1;
    MX.setUrl(toQuery(), true);
    renderHead();
    renderResults();
  }

  function clearFilters() {
    state.brand = [];
    state.price = '';
    state.sale = state.isNew = state.stock = false;
    syncInputs();
    commit();
  }

  function bind() {
    const form = $('#filter-form');
    form.addEventListener('change', () => {
      state.brand = $$('input[name="brand"]:checked', form).map((i) => i.value);
      const price = $('input[name="price"]:checked', form);
      state.price = price ? price.value : '';
      state.sale = form.elements.sale.checked;
      state.isNew = form.elements.tag.checked;
      state.stock = form.elements.stock.checked;
      commit();
    });
    form.addEventListener('submit', (e) => e.preventDefault());

    $('#sort').addEventListener('change', (e) => { state.sort = e.target.value; commit(); });

    document.addEventListener('click', (e) => {
      if (e.target.closest('[data-clear-filters]')) { clearFilters(); return; }

      const chip = e.target.closest('[data-chip]');
      if (chip) {
        const key = chip.getAttribute('data-chip');
        if (key === 'brand') state.brand = state.brand.filter((b) => b !== chip.getAttribute('data-value'));
        else if (key === 'price') state.price = '';
        else state[key] = false;
        syncInputs();
        commit();
        $('#result-count').focus();
        return;
      }

      const page = e.target.closest('[data-page]');
      if (page && !e.metaKey && !e.ctrlKey && !e.shiftKey) {
        e.preventDefault();
        state.page = parseInt(page.getAttribute('data-page'), 10);
        commit(true);
        $('#result-count').focus({ preventScroll: true });
        $('#page-title').scrollIntoView({ block: 'start' });
      }
    });

    const panel = $('#filters');
    const openBtn = $('#filters-open');
    const closePanel = () => { panel.classList.remove('is-open'); document.body.style.overflow = ''; openBtn.focus(); };
    openBtn.addEventListener('click', () => { panel.classList.add('is-open'); document.body.style.overflow = 'hidden'; $('#filters-close').focus(); });
    $('#filters-close').addEventListener('click', closePanel);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && panel.classList.contains('is-open')) closePanel(); });

    window.addEventListener('popstate', () => { readUrl(); renderHead(); renderSidebar(); renderResults(); });
  }

  readUrl();
  renderHead();
  renderSidebar();
  renderResults();
  bind();
})();
