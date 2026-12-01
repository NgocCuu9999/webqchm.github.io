(function () {
  'use strict';

  const { $, $$, esc, money, art, emptyState } = MX;
  const D = MX.data;
  const root = $('#checkout-root');
  const form = $('#checkout-form');
  const EXPRESS_AREAS = ['TP. Hồ Chí Minh', 'Hà Nội'];
  const SHIP_LABELS = { standard: 'Giao tiêu chuẩn', express: 'Giao hoả tốc', pickup: 'Nhận tại showroom' };
  const PAY_LABELS = { cod: 'Thanh toán khi nhận hàng', bank: 'Chuyển khoản ngân hàng', installment: 'Trả góp qua thẻ' };

  if (!MX.cart.count()) {
    root.outerHTML = '<div class="wrap">' + emptyState(
      'Chưa có sản phẩm để thanh toán',
      'Giỏ hàng đang trống. Thêm sản phẩm vào giỏ rồi quay lại trang này.',
      '<a class="btn btn--gold" href="products.html">Xem sản phẩm</a>') + '</div>';
    return;
  }

  form.elements.province.insertAdjacentHTML('beforeend', D.provinces.map((x) => '<option>' + esc(x) + '</option>').join(''));
  $('#fee-express').textContent = money(D.store.expressFee);

  const shipMethod = () => form.elements.ship.value || 'standard';

  function paint() {
    const t = MX.totals(shipMethod());
    $('#co-items').innerHTML = t.items.map((it) =>
      '<li class="ci ci--mini">' +
        '<span class="ci__art">' + art(it.p) + '</span>' +
        '<div class="ci__info"><span class="ci__name">' + esc(it.p.name) + '</span><p class="ci__sub">Số lượng: ' + it.qty + '</p></div>' +
        '<span class="ci__line">' + money(it.line) + '</span>' +
      '</li>').join('');
    $('#co-sum').innerHTML = MX.summaryHtml(t, SHIP_LABELS[shipMethod()]);
    const std = MX.totals('standard').ship;
    $('#fee-standard').textContent = std ? money(std) : 'Miễn phí';
    return t;
  }
  paint();

  const FIELDS = ['name', 'phone', 'email', 'province', 'address'];
  const me = MX.account.current();
  const saved = MX.read('mx_customer', null) || {};
  if (me) FIELDS.forEach((k) => { if (me[k]) saved[k] = me[k]; });
  FIELDS.forEach((k) => { if (saved[k]) form.elements[k].value = saved[k]; });
  if (!me) {
    form.insertAdjacentHTML('afterbegin', '<p class="note">' + MX.icon('user') +
      '<span>Đã có tài khoản? <a class="link" href="account.html?next=checkout.html">Đăng nhập</a> để điền sẵn thông tin nhận hàng. Không đăng nhập vẫn đặt hàng được.</span></p>');
  }

  let dirty = false;
  let done = false;
  form.addEventListener('input', () => { dirty = true; });
  form.addEventListener('change', (e) => { if (e.target.name === 'ship') paint(); });
  MX.clearErrorsOnInput(form);

  window.addEventListener('beforeunload', (e) => {
    if (dirty && !done) { e.preventDefault(); e.returnValue = ''; }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const t = paint();
    const ok = MX.validate(form, {
      name: (v) => (v.length < 2 ? 'Nhập họ và tên người nhận.' : ''),
      phone: (v) => (!MX.isPhone(v) ? 'Nhập số điện thoại 10 số, bắt đầu bằng 0. Ví dụ 0912 345 678.' : ''),
      email: (v) => (v && !MX.isEmail(v) ? 'Email chưa đúng dạng. Ví dụ ban@example.com, hoặc để trống.' : ''),
      province: (v) => (!v ? 'Chọn tỉnh hoặc thành phố nhận hàng.' : ''),
      address: (v, f) => (f.elements.ship.value !== 'pickup' && v.length < 8 ? 'Nhập địa chỉ gồm số nhà, tên đường, phường hoặc xã.' : ''),
      ship: (v, f) => (v === 'express' && !EXPRESS_AREAS.includes(f.elements.province.value)
        ? 'Giao hoả tốc chỉ có ở TP. Hồ Chí Minh và Hà Nội. Chọn giao tiêu chuẩn hoặc nhận tại showroom.' : ''),
      pay: (v) => (v === 'installment' && t.total < 3000000
        ? 'Trả góp áp dụng cho đơn từ ' + money(3000000) + '. Chọn cách thanh toán khác hoặc thêm sản phẩm.' : '')
    });
    if (!ok) return;

    const btn = $('#place-order');
    btn.disabled = true;
    btn.textContent = 'Đang đặt hàng…';

    const f = form.elements;
    const now = new Date();
    const stamp = String(now.getFullYear()).slice(2) + String(now.getMonth() + 1).padStart(2, '0') + String(now.getDate()).padStart(2, '0');
    const code = 'MX' + stamp + '-' + Math.random().toString(36).slice(2, 6).toUpperCase();
    const customer = { name: f.name.value.trim(), phone: f.phone.value.trim(), email: f.email.value.trim(), province: f.province.value, address: f.address.value.trim(), note: f.note.value.trim() };

    MX.orders.add({
      code: code,
      userId: me ? me.id : '',
      date: now.toISOString(),
      status: 'Đã tiếp nhận',
      items: t.items.map((it) => ({ id: it.p.id, name: it.p.name, price: it.p.price, qty: it.qty })),
      subtotal: t.subtotal,
      discount: t.discount,
      voucher: t.voucher ? t.voucher.code : '',
      ship: t.ship,
      shipLabel: SHIP_LABELS[shipMethod()],
      payLabel: PAY_LABELS[f.pay.value],
      total: t.total,
      customer: customer
    });
    MX.write('mx_customer', customer);

    if (me && !me.address) {
      const users = MX.account.users();
      const u = users.find((x) => x.id === me.id);
      if (u) { u.province = customer.province; u.address = customer.address; MX.write('mx_users', users); }
    }
    MX.write('mx_voucher', '');
    MX.cart.clear();
    done = true;

    setTimeout(() => { location.href = 'orders.html?code=' + encodeURIComponent(code) + '&new=1'; }, 500);
  });
})();
