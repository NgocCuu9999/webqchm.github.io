(function () {
  'use strict';

  const { $, esc, money, fmtDateTime, emptyState, param, icon } = MX;
  const box = $('#order-list');
  const input = $('#order-q');
  const newCode = param('new') === '1' ? param('code') : '';

  function orderHtml(o) {
    const c = o.customer;
    return '' +
      '<article class="order box' + (o.code === newCode ? ' is-new' : '') + '" id="don-' + esc(o.code) + '">' +
        '<header class="order__head">' +
          '<h2 class="order__code" translate="no">' + esc(o.code) + '</h2>' +
          '<time datetime="' + o.date + '">' + fmtDateTime(o.date) + '</time>' +
          '<span class="order__status">' + esc(o.status) + '</span>' +
        '</header>' +
        '<div class="order__body">' +
          '<ul>' + o.items.map((it) =>
            '<li class="ci ci--mini"><span class="ci__art">' + (MX.byId(it.id) ? MX.art(MX.byId(it.id)) : '') + '</span>' +
            '<div class="ci__info"><a class="ci__name" href="product.html?id=' + encodeURIComponent(it.id) + '">' + esc(it.name) + '</a>' +
            '<p class="ci__sub"><span>' + money(it.price) + '</span> × ' + it.qty + '</p></div>' +
            '<span class="ci__line">' + money(it.price * it.qty) + '</span></li>').join('') +
          '</ul>' +
          '<dl class="order__info">' +
            '<div><dt>Người nhận</dt><dd translate="no">' + esc(c.name) + ', ' + esc(c.phone) + '</dd></div>' +
            '<div><dt>Nhận hàng</dt><dd><span>' + esc(o.shipLabel) + '</span>' +
              (c.address ? ': <span translate="no">' + esc(c.address) + '</span>, ' : ', ') + '<span>' + esc(c.province) + '</span></dd></div>' +
            '<div><dt>Thanh toán</dt><dd>' + esc(o.payLabel) + '</dd></div>' +
            (o.voucher ? '<div><dt>Mã giảm giá</dt><dd><span translate="no">' + esc(o.voucher) + '</span>' +
              (o.discount ? ' (<span>−' + money(o.discount) + '</span>)' : '') + '</dd></div>' : '') +
            '<div><dt>Phí giao hàng</dt><dd>' + (o.ship ? money(o.ship) : 'Miễn phí') + '</dd></div>' +
            '<div><dt>Tổng cộng</dt><dd><b>' + money(o.total) + '</b></dd></div>' +
            '<div><a class="link" href="warranty.html?ma=' + encodeURIComponent(o.code) + '#tra-cuu">Xem thời hạn bảo hành của đơn này</a></div>' +
          '</dl>' +
        '</div>' +
      '</article>';
  }

  function render() {
    const all = MX.orders.list();
    const q = input.value.trim().toLowerCase().replace(/\s/g, '');
    const list = q ? all.filter((o) => o.code.toLowerCase().includes(q) || o.customer.phone.replace(/\D/g, '').includes(q.replace(/\D/g, '') || '∅')) : all;

    $('#order-tools').hidden = !all.length;
    $('#order-count').textContent = all.length ? (q ? list.length + ' trên ' + all.length + ' đơn hàng khớp' : all.length + ' đơn hàng') : '';

    if (!all.length) {
      box.innerHTML = emptyState(
        'Chưa có đơn hàng nào',
        'Đơn hàng bạn đặt trên trình duyệt này sẽ hiện ở đây. Website mẫu không có máy chủ nên không tra được đơn đặt từ thiết bị khác.',
        '<a class="btn btn--gold" href="products.html">Bắt đầu mua sắm</a>');
      return;
    }
    box.innerHTML = list.length
      ? list.map(orderHtml).join('')
      : emptyState('Không có đơn hàng khớp', 'Kiểm tra lại mã đơn (dạng MX261113-AB12) hoặc số điện thoại đã dùng khi đặt hàng.');
  }

  if (newCode && MX.orders.list().some((o) => o.code === newCode)) {
    const note = $('#order-note');
    note.hidden = false;
    note.innerHTML = icon('check') + '<span><b>Đặt hàng thành công.</b> Mã đơn của bạn là <b translate="no">' + esc(newCode) + '</b>. ' +
      'Nhân viên sẽ gọi xác nhận trong giờ làm việc. Vì đây là website mẫu, đơn hàng chỉ được lưu trên trình duyệt này.</span>';
  }

  if (param('q')) input.value = param('q');
  let timer = null;
  input.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      render();
      MX.setUrl(input.value.trim() ? 'q=' + encodeURIComponent(input.value.trim()) : '', false);
    }, 150);
  });
  $('#order-search').addEventListener('submit', (e) => { e.preventDefault(); render(); });

  $('#order-clear').addEventListener('click', () => {
    MX.confirm({
      title: 'Xoá toàn bộ lịch sử đơn hàng?',
      text: 'Các đơn hàng lưu trên trình duyệt này sẽ bị xoá và không khôi phục được.',
      ok: 'Xoá lịch sử',
      onOk: () => { MX.orders.clear(); $('#order-note').hidden = true; render(); }
    });
  });

  render();
})();
