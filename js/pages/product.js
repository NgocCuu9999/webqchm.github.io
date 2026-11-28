(function () {
  'use strict';

  const { $, $$, esc, money, art, icon, cat, discount, warrantyOf, stockInfo, priceHtml, cards, emptyState, fmtDate, param } = MX;
  const D = MX.data;
  const main = $('#main');
  const p = MX.byId(param('id'));

  if (!p) {
    main.innerHTML = '<div class="wrap pt-l">' + emptyState(
      'Không tìm thấy sản phẩm này',
      'Đường dẫn có thể đã cũ hoặc sản phẩm đã ngừng bán. Xem danh sách sản phẩm hoặc dùng ô tìm kiếm ở đầu trang.',
      '<a class="btn btn--board" href="products.html">Xem tất cả sản phẩm</a>', 'h1') + '</div>';
    document.title = 'Không tìm thấy sản phẩm – QCMH';
    return;
  }

  const c = cat(p.cat);
  const off = discount(p);
  const st = stockInfo(p);
  const months = warrantyOf(p);
  const inStock = p.stock > 0;
  document.title = p.name + ' – QCMH';

  const reviewsOf = () => (MX.read('mx_reviews', {})[p.id] || []);
  function saveReview(r) {
    const all = MX.read('mx_reviews', {});
    all[p.id] = [r].concat(all[p.id] || []);
    MX.write('mx_reviews', all);
  }
  const stars = (n) => '<span class="stars" role="img" aria-label="' + n + ' trên 5 sao">' + '★'.repeat(n) + '☆'.repeat(5 - n) + '</span>';

  function reviewListHtml() {
    const list = reviewsOf();
    if (!list.length) {
      return '<p><b>Chưa có đánh giá nào.</b></p><p>Bạn đã dùng sản phẩm này? Viết vài dòng để người mua sau dễ chọn hơn.</p>';
    }
    const avg = list.reduce((n, r) => n + r.rating, 0) / list.length;
    return '<p><b>' + new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 1 }).format(avg) + ' trên 5</b> từ ' + list.length + ' đánh giá</p>' +
      list.map((r) =>
        '<article class="review"><div class="review__head">' + stars(r.rating) +
        '<span class="review__name">' + esc(r.name) + '</span><time class="review__date" datetime="' + r.date + '">' + fmtDate(r.date) + '</time></div>' +
        '<p>' + esc(r.text) + '</p></article>').join('');
  }

  const specRows = Object.keys(p.specs).map((k) => '<tr><th scope="row">' + esc(k) + '</th><td>' + MX.nb(esc(p.specs[k])) + '</td></tr>').join('');
  const keyList = Object.keys(p.specs).slice(0, 4).map((k) => '<li><span>' + esc(k) + '</span><b>' + MX.nb(esc(p.specs[k])) + '</b></li>').join('');
  const mainSpecs = Object.keys(p.specs).slice(0, 3).map((k) => MX.lc(k) + ' ' + p.specs[k]).join('; ');

  const shipPerk = p.price >= D.store.freeShipFrom
    ? 'Miễn phí giao hàng tiêu chuẩn toàn quốc'
    : 'Phí giao tiêu chuẩn ' + money(D.store.shipFee) + ', miễn phí cho đơn từ ' + money(D.store.freeShipFrom);
  const payPerk = p.price >= 3000000
    ? icon('card') + '<span>Trả góp 0% qua thẻ tín dụng, kỳ hạn 3 đến 12 tháng</span>'
    : icon('box') + '<span>Được mở hộp kiểm tra trước khi thanh toán</span>';

  const buildable = ['cpu', 'mainboard', 'ram', 'vga', 'storage', 'psu', 'case', 'cooler'].includes(p.cat);

  const buyBlock = inStock
    ? '<div class="pd__buy">' +
        '<div class="qty">' +
          '<button type="button" data-step="-1" aria-label="Giảm số lượng">' + icon('minus') + '</button>' +
          '<input id="qty" name="qty" type="number" inputmode="numeric" min="1" max="' + p.stock + '" value="1" autocomplete="off" aria-label="Số lượng">' +
          '<button type="button" data-step="1" aria-label="Tăng số lượng">' + icon('plus') + '</button>' +
        '</div>' +
        '<button class="btn btn--gold btn--lg" type="button" id="add-btn" data-add="' + p.id + '" data-qty="1">' + icon('cart') + 'Thêm vào giỏ hàng</button>' +
        '<a class="btn btn--board btn--lg" href="checkout.html" id="buy-now">Mua ngay</a>' +
        '<button class="btn btn--line btn--lg pd__wish" type="button" data-wish="' + p.id + '" aria-pressed="' + MX.wish.has(p.id) + '" aria-label="Lưu ' + esc(p.name) + ' vào yêu thích">' + icon('heart') + '</button>' +
      '</div>'
    : '<p class="note mt-l">' + icon('info') + '<span>Sản phẩm tạm hết hàng. Lưu vào yêu thích để xem lại sau, hoặc gọi <a class="link" href="' + D.store.hotlineHref + '">' + D.store.hotline + '</a> để đặt trước.</span></p>' +
      '<div class="pd__buy"><button class="btn btn--line btn--lg pd__wish" type="button" data-wish="' + p.id + '" aria-pressed="' + MX.wish.has(p.id) + '">' + icon('heart') + 'Lưu vào yêu thích</button></div>';

  const TABS = [
    { id: 'thong-so', label: 'Thông số kỹ thuật' },
    { id: 'mo-ta', label: 'Mô tả' },
    { id: 'bao-hanh', label: 'Bảo hành & đổi trả' },
    { id: 'danh-gia', label: 'Đánh giá' }
  ];

  const related = D.products.filter((x) => x.cat === p.cat && x.id !== p.id)
    .sort((a, b) => Math.abs(a.price - p.price) - Math.abs(b.price - p.price)).slice(0, 5);

  const seenBefore = MX.read('mx_recent', []).filter((id) => id !== p.id && MX.byId(id));
  MX.write('mx_recent', [p.id].concat(seenBefore).slice(0, 10));
  const recent = seenBefore.slice(0, 5).map(MX.byId);

  main.innerHTML =
    '<nav class="crumbs wrap" aria-label="Đường dẫn"><ol>' +
      '<li><a href="index.html">Trang chủ</a></li>' +
      '<li><a href="products.html?cat=' + c.id + '">' + esc(c.name) + '</a></li>' +
      '<li aria-current="page">' + esc(p.name) + '</li>' +
    '</ol></nav>' +

    '<div class="wrap pd">' +
      '<div class="pd__media">' +
        '<div class="pd__tags">' + (off ? '<span class="tag tag--sale">-' + off + '%</span>' : '') + (p.isNew ? '<span class="tag tag--new">Mới</span>' : '') + '</div>' +
        art(p, '', true) +
      '</div>' +
      '<div class="pd__info">' +
        '<a class="pd__brand" href="products.html?brand=' + encodeURIComponent(p.brand) + '" translate="no">' + esc(p.brand) + '</a>' +
        '<h1 class="pd__title">' + esc(p.name) + '</h1>' +
        '<p class="pd__meta"><span>Mã: <code translate="no">' + p.id.toUpperCase() + '</code></span><span class="stock ' + st.cls + '">' + st.text + '</span><span>Bảo hành ' + months + ' tháng</span></p>' +
        '<div class="pd__price">' + priceHtml(p) + (off ? '<p class="pd__save">Tiết kiệm ' + money(p.old - p.price) + ' so với giá gốc</p>' : '') + '</div>' +
        '<ul class="pd__keys">' + keyList + '</ul>' +
        buyBlock +
        '<div class="pd__more">' +
          '<button class="btn btn--line btn--sm" type="button" data-compare="' + p.id + '" aria-pressed="' + MX.compare.has(p.id) + '">' + icon('swap') + 'So sánh</button>' +
          (buildable ? '<a class="btn btn--line btn--sm" href="build-pc.html?b=' + p.cat + ':' + p.id + '">' + icon('chip') + 'Dùng trong Build PC</a>' : '') +
        '</div>' +
        '<ul class="pd__perks">' +
          '<li>' + icon('shield') + '<span>Bảo hành chính hãng ' + months + ' tháng, đổi mới trong 7 ngày nếu lỗi do nhà sản xuất</span></li>' +
          '<li>' + icon('truck') + '<span>' + shipPerk + '</span></li>' +
          '<li>' + payPerk + '</li>' +
        '</ul>' +
      '</div>' +
    '</div>' +

    '<div class="wrap pd-tabs">' +
      '<div class="tabs" role="tablist" aria-label="Thông tin sản phẩm">' +
        TABS.map((t) => '<button class="tab" type="button" role="tab" id="tab-' + t.id + '" data-tab="' + t.id + '" aria-controls="panel-' + t.id + '">' + t.label + (t.id === 'danh-gia' ? ' <span id="review-count"></span>' : '') + '</button>').join('') +
      '</div>' +

      '<div class="panel" role="tabpanel" id="panel-thong-so" aria-labelledby="tab-thong-so" tabindex="0">' +
        '<table class="spec"><caption class="sr">Thông số kỹ thuật của ' + esc(p.name) + '</caption><tbody>' +
          '<tr><th scope="row">Thương hiệu</th><td translate="no">' + esc(p.brand) + '</td></tr>' + specRows +
          '<tr><th scope="row">Bảo hành</th><td>' + months + ' tháng</td></tr>' +
        '</tbody></table>' +
      '</div>' +

      '<div class="panel" role="tabpanel" id="panel-mo-ta" aria-labelledby="tab-mo-ta" tabindex="0" hidden>' +
        '<p>' + esc(p.name) + ' thuộc nhóm ' + esc(MX.lc(c.full)) + ' của ' + esc(p.brand) + '. Thông số chính: ' + esc(mainSpecs) + '.</p>' +
        '<p><b>Lưu ý khi chọn ' + esc(MX.lc(c.name)) + '.</b> ' + esc(c.blurb) + '</p>' +
        (buildable ? '<p>Chưa chắc sản phẩm này có hợp với các linh kiện còn lại? <a class="link" href="build-pc.html?b=' + p.cat + ':' + p.id + '">Mở Build PC với sản phẩm này</a> để kiểm tra tương thích.</p>' : '') +
        '<p class="hint">Giá và tồn kho trên trang là dữ liệu minh hoạ của website mẫu.</p>' +
      '</div>' +

      '<div class="panel" role="tabpanel" id="panel-bao-hanh" aria-labelledby="tab-bao-hanh" tabindex="0" hidden>' +
        '<p><b>Bảo hành ' + months + ' tháng</b> kể từ ngày nhận hàng, theo tiêu chuẩn của ' + esc(p.brand) + '.</p>' +
        '<ul class="bullets">' +
          '<li>7 ngày đầu: đổi sản phẩm mới cùng loại nếu lỗi do nhà sản xuất.</li>' +
          '<li>Sau 7 ngày: bảo hành tại showroom QCMH hoặc trung tâm bảo hành của hãng.</li>' +
          '<li>Không cần giữ hộp. Chỉ cần mã đơn hàng hoặc số điện thoại đặt hàng.</li>' +
          '<li>Không bảo hành khi sản phẩm cháy nổ do nguồn điện, vào nước, cong vênh, hoặc rách tem.</li>' +
        '</ul>' +
        '<p><a class="link" href="warranty.html">Xem đầy đủ chính sách bảo hành và đổi trả</a></p>' +
      '</div>' +

      '<div class="panel" role="tabpanel" id="panel-danh-gia" aria-labelledby="tab-danh-gia" tabindex="0" hidden>' +
        '<div class="reviews">' +
          '<div id="review-list" aria-live="polite"></div>' +
          '<form id="review-form" class="form-grid" novalidate>' +
            '<h2 class="legend">Viết đánh giá của bạn</h2>' +
            '<div class="field"><label for="rv-name">Tên hiển thị</label>' +
              '<input id="rv-name" name="name" type="text" autocomplete="name" maxlength="60" placeholder="Ví dụ: Minh Anh…" aria-describedby="err-rv-name">' +
              '<p class="field__err" id="err-rv-name" data-err="name"></p></div>' +
            '<fieldset class="field"><legend class="label">Số sao</legend><div class="rating">' +
              [5, 4, 3, 2, 1].map((n) => '<input type="radio" name="rating" id="rv-star-' + n + '" value="' + n + '"><label for="rv-star-' + n + '" title="' + n + ' sao"><span class="sr">' + n + ' sao</span><span aria-hidden="true">★</span></label>').join('') +
              '</div><p class="field__err" data-err="rating"></p></fieldset>' +
            '<div class="field"><label for="rv-text">Nhận xét</label>' +
              '<textarea id="rv-text" name="text" autocomplete="off" maxlength="800" placeholder="Bạn dùng sản phẩm cho việc gì, điểm nào hài lòng, điểm nào chưa…" aria-describedby="err-rv-text"></textarea>' +
              '<p class="field__err" id="err-rv-text" data-err="text"></p></div>' +
            '<div><button class="btn btn--board" type="submit">Gửi đánh giá</button></div>' +
            '<p class="hint">Đánh giá được lưu trên trình duyệt này vì website mẫu không có máy chủ.</p>' +
          '</form>' +
        '</div>' +
      '</div>' +
    '</div>' +

    (related.length
      ? '<section class="sec wrap below" aria-labelledby="related-title"><div class="sec__head"><h2 class="sec__title" id="related-title">' + esc(c.name) + ' cùng tầm giá</h2>' +
        '<a class="link" href="products.html?cat=' + c.id + '">Xem tất cả ' + esc(c.name) + '</a></div><div class="tray">' + cards(related) + '</div></section>'
      : '') +

    (recent.length
      ? '<section class="sec wrap below" aria-labelledby="recent-title"><div class="sec__head"><h2 class="sec__title" id="recent-title">Bạn đã xem gần đây</h2></div>' +
        '<div class="tray">' + cards(recent) + '</div></section>'
      : '') +

    (inStock
      ? '<div class="buybar"><span class="buybar__price">' + money(p.price) + '</span><button class="btn btn--gold" type="button" data-add="' + p.id + '">' + icon('cart') + 'Thêm vào giỏ</button></div>'
      : '');

  if (inStock) document.body.classList.add('has-buybar');

  function showTab(id, focus) {
    if (!TABS.some((t) => t.id === id)) id = TABS[0].id;
    TABS.forEach((t) => {
      const on = t.id === id;
      const tab = $('#tab-' + t.id);
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;
      $('#panel-' + t.id).hidden = !on;
      if (on && focus) tab.focus();
    });
    MX.setUrl('id=' + encodeURIComponent(p.id) + (id !== TABS[0].id ? '&tab=' + id : ''), false);
    return id;
  }
  let currentTab = showTab(param('tab') || TABS[0].id);
  const tablist = $('.pd-tabs .tabs');
  tablist.addEventListener('click', (e) => {
    const t = e.target.closest('[data-tab]');
    if (t) currentTab = showTab(t.getAttribute('data-tab'));
  });
  tablist.addEventListener('keydown', (e) => {
    let i = TABS.findIndex((t) => t.id === currentTab);
    if (e.key === 'ArrowRight') i = (i + 1) % TABS.length;
    else if (e.key === 'ArrowLeft') i = (i - 1 + TABS.length) % TABS.length;
    else return;
    e.preventDefault();
    currentTab = showTab(TABS[i].id, true);
  });

  const qty = $('#qty');
  if (qty) {
    const addBtn = $('#add-btn');
    const clamp = () => {
      let n = parseInt(qty.value, 10);
      if (!n || n < 1) n = 1;
      if (n > p.stock) n = p.stock;
      qty.value = n;
      addBtn.setAttribute('data-qty', n);
      $('[data-step="-1"]', main).disabled = n <= 1;
      $('[data-step="1"]', main).disabled = n >= p.stock;
      return n;
    };
    $$('[data-step]', main).forEach((b) => b.addEventListener('click', () => {
      qty.value = (parseInt(qty.value, 10) || 1) + parseInt(b.getAttribute('data-step'), 10);
      clamp();
    }));
    qty.addEventListener('change', clamp);
    clamp();

    $('#buy-now').addEventListener('click', () => { MX.cart.add(p.id, clamp()); });
  }

  function paintReviews() {
    $('#review-list').innerHTML = reviewListHtml();
    const n = reviewsOf().length;
    $('#review-count').textContent = n ? '(' + n + ')' : '';
  }
  paintReviews();

  const form = $('#review-form');
  MX.clearErrorsOnInput(form);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const ok = MX.validate(form, {
      name: (v) => (v.length < 2 ? 'Nhập tên hiển thị, ít nhất 2 ký tự.' : ''),
      rating: (v) => (!v ? 'Chọn số sao từ 1 đến 5.' : ''),
      text: (v) => (v.length < 10 ? 'Viết nhận xét ít nhất 10 ký tự để người đọc hiểu trải nghiệm của bạn.' : '')
    });
    if (!ok) return;
    saveReview({
      name: form.elements.name.value.trim(),
      rating: parseInt(form.elements.rating.value, 10),
      text: form.elements.text.value.trim(),
      date: new Date().toISOString()
    });
    form.reset();
    paintReviews();
    MX.toast('Đã gửi đánh giá. Cảm ơn bạn đã chia sẻ.');
  });
})();
