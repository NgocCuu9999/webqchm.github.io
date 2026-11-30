(function () {
  'use strict';

  const { $, $$, esc, money, cards, cat, catArt, icon, emptyState, fmtDate, param, warrantyOf } = MX;
  const D = MX.data;

  /* Trang Giới thiệu: đếm số liệu từ data.js để luôn khớp khi thêm, bớt sản phẩm */
  function initAbout() {
    const nums = {
      products: D.products.length,
      categories: D.categories.length,
      brands: new Set(D.products.map((p) => p.brand)).size,
      showrooms: (D.store.showrooms || []).length
    };
    $$('[data-about]').forEach((el) => { el.textContent = nums[el.getAttribute('data-about')]; });
  }

  function initWishlist() {
    const box = $('#wish-list');
    if (!box) return;
    function render() {
      const list = MX.wish.list().map(MX.byId);
      $('#wish-count').textContent = list.length ? list.length + ' sản phẩm đã lưu' : '';
      box.innerHTML = list.length
        ? '<div class="tray">' + cards(list) + '</div>'
        : emptyState('Chưa lưu sản phẩm nào', 'Bấm vào hình trái tim trên sản phẩm để lưu lại và so sánh sau.', '<a class="btn btn--gold" href="products.html">Xem sản phẩm</a>');
    }
    document.addEventListener('mx:wish', render);
    render();
  }

  function initWarranty() {
    const table = $('#warranty-rows');
    if (!table) return;

    table.innerHTML = D.categories.map((c) => {
      const months = D.products.filter((p) => p.cat === c.id).map(warrantyOf);
      const min = Math.min(...months), max = Math.max(...months);
      return '<tr><td><a class="link" href="products.html?cat=' + c.id + '">' + esc(c.full) + '</a></td><td>' + (min === max ? min : min + ' – ' + max) + ' tháng</td></tr>';
    }).join('');

    $$('[data-ship-fee]').forEach((el) => { el.textContent = money(D.store.shipFee); });
    $$('[data-express-fee]').forEach((el) => { el.textContent = money(D.store.expressFee); });
    $$('[data-free-ship]').forEach((el) => { el.textContent = money(D.store.freeShipFrom); });

    const form = $('#lookup-form');
    const out = $('#lookup-result');
    const input = form.elements.code;
    const DAY = 86400000;

    function lookup() {
      const raw = input.value.trim();
      if (!raw) {
        MX.setFieldError(form, 'code', 'Nhập mã đơn hàng (dạng MX261113-AB12) hoặc số điện thoại đặt hàng.');
        input.focus();
        return;
      }
      MX.setFieldError(form, 'code', '');
      const key = raw.toLowerCase().replace(/\s/g, '');
      const digits = raw.replace(/\D/g, '');
      const found = MX.orders.list().filter((o) => o.code.toLowerCase() === key || (digits.length >= 9 && o.customer.phone.replace(/\D/g, '') === digits));
      MX.setUrl('ma=' + encodeURIComponent(raw), false);

      if (!found.length) {
        out.innerHTML = '<p class="note note--err">' + icon('info') + '<span><b>Không tìm thấy đơn hàng khớp “' + esc(raw) + '”.</b> Kiểm tra lại mã đơn hoặc số điện thoại. Trên website mẫu này, chỉ tra được các đơn đã đặt từ chính trình duyệt này.</span></p>';
        return;
      }
      const now = Date.now();
      out.innerHTML = found.map((o) => {
        const start = new Date(o.date);
        const rows = o.items.map((it) => {
          const p = MX.byId(it.id);
          const months = p ? warrantyOf(p) : 12;
          const end = new Date(start);
          end.setMonth(end.getMonth() + months);
          const left = Math.max(0, Math.ceil((end - now) / DAY));
          const pct = Math.max(0, Math.min(100, Math.round((end - now) / (end - start) * 100)));
          return '<tr><td>' + esc(it.name) + '<div class="wbar" aria-hidden="true"><i style="width:' + pct + '%"></i></div></td>' +
            '<td>' + months + ' tháng</td><td>' + fmtDate(end) + '</td><td>' + (left ? 'Còn ' + left + ' ngày' : 'Đã hết hạn') + '</td></tr>';
        }).join('');
        return '<h3>Đơn <span translate="no">' + esc(o.code) + '</span>, mua ngày ' + fmtDate(o.date) + '</h3>' +
          '<div class="table-scroll lookup__table"><table class="table"><thead><tr><th scope="col">Sản phẩm</th><th scope="col">Thời hạn</th><th scope="col">Bảo hành đến</th><th scope="col">Tình trạng</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
      }).join('');
    }

    form.addEventListener('submit', (e) => { e.preventDefault(); lookup(); });
    MX.clearErrorsOnInput(form);
    if (param('ma')) { input.value = param('ma'); lookup(); }
  }

  function initContact() {
    const form = $('#contact-form');
    if (!form) return;
    const s = D.store;

    $('#contact-info').innerHTML =
      '<li>' + icon('phone') + '<div><b>Hotline bán hàng và bảo hành</b><a href="' + s.hotlineHref + '" translate="no">' + s.hotline + '</a></div></li>' +
      '<li>' + icon('mail') + '<div><b>Email hỗ trợ</b><a href="mailto:' + s.email + '" translate="no">' + s.email + '</a></div></li>' +
      '<li>' + icon('clock') + '<div><b>Giờ làm việc</b><span>' + s.hours + '</span></div></li>';

    $('#shop-list').innerHTML = s.showrooms.map((x) =>
      '<article class="shop"><h3>' + esc(x.name) + '</h3>' +
      '<p>' + icon('pin') + '<span>' + esc(x.address) + '</span></p>' +
      '<p>' + icon('phone') + '<a href="tel:' + x.phone.replace(/\s/g, '') + '" translate="no">' + x.phone + '</a></p>' +
      '<p>' + icon('clock') + '<span>' + s.hours + '</span></p></article>').join('');

    $('#faq-list').innerHTML = D.faqs.map((f) => '<details><summary>' + esc(f.q) + '</summary><p>' + esc(f.a) + '</p></details>').join('');

    let dirty = false;
    let sent = false;
    form.addEventListener('input', () => { dirty = true; });
    window.addEventListener('beforeunload', (e) => { if (dirty && !sent) { e.preventDefault(); e.returnValue = ''; } });
    MX.clearErrorsOnInput(form);

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const ok = MX.validate(form, {
        name: (v) => (v.length < 2 ? 'Nhập họ và tên để QCMH tiện xưng hô.' : ''),
        phone: (v) => (!MX.isPhone(v) ? 'Nhập số điện thoại 10 số, bắt đầu bằng 0. Ví dụ 0912 345 678.' : ''),
        email: (v) => (v && !MX.isEmail(v) ? 'Email chưa đúng dạng. Ví dụ ban@example.com, hoặc để trống.' : ''),
        topic: (v) => (!v ? 'Chọn nội dung cần hỗ trợ.' : ''),
        message: (v) => (v.length < 10 ? 'Mô tả vấn đề ít nhất 10 ký tự để được hỗ trợ đúng ý.' : '')
      });
      if (!ok) return;

      const btn = $('button[type="submit"]', form);
      btn.disabled = true;
      btn.textContent = 'Đang gửi…';

      const f = form.elements;
      const ticket = 'YC-' + Math.random().toString(36).slice(2, 7).toUpperCase();
      const all = MX.read('mx_messages', []);
      all.unshift({ ticket: ticket, date: new Date().toISOString(), name: f.name.value.trim(), phone: f.phone.value.trim(), email: f.email.value.trim(), topic: f.topic.value, order: f.order.value.trim(), message: f.message.value.trim() });
      MX.write('mx_messages', all);
      sent = true;

      setTimeout(() => {
        const done = $('#contact-done');
        done.hidden = false;
        done.innerHTML = icon('check') + '<span><b>Đã gửi tin nhắn.</b> Mã yêu cầu của bạn là <b translate="no">' + ticket + '</b>. ' +
          'QCMH phản hồi qua điện thoại trong 24 giờ làm việc. Vì đây là website mẫu, tin nhắn chỉ được lưu trên trình duyệt này.</span>';
        form.hidden = true;
        done.focus();
      }, 400);
    });
  }

  function initNews() {
    const box = $('#guide-list');
    if (!box) return;
    box.innerHTML = D.guides.map((g) => {
      const c = cat(g.cat);
      return '<article class="guide" id="' + g.id + '">' + catArt(g.cat, 'guide__art') +
        '<div><h2>' + esc(g.title) + '</h2><time datetime="' + g.date + '">Đăng ngày ' + fmtDate(g.date) + '</time>' +
        '<div class="guide__body"><p class="guide__sum">' + esc(g.summary) + '</p>' +
          g.body.map((t) => '<p>' + esc(t) + '</p>').join('') +
          (g.tips ? '<ul class="bullets">' + g.tips.map((t) => '<li>' + esc(t) + '</li>').join('') + '</ul>' : '') +
          (g.steps ? '<ol class="steps">' + g.steps.map((t) => '<li><span>' + esc(t) + '</span></li>').join('') + '</ol>' : '') +
          '<p class="guide__more"><a class="link" href="products.html?cat=' + c.id + '">Xem ' + esc(MX.lc(c.name)) + ' đang bán</a></p>' +
        '</div></div></article>';
    }).join('');

    if (location.hash) {
      const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (target) target.scrollIntoView();
    }
  }

  initWishlist();
  initWarranty();
  initContact();
  initNews();
  initAbout();
})();
