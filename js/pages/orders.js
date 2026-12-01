(function () {
  'use strict';

  /* ================================================================
     TRA CỨU ĐƠN HÀNG
     - Chưa đăng nhập: phải nhập ĐÚNG mã đơn hàng mới xem được đơn đó.
       Số điện thoại và địa chỉ được che bớt để người khác không đọc được.
       Không nhớ mã: đăng nhập (hoặc đăng ký) để xem tất cả đơn của mình.
     - Đã đăng nhập: thấy toàn bộ đơn của tài khoản (đơn đặt khi đăng nhập,
       hoặc đơn có cùng số điện thoại / email), lọc được theo mã hoặc SĐT.
     ================================================================ */

  const { $, esc, money, fmtDateTime, emptyState, param, icon } = MX;
  const box = $('#order-list');
  const input = $('#order-q');
  const errBox = $('#order-err');
  const me = MX.account.current();
  const newCode = param('new') === '1' ? param('code') : '';
  const CODE_RE = /^MX\d{6}-[A-Z0-9]{4}$/;

  const norm = (s) => String(s || '').trim().toUpperCase().replace(/\s/g, '');
  const digits = (s) => String(s || '').replace(/\D/g, '');
  const maskPhone = (p) => { const d = digits(p); return d.length > 5 ? d.slice(0, 3) + '****' + d.slice(-3) : '***'; };
  const maskName = (n) => { const w = String(n || '').trim().split(/\s+/); return w.length > 1 ? '*** ' + w[w.length - 1] : w[0]; };
  const isMine = (o) => !!me && MX.orders.mine(me).some((x) => x.code === o.code);

  function orderHtml(o) {
    const c = o.customer;
    const full = isMine(o);                       // chủ đơn mới thấy đủ thông tin cá nhân
    const who = full ? esc(c.name) + ', ' + esc(c.phone) : esc(maskName(c.name)) + ', ' + esc(maskPhone(c.phone));
    const where = full && c.address ? ': <span translate="no">' + esc(c.address) + '</span>, ' : ', ';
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
            '<div><dt>Người nhận</dt><dd translate="no">' + who + '</dd></div>' +
            '<div><dt>Nhận hàng</dt><dd><span>' + esc(o.shipLabel) + '</span>' + where + '<span>' + esc(c.province) + '</span></dd></div>' +
            '<div><dt>Thanh toán</dt><dd>' + esc(o.payLabel) + '</dd></div>' +
            (o.voucher ? '<div><dt>Mã giảm giá</dt><dd><span translate="no">' + esc(o.voucher) + '</span>' +
              (o.discount ? ' (<span>−' + money(o.discount) + '</span>)' : '') + '</dd></div>' : '') +
            '<div><dt>Phí giao hàng</dt><dd>' + (o.ship ? money(o.ship) : 'Miễn phí') + '</dd></div>' +
            '<div><dt>Tổng cộng</dt><dd><b>' + money(o.total) + '</b></dd></div>' +
            '<div><a class="link" href="warranty.html?ma=' + encodeURIComponent(o.code) + '#tra-cuu">Xem thời hạn bảo hành của đơn này</a></div>' +
          '</dl>' +
          (full ? '' : '<p class="hint order__mask">' + icon('lock') + ' Một phần tên, số điện thoại và địa chỉ được ẩn. Đăng nhập bằng tài khoản đã đặt đơn để xem đầy đủ.</p>') +
        '</div>' +
      '</article>';
  }

  function showErr(text) {
    errBox.hidden = !text;
    errBox.textContent = text || '';
    input.setAttribute('aria-invalid', text ? 'true' : 'false');
  }

  /* ---------- Khách chưa đăng nhập: tra theo mã đơn ---------- */
  function renderGuest(submitted) {
    const code = norm(input.value);
    $('#order-tools').hidden = true;
    if (!code) {
      if (submitted) showErr('Nhập mã đơn hàng để tra cứu. Mã có dạng MX261113-AB12, nằm trong tin nhắn xác nhận đặt hàng.');
      box.innerHTML = '';
      return;
    }
    if (!CODE_RE.test(code)) {
      showErr('Mã “' + input.value.trim() + '” chưa đúng dạng. Mã đơn có dạng MX261113-AB12 (MX + 6 số, gạch ngang, 4 ký tự).');
      box.innerHTML = '';
      return;
    }
    const o = MX.orders.find(code);
    if (!o) {
      showErr('');
      box.innerHTML = emptyState('Không tìm thấy đơn hàng ' + esc(code),
        'Kiểm tra lại mã trong tin nhắn xác nhận. Không nhớ mã? Đăng nhập để xem tất cả đơn hàng của bạn.',
        '<a class="btn btn--board" href="account.html?next=orders.html">' + icon('user') + 'Đăng nhập</a>');
      return;
    }
    showErr('');
    box.innerHTML = orderHtml(o);
  }

  /* ---------- Đã đăng nhập: danh sách đơn của tôi ---------- */
  function renderMember() {
    const mine = MX.orders.mine(me);
    const q = norm(input.value).toLowerCase();
    let list = q ? mine.filter((o) => o.code.toLowerCase().includes(q) || digits(o.customer.phone).includes(digits(q) || '∅')) : mine;
    // Gõ đủ một mã đơn không thuộc tài khoản này vẫn tra được (thông tin cá nhân bị che)
    const other = q && !list.length ? MX.orders.find(q) : null;
    if (other) list = [other];
    showErr('');

    $('#order-tools').hidden = !mine.length;
    $('#order-count').textContent = mine.length ? (q ? list.length + ' trên ' + mine.length + ' đơn hàng khớp' : mine.length + ' đơn hàng') : '';

    if (!mine.length && !other) {
      box.innerHTML = q
        ? emptyState('Không có đơn hàng khớp', 'Kiểm tra lại mã đơn (dạng MX261113-AB12) hoặc số điện thoại đã dùng khi đặt hàng.')
        : emptyState('Tài khoản chưa có đơn hàng nào',
          'Đơn bạn đặt khi đã đăng nhập, hoặc đặt bằng số điện thoại / email của tài khoản này, sẽ hiện ở đây.',
          '<a class="btn btn--gold" href="products.html">Bắt đầu mua sắm</a>');
      return;
    }
    box.innerHTML = list.length
      ? list.map(orderHtml).join('')
      : emptyState('Không có đơn hàng khớp', 'Kiểm tra lại mã đơn (dạng MX261113-AB12) hoặc số điện thoại đã dùng khi đặt hàng.');
  }

  const render = (submitted) => (me ? renderMember() : renderGuest(submitted));

  /* ---------- Dựng phần đầu trang theo trạng thái đăng nhập ---------- */
  if (me) {
    $('#order-title').textContent = 'Đơn hàng của ' + MX.account.shortName(me);
    $('#order-lead').textContent = 'Tất cả đơn hàng của tài khoản ' + (me.email || me.phone) + '. Gõ mã đơn hoặc số điện thoại để lọc.';
    $('#lookup-title').textContent = 'Tìm trong đơn hàng của bạn';
    $('#order-q-label').textContent = 'Mã đơn hoặc số điện thoại';
    input.placeholder = 'Ví dụ MX261113-AB12 hoặc 0912345678…';
    input.removeAttribute('required');
    $('#order-login').hidden = true;
  } else {
    $('#order-login').hidden = false;
    $('#order-clear').hidden = true;
  }

  if (newCode && MX.orders.find(newCode)) {
    const note = $('#order-note');
    note.hidden = false;
    // Tách từng câu vào thẻ riêng để i18n.js dịch được từng đoạn
    note.innerHTML = icon('check') + '<span><b>Đặt hàng thành công.</b> <span>Mã đơn của bạn là</span> <b translate="no">' + esc(newCode) + '</b>. ' +
      '<span>Hãy lưu lại mã này để tra cứu khi chưa đăng nhập. Nhân viên sẽ gọi xác nhận trong giờ làm việc.</span></span>';
  }

  if (param('q') || param('code')) input.value = param('q') || param('code');

  let timer = null;
  input.addEventListener('input', () => {
    if (!me) { showErr(''); return; }            // khách: chỉ tra khi bấm nút, tránh dò mã
    clearTimeout(timer);
    timer = setTimeout(() => {
      render();
      MX.setUrl(input.value.trim() ? 'q=' + encodeURIComponent(input.value.trim()) : '', false);
    }, 150);
  });
  $('#order-search').addEventListener('submit', (e) => {
    e.preventDefault();
    render(true);
    MX.setUrl(input.value.trim() ? 'q=' + encodeURIComponent(input.value.trim()) : '', false);
  });

  $('#order-clear').addEventListener('click', () => {
    MX.confirm({
      title: 'Xoá lịch sử đơn hàng của tài khoản?',
      text: 'Các đơn hàng của tài khoản này lưu trên trình duyệt sẽ bị xoá và không khôi phục được.',
      ok: 'Xoá lịch sử',
      onOk: () => { MX.orders.removeMine(me); $('#order-note').hidden = true; render(); }
    });
  });

  render();
})();
