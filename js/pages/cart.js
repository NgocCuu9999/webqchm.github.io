(function () {
  'use strict';

  const { $, $$, esc, money, art, icon, emptyState } = MX;
  const D = MX.data;
  const root = $('#cart-root');

  function itemHtml(it) {
    const p = it.p;
    const url = 'product.html?id=' + encodeURIComponent(p.id);
    const name = esc(p.name);
    return '' +
      '<li class="ci" data-id="' + p.id + '">' +
        '<a class="ci__art" href="' + url + '" tabindex="-1" aria-hidden="true">' + art(p) + '</a>' +
        '<div class="ci__info"><a class="ci__name" href="' + url + '">' + name + '</a>' +
          '<p class="ci__sub">Đơn giá ' + money(p.price) + '</p>' +
          (p.stock <= 3 ? '<p class="stock is-low">Kho chỉ còn ' + p.stock + ' sản phẩm</p>' : '') +
        '</div>' +
        '<div class="qty">' +
          '<button type="button" data-step="-1" aria-label="Giảm số lượng ' + name + '"' + (it.qty <= 1 ? ' disabled' : '') + '>' + icon('minus') + '</button>' +
          '<input type="number" inputmode="numeric" name="qty-' + p.id + '" min="1" max="' + p.stock + '" value="' + it.qty + '" autocomplete="off" aria-label="Số lượng ' + name + '">' +
          '<button type="button" data-step="1" aria-label="Tăng số lượng ' + name + '"' + (it.qty >= p.stock ? ' disabled' : '') + '>' + icon('plus') + '</button>' +
        '</div>' +
        '<strong class="ci__line">' + money(it.line) + '</strong>' +
        '<button class="iconbtn ci__remove" type="button" data-remove aria-label="Xoá ' + name + ' khỏi giỏ">' + icon('trash') + '</button>' +
      '</li>';
  }

  function paintSummary() {
    const t = MX.totals('standard');
    $('#sum').innerHTML = MX.summaryHtml(t);
    $('#cart-count').textContent = t.items.reduce((n, it) => n + it.qty, 0) + ' sản phẩm trong giỏ';

    const msg = $('#voucher-msg');
    const input = $('#voucher');
    if (t.voucher) {
      msg.className = 'voucher-msg is-ok';
      msg.innerHTML = 'Đang dùng mã ' + t.voucher.code + ': ' + esc(t.voucher.title.toLowerCase()) + '. <button class="linkbtn" type="button" id="voucher-remove">Bỏ mã</button>';
      input.value = t.voucher.code;
    } else if (t.voucherError) {
      msg.className = 'voucher-msg is-err';
      msg.textContent = t.voucherError;
    } else {
      msg.className = 'voucher-msg';
      msg.textContent = '';
    }

    const need = D.store.freeShipFrom - t.subtotal;
    $('#ship-hint').textContent = need > 0 && !(t.voucher && t.voucher.type === 'ship')
      ? 'Mua thêm ' + money(need) + ' để được miễn phí giao hàng tiêu chuẩn.'
      : 'Đơn hàng này được miễn phí giao hàng tiêu chuẩn.';
  }

  function render() {
    const items = MX.cart.detailed();
    if (!items.length) {
      root.innerHTML = emptyState(
        'Giỏ hàng đang trống',
        'Thêm linh kiện vào giỏ để xem tổng tiền và nhập mã giảm giá. Bạn cũng có thể dựng cả bộ máy bằng công cụ Build PC.',
        '<a class="btn btn--gold" href="products.html">Xem sản phẩm</a> <a class="btn btn--line" href="build-pc.html">Mở Build PC</a>');
      return;
    }
    root.innerHTML =
      '<div class="split">' +
        '<section class="box" aria-labelledby="cart-count">' +
          '<div class="box__head"><h2 id="cart-count" tabindex="-1"></h2><button class="btn btn--line btn--sm" type="button" id="clear-cart">Xoá tất cả</button></div>' +
          '<ul id="cart-items">' + items.map(itemHtml).join('') + '</ul>' +
        '</section>' +
        '<aside class="summary box" aria-labelledby="sum-title">' +
          '<div class="box__head"><h2 id="sum-title">Tóm tắt đơn hàng</h2></div>' +
          '<div class="box__body">' +
            '<form class="voucher-form" id="voucher-form" novalidate>' +
              '<label class="sr" for="voucher">Mã giảm giá</label>' +
              '<input id="voucher" name="code" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="20" placeholder="Mã giảm giá, ví dụ QCMH100…" aria-describedby="voucher-msg">' +
              '<button class="btn btn--line" type="submit">Áp dụng mã</button>' +
            '</form>' +
            '<p class="voucher-msg" id="voucher-msg" aria-live="polite"></p>' +
            '<p class="voucher-more"><a class="link" href="deals.html#ma-giam-gia">Xem các mã đang có</a></p>' +
            '<dl class="sum" id="sum"></dl>' +
            '<a class="btn btn--gold btn--lg btn--block" href="checkout.html">Tiến hành thanh toán</a>' +
            '<p class="summary__hint" id="ship-hint"></p>' +
          '</div>' +
        '</aside>' +
      '</div>';
    paintSummary();
  }

  function paintRow(id) {
    const row = $('.ci[data-id="' + id + '"]', root);
    const it = MX.cart.detailed().find((x) => x.p.id === id);
    if (!row || !it) return;
    $('input', row).value = it.qty;
    $('.ci__line', row).textContent = money(it.line);
    $('[data-step="-1"]', row).disabled = it.qty <= 1;
    $('[data-step="1"]', row).disabled = it.qty >= it.p.stock;
    paintSummary();
  }

  root.addEventListener('click', (e) => {
    const row = e.target.closest('.ci');
    const step = e.target.closest('[data-step]');
    if (row && step) {
      const id = row.getAttribute('data-id');
      const now = MX.cart.items().find((x) => x.id === id).qty;
      MX.cart.setQty(id, now + parseInt(step.getAttribute('data-step'), 10));
      paintRow(id);
      return;
    }

    if (row && e.target.closest('[data-remove]')) {
      const id = row.getAttribute('data-id');
      const before = MX.cart.items();
      const p = MX.byId(id);
      MX.cart.remove(id);
      render();
      const heading = $('#cart-count');
      if (heading) heading.focus();

      MX.toast('Đã xoá khỏi giỏ: ' + p.name, { label: 'Hoàn tác', fn: () => { MX.cart.save(before); render(); } });
      return;
    }

    if (e.target.closest('#clear-cart')) {
      MX.confirm({
        title: 'Xoá tất cả sản phẩm trong giỏ?',
        text: 'Giỏ hàng sẽ trống. Mã giảm giá đang nhập vẫn được giữ lại.',
        ok: 'Xoá tất cả',
        onOk: () => { MX.cart.clear(); render(); }
      });
      return;
    }

    if (e.target.closest('#voucher-remove')) {
      MX.write('mx_voucher', '');
      $('#voucher').value = '';
      paintSummary();
      $('#voucher').focus();
    }
  });

  root.addEventListener('change', (e) => {
    const row = e.target.closest('.ci');
    if (row && e.target.matches('input[type="number"]')) {
      const id = row.getAttribute('data-id');
      MX.cart.setQty(id, parseInt(e.target.value, 10) || 1);
      paintRow(id);
    }
  });

  root.addEventListener('submit', (e) => {
    if (e.target.id !== 'voucher-form') return;
    e.preventDefault();
    const input = $('#voucher');
    const code = input.value.trim().toUpperCase();
    const msg = $('#voucher-msg');
    if (!code) {
      msg.className = 'voucher-msg is-err';
      msg.textContent = 'Nhập mã giảm giá trước khi bấm áp dụng.';
      input.focus();
      return;
    }
    const t = MX.totals('standard');
    const r = MX.checkVoucher(code, t.items, t.subtotal);
    if (!r.ok) {
      MX.write('mx_voucher', '');
      paintSummary();
      msg.className = 'voucher-msg is-err';
      msg.textContent = r.error;
      input.focus();
      return;
    }
    MX.write('mx_voucher', r.voucher.code);
    paintSummary();
  });

  render();
})();
