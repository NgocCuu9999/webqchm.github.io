(function () {
  'use strict';

  const { $, $$, esc, cards, cat, discount, icon, catGroups, groupBySlug, emptyState, param } = MX;
  const D = MX.data;

  $('#voucher-list').innerHTML = D.vouchers.map((v) =>
    '<article class="voucher">' +
      '<div class="voucher__top"><b>' + esc(v.title) + '</b></div>' +
      '<p class="voucher__mid">' + esc(v.desc) + (v.cats ? '. Áp dụng cho: ' + v.cats.map((c) => MX.lc(cat(c).name)).join(', ') + '.' : '.') + '</p>' +
      '<div class="voucher__bot"><code translate="no">' + v.code + '</code>' +
        '<button class="btn btn--line btn--sm" type="button" data-copy="' + v.code + '" aria-label="Sao chép mã ' + v.code + '">' + icon('copy') + 'Sao chép mã</button></div>' +
    '</article>').join('');

  document.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-copy]');
    if (!btn) return;
    const code = btn.getAttribute('data-copy');
    const ok = await MX.copyText(code);
    if (ok) MX.toast('Đã sao chép mã ' + code + '. Dán vào ô mã giảm giá ở giỏ hàng.', { label: 'Mở giỏ hàng', href: 'cart.html' });
    else MX.toast('Trình duyệt không cho sao chép tự động. Hãy bôi đen mã ' + code + ' và sao chép thủ công.');
  });

  $('#flash-list').innerHTML = cards(D.products.filter((p) => p.flash && p.stock > 0));
  MX.countdown($('#flash-timer'));

  let group = groupBySlug(param('nhom')) ? param('nhom') : '';

  function renderSale() {
    const all = D.products.filter((p) => discount(p) > 0);
    const g = groupBySlug(group);
    const ids = g ? g.items.map((c) => c.id) : null;
    const list = all.filter((p) => !ids || ids.includes(p.cat)).sort((a, b) => discount(b) - discount(a));

    const countOf = (grp) => all.filter((p) => grp.items.some((c) => c.id === p.cat)).length;
    $('#sale-groups').innerHTML =
      '<a class="chip chip--link" href="deals.html" data-group=""' + (!group ? ' aria-current="true"' : '') + '>Tất cả (' + all.length + ')</a>' +
      catGroups().map((grp) => '<a class="chip chip--link" href="deals.html?nhom=' + grp.slug + '" data-group="' + grp.slug + '"' + (group === grp.slug ? ' aria-current="true"' : '') + '>' + esc(grp.name) + ' (' + countOf(grp) + ')</a>').join('');

    $('#sale-count').textContent = list.length + ' sản phẩm đang giảm giá' + (g ? ' trong nhóm ' + MX.lc(g.name) : '');
    $('#sale-list').innerHTML = list.length
      ? '<div class="tray">' + cards(list) + '</div>'
      : emptyState('Nhóm này chưa có sản phẩm giảm giá', 'Chọn nhóm khác hoặc xem các mã giảm giá ở đầu trang.');
  }

  $('#sale-groups').addEventListener('click', (e) => {
    const a = e.target.closest('[data-group]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    group = a.getAttribute('data-group');
    MX.setUrl(group ? 'nhom=' + group : '', true);
    renderSale();
    const current = $('#sale-groups [aria-current="true"]');
    if (current) current.focus();
  });
  window.addEventListener('popstate', () => { group = groupBySlug(param('nhom')) ? param('nhom') : ''; renderSale(); });

  renderSale();
})();
