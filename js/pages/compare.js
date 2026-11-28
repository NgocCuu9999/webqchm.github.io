(function () {
  'use strict';

  const { $, $$, esc, money, art, icon, cat, warrantyOf, stockInfo, emptyState, param, nb, lc } = MX;
  const root = $('#compare-root');
  const count = $('#compare-count');
  let onlyDiff = param('khac') === '1';

  const fromUrl = (param('ids') || '').split(',').filter(MX.byId);
  if (fromUrl.length) {
    const first = MX.byId(fromUrl[0]).cat;
    MX.compare.save(fromUrl.filter((id, i) => MX.byId(id).cat === first && fromUrl.indexOf(id) === i).slice(0, MX.COMPARE_MAX));
  }

  function syncUrl(list) {
    const parts = [];
    if (list.length) parts.push('ids=' + list.map((p) => p.id).join(','));
    if (onlyDiff && list.length > 1) parts.push('khac=1');
    MX.setUrl(parts.join('&'), false);
  }

  function buildRows(list) {
    const minPrice = Math.min.apply(null, list.map((p) => p.price));
    const cheapest = list.filter((p) => p.price === minPrice);
    const rows = [];
    rows.push({
      label: 'Giá bán',
      raw: list.map((p) => p.price),
      cells: list.map((p) => '<span class="cmp__price">' + money(p.price) + '</span>' +
        (p.old > p.price ? ' <s>' + money(p.old) + '</s>' : '') +
        (list.length > 1 && cheapest.length === 1 && p === cheapest[0] ? '<span class="tag tag--best">Rẻ nhất</span>' : ''))
    });
    rows.push({ label: 'Thương hiệu', raw: list.map((p) => p.brand), cells: list.map((p) => '<span translate="no">' + esc(p.brand) + '</span>') });

    const keys = [];
    list.forEach((p) => Object.keys(p.specs).forEach((k) => { if (!keys.includes(k)) keys.push(k); }));
    keys.forEach((k) => {
      rows.push({
        label: esc(k),
        raw: list.map((p) => p.specs[k] || ''),
        cells: list.map((p) => (p.specs[k] ? nb(esc(p.specs[k])) : '<span class="hint">Không có thông tin</span>'))
      });
    });

    rows.push({ label: 'Bảo hành', raw: list.map(warrantyOf), cells: list.map((p) => warrantyOf(p) + ' tháng') });
    rows.push({
      label: 'Tình trạng',
      raw: list.map((p) => stockInfo(p).text),
      cells: list.map((p) => { const st = stockInfo(p); return '<span class="stock ' + st.cls + '">' + st.text + '</span>'; })
    });
    rows.forEach((r) => { r.diff = list.length > 1 && r.raw.some((v) => v !== r.raw[0]); });
    return rows;
  }

  function itemHtml(p) {
    const url = 'product.html?id=' + encodeURIComponent(p.id);
    const name = esc(p.name);
    return '' +
      '<div class="cmp__item">' +
        '<a class="cmp__art" href="' + url + '" tabindex="-1" aria-hidden="true">' + art(p) + '</a>' +
        '<button class="iconbtn cmp__remove" type="button" data-remove="' + p.id + '" aria-label="Bỏ ' + name + ' khỏi bảng so sánh">' + icon('x') + '</button>' +
        '<a class="cmp__name" href="' + url + '">' + name + '</a>' +
        (p.stock > 0
          ? '<button class="btn btn--gold btn--sm" type="button" data-add="' + p.id + '" aria-label="Thêm ' + name + ' vào giỏ">' + icon('cart') + '<span>Thêm vào giỏ</span></button>'
          : '<a class="btn btn--line btn--sm" href="' + url + '">Xem sản phẩm</a>') +
      '</div>';
  }

  function paint() {
    const list = MX.compare.list().map(MX.byId);
    syncUrl(list);

    if (!list.length) {
      count.textContent = 'Bảng so sánh đang trống.';
      root.innerHTML = emptyState(
        'Chưa có sản phẩm để so sánh',
        'Bấm nút có hai mũi tên trên thẻ sản phẩm để thêm vào bảng. So sánh được tối đa ' + MX.COMPARE_MAX + ' sản phẩm cùng danh mục.',
        '<a class="btn btn--gold" href="products.html">Xem sản phẩm</a>');
      return;
    }

    const c = cat(list[0].cat);
    const rows = buildRows(list);
    const diffs = rows.filter((r) => r.diff).length;
    const room = MX.COMPARE_MAX - list.length;
    count.textContent = list.length === 1
      ? 'Bảng đang có 1 sản phẩm. Thêm ít nhất 1 ' + lc(c.name) + ' nữa để so sánh.'
      : 'Đang so sánh ' + list.length + ' sản phẩm ' + lc(c.name) + ', khác nhau ở ' + diffs + ' trên ' + rows.length + ' dòng.';

    root.innerHTML =
      '<div class="cmp-bar">' +
        '<label class="check"><input type="checkbox" id="only-diff" name="only-diff"' + (onlyDiff ? ' checked' : '') + (list.length < 2 ? ' disabled' : '') + '><span>Chỉ hiện dòng khác nhau</span></label>' +
        '<div class="cmp-bar__acts">' +
          (room > 0 ? '<a class="btn btn--line btn--sm" href="products.html?cat=' + c.id + '">' + icon('plus') + 'Thêm ' + esc(lc(c.name)) + ' khác</a>' : '') +
          '<button class="btn btn--line btn--sm" type="button" id="copy-link">' + icon('copy') + 'Sao chép link bảng này</button>' +
          '<button class="btn btn--line btn--sm" type="button" id="clear-compare">' + icon('trash') + 'Xoá bảng</button>' +
        '</div>' +
      '</div>' +
      '<div class="cmp" id="compare-table" role="region" aria-label="Bảng so sánh, cuộn ngang để xem hết các cột" tabindex="0" style="--cols:' + list.length + '">' +
        '<table>' +
          '<caption class="sr">So sánh ' + list.length + ' sản phẩm ' + esc(lc(c.name)) + '</caption>' +
          '<thead><tr><th scope="col">Sản phẩm</th>' + list.map((p) => '<th scope="col">' + itemHtml(p) + '</th>').join('') + '</tr></thead>' +
          '<tbody>' + rows.map((r) =>
            '<tr class="' + (r.diff ? 'is-diff' : 'is-same') + '"' + (onlyDiff && !r.diff ? ' hidden' : '') + '><th scope="row">' + r.label + '</th>' +
            r.cells.map((html) => '<td>' + html + '</td>').join('') + '</tr>').join('') +
          '</tbody>' +
        '</table>' +
      '</div>' +
      (list.length > 1 ? '<p class="cmp-legend"><i aria-hidden="true"></i>Dòng có vạch vàng là dòng các sản phẩm khác nhau.</p>' : '');
  }

  function replaceWithUndo(nextList, message) {
    const before = MX.compare.list();
    MX.compare.save(nextList);
    MX.toast(message, { label: 'Hoàn tác', fn: () => MX.compare.save(before) });
    const target = $('#compare-table') || $('.empty a', root);
    if (target) target.focus();
  }

  root.addEventListener('click', (e) => {
    const rm = e.target.closest('[data-remove]');
    if (rm) {
      const id = rm.getAttribute('data-remove');
      replaceWithUndo(MX.compare.list().filter((x) => x !== id), 'Đã bỏ khỏi bảng so sánh: ' + MX.byId(id).name);
      return;
    }
    if (e.target.closest('#clear-compare')) {
      replaceWithUndo([], 'Đã xoá bảng so sánh.');
      return;
    }
    if (e.target.closest('#copy-link')) {
      MX.copyText(location.href).then((ok) => {
        MX.toast(ok ? 'Đã sao chép link. Gửi link này để người khác xem đúng bảng so sánh của bạn.' : 'Trình duyệt không cho sao chép tự động. Hãy chép địa chỉ trên thanh địa chỉ.');
      });
    }
  });

  root.addEventListener('change', (e) => {
    if (e.target.id !== 'only-diff') return;
    onlyDiff = e.target.checked;
    $$('#compare-table tr.is-same').forEach((tr) => { tr.hidden = onlyDiff; });
    syncUrl(MX.compare.list().map(MX.byId));
  });

  document.addEventListener('mx:compare', paint);
  window.addEventListener('storage', paint);
  paint();
})();
