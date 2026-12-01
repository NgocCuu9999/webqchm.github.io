(function () {
  'use strict';

  const D = MX.data;

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ESC[c]);

  const moneyFmt = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND', maximumFractionDigits: 0 });
  const dateFmt = new Intl.DateTimeFormat('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
  const dateTimeFmt = new Intl.DateTimeFormat('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  const numFmt = new Intl.NumberFormat('vi-VN');

  const money = (n) => moneyFmt.format(n);
  const fmtDate = (d) => dateFmt.format(new Date(d));
  const fmtDateTime = (d) => dateTimeFmt.format(new Date(d));

  const plain = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');

  const param = (key) => new URLSearchParams(location.search).get(key);

  const nb = (s) => String(s).replace(/(\d) (?=(?:GB|TB|MB|W|Hz|GHz|MHz|mm|cm|kg|g|inch|DPI|CPI|MB\/s|nhân|luồng|khe|quạt|phím|tháng|giờ)(?![\wÀ-ỹ]))/g, '$1\u00a0');

  const lc = (s) => (s === s.toUpperCase() ? s : s.charAt(0).toLowerCase() + s.slice(1));

  const productMap = {};
  D.products.forEach((p) => { productMap[p.id] = p; });
  const catMap = {};
  D.categories.forEach((c) => { catMap[c.id] = c; });

  const byId = (id) => productMap[id] || null;
  const cat = (id) => catMap[id] || null;
  const discount = (p) => (p.old && p.old > p.price ? Math.round((1 - p.price / p.old) * 100) : 0);
  const warrantyOf = (p) => p.warranty || cat(p.cat).warranty;
  const byNewest = (a, b) => (a.added < b.added ? 1 : a.added > b.added ? -1 : 0);

  const GROUP_SLUGS = { 'Linh kiện': 'linh-kien', 'Màn hình & gear': 'gear', 'Bàn & ghế': 'ban-ghe' };
  function catGroups() {
    const groups = [];
    D.categories.forEach((c) => {
      let g = groups.find((x) => x.name === c.group);
      if (!g) { g = { name: c.group, slug: GROUP_SLUGS[c.group], items: [] }; groups.push(g); }
      g.items.push(c);
    });
    return groups;
  }
  const groupBySlug = (slug) => catGroups().find((g) => g.slug === slug) || null;

  function setUrl(query, push) {
    const url = location.pathname + (query ? '?' + query : '') + location.hash;
    try {
      if (push) history.pushState(null, '', url); else history.replaceState(null, '', url);
    } catch (e) {  }
  }

  function search(query) {
    const words = plain(query).split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    return D.products.filter((p) => {
      const hay = plain(p.name + ' ' + p.brand + ' ' + cat(p.cat).full);
      return words.every((w) => hay.includes(w));
    });
  }

  function read(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }
  function write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {  }
  }
  const emit = (name) => document.dispatchEvent(new CustomEvent(name));

  const cart = {
    items() { return read('mx_cart', []).filter((it) => byId(it.id) && it.qty > 0); },
    save(items) { write('mx_cart', items); emit('mx:cart'); },
    add(id, qty) {
      const p = byId(id);
      if (!p || p.stock < 1) return false;
      const items = cart.items();
      const found = items.find((it) => it.id === id);
      const want = (found ? found.qty : 0) + (qty || 1);
      const final = Math.min(want, p.stock);
      if (found) found.qty = final; else items.push({ id: id, qty: final });
      cart.save(items);
      return final === want ? 'ok' : 'limited';
    },
    setQty(id, qty) {
      const p = byId(id);
      const items = cart.items();
      const found = items.find((it) => it.id === id);
      if (!found || !p) return;
      found.qty = Math.max(1, Math.min(qty, p.stock));
      cart.save(items);
    },
    remove(id) { cart.save(cart.items().filter((it) => it.id !== id)); },
    clear() { cart.save([]); },
    count() { return cart.items().reduce((n, it) => n + it.qty, 0); },
    detailed() {
      return cart.items().map((it) => {
        const p = byId(it.id);
        return { p: p, qty: it.qty, line: p.price * it.qty };
      });
    }
  };

  const wish = {
    list() { return read('mx_wish', []).filter(byId); },
    has(id) { return wish.list().includes(id); },
    toggle(id) {
      const list = wish.list();
      const i = list.indexOf(id);
      if (i >= 0) list.splice(i, 1); else list.unshift(id);
      write('mx_wish', list);
      emit('mx:wish');
      return i < 0;
    }
  };

  const orders = {
    list() { return read('mx_orders', []); },
    add(order) { const all = orders.list(); all.unshift(order); write('mx_orders', all); },
    clear() { write('mx_orders', []); },
    // Tra đúng 1 đơn theo mã (không phân biệt hoa thường, bỏ khoảng trắng)
    find(code) {
      const c = String(code || '').trim().toUpperCase().replace(/\s/g, '');
      return c ? orders.list().find((o) => String(o.code).toUpperCase() === c) || null : null;
    },
    // Đơn của một tài khoản: đặt khi đăng nhập, hoặc trùng số điện thoại / email
    mine(user) {
      if (!user) return [];
      const d = (s) => String(s || '').replace(/\D/g, '');
      const p = d(user.phone), e = String(user.email || '').toLowerCase();
      return orders.list().filter((o) => o.userId === user.id ||
        (p && d(o.customer && o.customer.phone) === p) ||
        (e && String((o.customer && o.customer.email) || '').toLowerCase() === e));
    },
    removeMine(user) {
      const codes = new Set(orders.mine(user).map((o) => o.code));
      write('mx_orders', orders.list().filter((o) => !codes.has(o.code)));
    }
  };

  const COMPARE_MAX = 4;
  const compare = {
    list() { return read('mx_compare', []).filter(byId).slice(0, COMPARE_MAX); },
    has(id) { return compare.list().includes(id); },
    save(list) { write('mx_compare', list); emit('mx:compare'); },
    clear() { compare.save([]); },

    toggle(id) {
      const list = compare.list();
      const i = list.indexOf(id);
      if (i >= 0) { list.splice(i, 1); compare.save(list); return 'removed'; }
      if (list.length && byId(list[0]).cat !== byId(id).cat) return 'other';
      if (list.length >= COMPARE_MAX) return 'full';
      list.push(id);
      compare.save(list);
      return 'added';
    }
  };

  // Nạp dữ liệu demo (D.demo trong data.js) MỘT lần: đơn hàng mẫu + tài khoản demo.
  // Không ghi đè đơn / tài khoản đã có; xoá Local Storage để nạp lại.
  (function seedDemo() {
    if (!D.demo || read('mx_demo_seeded', false)) return;
    const have = orders.list();
    const add = D.demo.orders.filter((o) => !have.some((x) => x.code === o.code));
    write('mx_orders', have.concat(add).sort((a, b) => String(b.date).localeCompare(String(a.date))));
    const users = read('mx_users', []);
    const addU = D.demo.users.filter((u) => !users.some((x) => x.id === u.id || x.email === u.email || x.phone === u.phone));
    write('mx_users', users.concat(addU));
    write('mx_demo_seeded', true);
  })();

  const account = {
    users() { return read('mx_users', []); },
    current() {
      const id = read('mx_session', '');
      return (id && account.users().find((u) => u.id === id)) || null;
    },

    shortName(user) { return String(user.name).trim().split(/\s+/).pop(); }
  };

  function checkVoucher(code, items, subtotal) {
    const v = D.vouchers.find((x) => x.code === String(code).trim().toUpperCase());
    if (!v) return { ok: false, error: 'Mã “' + code + '” không tồn tại. Kiểm tra lại chữ và số, hoặc xem các mã đang có ở trang Khuyến mãi.' };
    if (subtotal < v.min) {
      return { ok: false, error: 'Mã ' + v.code + ' áp dụng cho đơn từ ' + money(v.min) + '. Thêm ' + money(v.min - subtotal) + ' nữa để dùng mã.' };
    }
    let base = subtotal;
    if (v.cats) {
      base = items.filter((it) => v.cats.includes(it.p.cat)).reduce((n, it) => n + it.line, 0);
      if (base === 0) {
        const names = v.cats.map((c) => lc(cat(c).name)).join(', ');
        return { ok: false, error: 'Mã ' + v.code + ' chỉ áp dụng cho: ' + names + '. Giỏ hàng chưa có sản phẩm thuộc nhóm này.' };
      }
    }
    let off = 0;
    if (v.type === 'fixed') off = Math.min(v.value, subtotal);
    if (v.type === 'percent') off = Math.min(Math.round(base * v.value / 100), v.max || Infinity);
    return { ok: true, voucher: v, discount: off, freeShip: v.type === 'ship' };
  }

  function totals(shipMethod) {
    const items = cart.detailed();
    const subtotal = items.reduce((n, it) => n + it.line, 0);
    const code = read('mx_voucher', '');
    let applied = null;
    let voucherError = '';
    if (code && items.length) {
      const r = checkVoucher(code, items, subtotal);
      if (r.ok) applied = r; else voucherError = r.error;
    }
    const off = applied ? applied.discount : 0;
    let ship = 0;
    if (items.length) {
      if (shipMethod === 'express') ship = D.store.expressFee;
      else if (shipMethod === 'pickup') ship = 0;
      else ship = (subtotal >= D.store.freeShipFrom || (applied && applied.freeShip)) ? 0 : D.store.shipFee;
    }
    return {
      items: items, subtotal: subtotal, discount: off, ship: ship,
      total: Math.max(0, subtotal - off) + ship,
      voucher: applied ? applied.voucher : null, voucherCode: code, voucherError: voucherError
    };
  }

  function summaryHtml(t, shipLabel) {
    const count = t.items.reduce((n, it) => n + it.qty, 0);
    const row = (label, value, cls) => '<div' + (cls ? ' class="' + cls + '"' : '') + '><dt>' + label + '</dt><dd>' + value + '</dd></div>';
    let html = row('Tạm tính (' + count + ' sản phẩm)', money(t.subtotal));
    if (t.voucher) {
      html += row('Mã <span translate="no">' + t.voucher.code + '</span>', t.voucher.type === 'ship' ? 'Miễn phí giao tiêu chuẩn' : '−' + money(t.discount), 'is-off');
    }
    html += row(shipLabel || 'Phí giao hàng tiêu chuẩn', t.ship ? money(t.ship) : 'Miễn phí');
    html += row('Tổng cộng', money(t.total), 'sum__total');
    return html;
  }

  const ICONS = {
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
    cart: '<path d="M3 4h2.5l2.2 10.5h10.2L20 7H6.6"/><circle cx="9" cy="19" r="1.4"/><circle cx="17" cy="19" r="1.4"/>',
    heart: '<path d="M12 20C7 16.5 4 13.5 4 10a4 4 0 0 1 8-1.5A4 4 0 0 1 20 10c0 3.5-3 6.5-8 10z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    down: '<path d="M6 9l6 6 6-6"/>',
    right: '<path d="M9 6l6 6-6 6"/>',
    left: '<path d="M15 6l-6 6 6 6"/>',
    phone: '<path d="M6 3h3l1.5 4.5-2 1.5a12 12 0 0 0 6.5 6.5l1.5-2L21 15v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3z"/>',
    truck: '<path d="M2 6h11v10H2zM13 9h4l4 4v3h-8z"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
    shield: '<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/><path d="M9 12l2.2 2.2L15 10.5"/>',
    wrench: '<path d="M14.5 6.5a4 4 0 0 0-5.3 5.3L3.5 17.5l3 3 5.7-5.7a4 4 0 0 0 5.3-5.3l-2.7 2.7-2.3-.7-.7-2.3z"/>',
    card: '<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h4"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13M10 11v6M14 11v6"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
    pin: '<path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    mail: '<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3.5 7l8.5 6 8.5-6"/>',
    grid: '<rect x="4" y="4" width="6.5" height="6.5" rx="1"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1"/>',
    pause: '<path d="M9 6v12M15 6v12"/>',
    play: '<path d="M8 5.5v13l10-6.5z"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
    chip: '<rect x="7" y="7" width="10" height="10" rx="1.5"/><path d="M10 4v3M14 4v3M10 17v3M14 17v3M4 10h3M4 14h3M17 10h3M17 14h3"/>',
    tag: '<path d="M3.5 12.5v-8h8l9 9-8 8z"/><circle cx="8" cy="9" r="1.3"/>',
    box: '<path d="M3.5 7.5L12 3.5l8.5 4v9L12 20.5l-8.5-4zM3.5 7.5l8.5 4 8.5-4M12 11.5v9"/>',
    swap: '<path d="M4 9h14l-3.5-3.5M20 15H6l3.5 3.5"/>',
    info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8h.01"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c.9-4 3.9-6 7.5-6s6.6 2 7.5 6"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    logout: '<path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4M15 8l4 4-4 4M19 12H9"/>'
  };

  const ARTS = {
    cpu: '<rect class="a-p" x="16" y="16" width="88" height="88" rx="5"/><path class="s-g" d="M26 22h68M26 98h68M22 26v68M98 26v68"/><rect class="a-l" x="32" y="32" width="56" height="56" rx="6"/><rect class="a-m" x="41" y="41" width="38" height="38" rx="2" opacity=".28"/><path class="s-b" d="M46 54h28M46 62h18" opacity=".45"/><path class="a-c" d="M19 101V90l11 11z"/>',
    mainboard: '<rect class="a-p" x="14" y="12" width="92" height="96" rx="4"/><rect class="a-l" x="14" y="20" width="10" height="38"/><rect class="a-l" x="34" y="24" width="32" height="32" rx="2"/><rect class="a-m" x="41" y="31" width="18" height="18" opacity=".5"/><path class="s-l" d="M77 22v38M84 22v38M91 22v38M98 22v38"/><rect class="a-b" x="24" y="70" width="54" height="5" rx="1"/><rect class="a-b" x="24" y="86" width="54" height="5" rx="1"/><rect class="a-m" x="84" y="70" width="16" height="16" rx="2"/><circle class="a-c" cx="92" cy="98" r="4.5"/>',
    ram: '<rect class="a-p" x="8" y="48" width="104" height="32" rx="2"/><path class="s-g" d="M13 76h42M62 76h45"/><rect class="a-b" x="12" y="38" width="96" height="30" rx="3"/><path class="a-c" d="M15 38h90a3 3 0 0 1 3 3v4H12v-4a3 3 0 0 1 3-3z"/><rect class="a-m" x="22" y="51" width="14" height="10" rx="1"/><rect class="a-m" x="42" y="51" width="14" height="10" rx="1"/><rect class="a-m" x="64" y="51" width="14" height="10" rx="1"/><rect class="a-m" x="84" y="51" width="14" height="10" rx="1"/>',
    vga: '<rect class="a-l" x="107" y="28" width="5" height="62"/><path class="s-g" d="M22 86h52"/><rect class="a-b" x="8" y="34" width="100" height="48" rx="5"/><path class="a-c" d="M13 34h90a5 5 0 0 1 5 5v2H8v-2a5 5 0 0 1 5-5z"/><circle class="a-m" cx="36" cy="60" r="16"/><circle class="a-m" cx="80" cy="60" r="16"/><path class="s-b" d="M36 46v28M22 60h28M80 46v28M66 60h28" opacity=".5"/><circle class="a-b" cx="36" cy="60" r="5"/><circle class="a-b" cx="80" cy="60" r="5"/>',
    storage: '<rect class="a-g" x="5" y="45" width="7" height="12"/><rect class="a-g" x="5" y="61" width="7" height="12"/><rect class="a-p" x="10" y="42" width="100" height="34" rx="2"/><rect class="a-c" x="22" y="42" width="78" height="4"/><rect class="a-b" x="20" y="51" width="26" height="20" rx="2"/><rect class="a-b" x="52" y="51" width="20" height="20" rx="2"/><rect class="a-b" x="77" y="51" width="20" height="20" rx="2"/><circle class="a-t" cx="110" cy="59" r="4"/>',
    hdd: '<rect class="a-l" x="26" y="12" width="68" height="96" rx="5"/><circle class="a-m" cx="60" cy="50" r="27"/><circle class="a-l" cx="60" cy="50" r="7"/><path class="s-b" d="M80 92L64 58"/><circle class="a-b" cx="80" cy="92" r="6"/><rect class="a-c" x="34" y="92" width="26" height="7" rx="1"/>',
    psu: '<rect class="a-b" x="12" y="26" width="96" height="68" rx="4"/><circle class="a-m" cx="50" cy="60" r="27" opacity=".55"/><circle class="s-l" cx="50" cy="60" r="19"/><circle class="s-l" cx="50" cy="60" r="10"/><path class="s-l" d="M23 60h54M50 33v54"/><rect class="a-c" x="86" y="34" width="14" height="22" rx="2"/><rect class="a-l" x="86" y="64" width="14" height="8" rx="1"/><rect class="a-l" x="86" y="78" width="14" height="8" rx="1"/>',
    case: '<rect class="a-m" x="34" y="106" width="14" height="5"/><rect class="a-m" x="72" y="106" width="14" height="5"/><rect class="a-b" x="28" y="10" width="64" height="98" rx="4"/><rect class="a-m" x="34" y="18" width="42" height="80" rx="2" opacity=".45"/><circle class="s-l" cx="55" cy="38" r="11"/><circle class="s-l" cx="55" cy="66" r="11"/><rect class="a-c" x="81" y="18" width="5" height="80" rx="2.5"/>',
    cooler: '<path class="s-m" d="M36 24h56M36 32h56M36 40h56M36 48h56M36 56h56M36 64h56M36 72h56M36 80h56"/><rect class="a-b" x="57" y="16" width="5" height="76"/><rect class="a-b" x="71" y="16" width="5" height="76"/><rect class="a-b" x="20" y="18" width="16" height="68" rx="3"/><rect class="a-c" x="20" y="18" width="16" height="7" rx="3"/><rect class="a-g" x="46" y="92" width="40" height="9" rx="1"/>',
    monitor: '<rect class="a-m" x="54" y="82" width="12" height="16"/><rect class="a-b" x="36" y="97" width="48" height="6" rx="3"/><rect class="a-b" x="8" y="18" width="104" height="66" rx="4"/><rect class="a-c" x="13" y="23" width="94" height="56" rx="2"/><path class="a-t" d="M13 23h52L38 79H13z" opacity=".16"/>',
    keyboard: '<rect class="a-b" x="6" y="36" width="108" height="50" rx="5"/><path class="s-k" d="M14 47h92M14 57h92M14 67h92"/><rect class="a-l" x="14" y="74" width="14" height="6" rx="1"/><rect class="a-l" x="32" y="74" width="46" height="6" rx="1"/><rect class="a-c" x="82" y="74" width="24" height="6" rx="1"/>',
    mouse: '<path class="a-b" d="M60 10c18 0 28 14 28 34v24c0 24-12 40-28 40S32 92 32 68V44c0-20 10-34 28-34z"/><path class="s-l" d="M60 12v40M33 52h54" opacity=".45"/><rect class="a-c" x="55.5" y="24" width="9" height="19" rx="4.5"/>',
    headset: '<path class="s-b s-thick" d="M24 70V56a36 36 0 0 1 72 0v14"/><rect class="a-b" x="13" y="62" width="22" height="38" rx="9"/><rect class="a-b" x="85" y="62" width="22" height="38" rx="9"/><rect class="a-c" x="13" y="73" width="7" height="16" rx="3.5"/><rect class="a-c" x="100" y="73" width="7" height="16" rx="3.5"/><path class="s-b" d="M24 100c0 9 12 11 28 11"/><circle class="a-b" cx="56" cy="111" r="4.5"/>',
    desk: '<rect class="a-b" x="40" y="12" width="40" height="24" rx="2"/><rect class="a-m" x="58" y="36" width="4" height="6"/><rect class="a-c" x="6" y="42" width="108" height="8" rx="2"/><rect class="a-b" x="18" y="50" width="6" height="52"/><rect class="a-b" x="96" y="50" width="6" height="52"/><rect class="a-m" x="24" y="58" width="72" height="4"/><rect class="a-b" x="9" y="100" width="24" height="5" rx="2"/><rect class="a-b" x="87" y="100" width="24" height="5" rx="2"/>',
    chair: '<rect class="a-b" x="40" y="8" width="40" height="52" rx="10"/><rect class="a-c" x="48" y="16" width="24" height="10" rx="5"/><rect class="a-m" x="27" y="50" width="8" height="18" rx="3"/><rect class="a-m" x="85" y="50" width="8" height="18" rx="3"/><rect class="a-b" x="33" y="62" width="54" height="13" rx="5"/><rect class="a-m" x="57" y="75" width="6" height="18"/><path class="s-b s-thick" d="M36 101l24-8 24 8"/><circle class="a-b" cx="36" cy="104" r="4.5"/><circle class="a-b" cx="84" cy="104" r="4.5"/><circle class="a-b" cx="60" cy="106" r="4.5"/>'
  };

  function buildSprite() {
    const icons = Object.keys(ICONS).map((k) => '<symbol id="i-' + k + '" viewBox="0 0 24 24">' + ICONS[k] + '</symbol>').join('');
    const arts = Object.keys(ARTS).map((k) => '<symbol id="art-' + k + '" viewBox="0 0 120 120">' + ARTS[k] + '</symbol>').join('');
    return '<svg class="sprite" aria-hidden="true" focusable="false" width="0" height="0">' + icons + arts + '</svg>';
  }

  const icon = (name, cls) => '<svg class="ic' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="#i-' + name + '"/></svg>';

  const ACCENTS = ['#edb73c', '#c2501a', '#1f8a6b', '#3f73ad'];
  function accentOf(id) {
    let h = 0;
    for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 997;
    return ACCENTS[h % ACCENTS.length];
  }
  const catArt = (catId, cls, acc) => '<svg class="art' + (cls ? ' ' + cls : '') + '" viewBox="0 0 120 120" aria-hidden="true" focusable="false"' + (acc ? ' style="--acc:' + acc + '"' : '') + '><use href="#art-' + catId + '"/></svg>';

  const IMG_EXTS = ['jpeg', 'jpg', 'webp', 'png'];
  function art(p, cls, main) {
    const key = p.art || p.cat;
    const fallback = ' data-fallback="' + key + '" data-cls="' + esc(cls || '') + '" data-acc="' + accentOf(p.id) + '"';
    const src = p.image ? esc(p.image) : '../img/san-pham/' + p.id + '.' + IMG_EXTS[0];
    return '<img class="art art--photo' + (cls ? ' ' + cls : '') + '" src="' + src + '"' + (p.image ? '' : ' data-base="../img/san-pham/' + p.id + '"') + fallback +
      ' alt="' + (main ? esc(p.name) : '') + '" width="600" height="600"' + (main ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async">';
  }

  function tryNextImage(img) {
    const base = img.getAttribute('data-base');
    const i = parseInt(img.getAttribute('data-try') || '0', 10) + 1;
    if (base && i < IMG_EXTS.length) {
      img.setAttribute('data-try', i);
      img.src = base + '.' + IMG_EXTS[i];
      return;
    }
    const box = document.createElement('div');
    box.innerHTML = catArt(img.getAttribute('data-fallback'), img.getAttribute('data-cls'), img.getAttribute('data-acc'));
    img.replaceWith(box.firstChild);
  }
  document.addEventListener('error', (e) => {
    const t = e.target;
    if (t && t.tagName === 'IMG' && t.hasAttribute('data-fallback')) tryNextImage(t);
  }, true);
  document.addEventListener('load', (e) => {
    const t = e.target;
    if (t && t.tagName === 'IMG' && t.hasAttribute('data-fallback')) t.classList.add('is-loaded');
  }, true);

  function checkStaticImages() {
    $$('img[data-fallback]').forEach((img) => {
      if (!img.complete) return;
      if (img.naturalWidth > 0) img.classList.add('is-loaded'); else tryNextImage(img);
    });
  }

  function stockInfo(p) {
    if (p.stock < 1) return { text: 'Tạm hết hàng', cls: 'is-out' };
    if (p.stock <= 3) return { text: 'Còn ' + p.stock + ' sản phẩm', cls: 'is-low' };
    return { text: 'Còn hàng', cls: 'is-in' };
  }

  function priceHtml(p) {
    const off = discount(p);
    return '<span class="price"><strong>' + money(p.price) + '</strong>' + (off ? ' <s>' + money(p.old) + '</s>' : '') + '</span>';
  }

  function card(p) {
    const off = discount(p);
    const st = stockInfo(p);
    const url = 'product.html?id=' + encodeURIComponent(p.id);
    const wished = wish.has(p.id);
    const compared = compare.has(p.id);
    const specs = Object.keys(p.specs).slice(0, 2).map((k) => '<li>' + nb(esc(p.specs[k])) + '</li>').join('');
    const name = esc(p.name);
    return '' +
      '<article class="pc">' +
        '<a class="pc__media" href="' + url + '" tabindex="-1" aria-hidden="true">' + art(p) + '</a>' +
        '<div class="pc__tags">' +
          (off ? '<span class="tag tag--sale">-' + off + '%</span>' : '') +
          (p.isNew ? '<span class="tag tag--new">Mới</span>' : '') +
        '</div>' +
        '<button class="pc__wish' + (wished ? ' is-on' : '') + '" type="button" data-wish="' + p.id + '" aria-pressed="' + wished + '" aria-label="Lưu ' + name + ' vào yêu thích">' + icon('heart') + '</button>' +
        '<button class="pc__cmp' + (compared ? ' is-on' : '') + '" type="button" data-compare="' + p.id + '" aria-pressed="' + compared + '" aria-label="So sánh ' + name + '">' + icon('swap') + '</button>' +
        '<div class="pc__body">' +
          '<span class="pc__brand" translate="no">' + esc(p.brand) + '</span>' +
          '<h3 class="pc__name"><a href="' + url + '">' + name + '</a></h3>' +
          '<ul class="pc__specs">' + specs + '</ul>' +
          priceHtml(p) +
          '<div class="pc__foot">' +
            '<span class="stock ' + st.cls + '">' + st.text + '</span>' +
            (p.stock > 0
              ? '<button class="btn btn--gold btn--sm" type="button" data-add="' + p.id + '" aria-label="Thêm ' + name + ' vào giỏ">' + icon('cart') + '<span>Thêm</span></button>'
              : '<a class="btn btn--line btn--sm" href="' + url + '">Xem</a>') +
          '</div>' +
        '</div>' +
      '</article>';
  }

  const cards = (list) => list.map(card).join('');

  function emptyState(title, text, actionHtml, tag) {
    const h = tag || 'h2';
    return '<div class="empty"><' + h + ' class="empty__title">' + title + '</' + h + '><p>' + text + '</p>' + (actionHtml || '') + '</div>';
  }

  const LOGO = '<img class="logo__img" src="../img/file ảnh logo/FILE LOGO ĐEN/logo-full.png" alt="" width="447" height="112">';

  const NAV = [
    { href: 'deals.html', label: 'Khuyến mãi', hot: true, shortcut: 'tag' },
    { href: 'products.html?tag=new', label: 'Hàng mới về', shortcut: 'box' },
    { href: 'build-pc.html', label: 'Build PC', shortcut: 'wrench' },
    { href: 'products.html?cat=cpu', label: 'CPU' },
    { href: 'products.html?cat=vga', label: 'Card màn hình' },
    { href: 'products.html?cat=monitor', label: 'Màn hình' },
    { href: 'products.html?group=ban-ghe', label: 'Bàn & ghế' },
    { href: 'warranty.html', label: 'Bảo hành', support: true },
    { href: 'news.html', label: 'Tin tức', support: true },
    { href: 'contact.html', label: 'Liên hệ', support: true }
  ];

  function megaHtml() {
    return catGroups().map((g) =>
      '<div class="mega__col"><p class="mega__title">' + esc(g.name) + '</p><ul>' +
      g.items.map((c, i) => '<li style="--i:' + i + '"><a href="products.html?cat=' + c.id + '">' + catArt(c.id, 'mega__art') + '<span>' + esc(c.name) + '</span></a></li>').join('') +
      '</ul></div>').join('');
  }

  function headerHtml() {
    const s = D.store;
    const here = location.pathname.split('/').pop() || 'index.html';
    const hereFull = here + location.search;
    const q = param('q') || '';
    const me = account.current();
    const meLabel = me ? esc(account.shortName(me)) : 'Đăng nhập';
    const meAria = me ? 'Tài khoản của ' + esc(me.name) : 'Đăng nhập hoặc đăng ký';
    const navLinks = NAV.map((n) => {
      const current = n.href === hereFull || (n.href.indexOf('?') < 0 && n.href === here);
      return '<a href="' + n.href + '"' + (n.hot ? ' class="is-hot"' : '') + (current ? ' aria-current="page"' : '') + '>' + n.label + '</a>';
    }).join('');

    return '' +
    '<a class="skip" href="#main">Bỏ qua, tới nội dung chính</a>' +
    '<div class="topbar on-board"><div class="wrap topbar__in">' +
      '<p>Hotline <a href="' + s.hotlineHref + '" translate="no">' + s.hotline + '</a><span class="topbar__hours"> (' + s.hours + ')</span></p>' +
      '<nav aria-label="Liên kết nhanh"><a href="about.html">Giới thiệu</a><a href="orders.html">Tra cứu đơn hàng</a><a href="warranty.html">Chính sách bảo hành</a><a href="contact.html#showroom">Hệ thống showroom</a></nav>' +
    '</div></div>' +
    '<header class="hdr on-board"><div class="wrap hdr__in">' +
      '<button class="hdr__burger" type="button" aria-label="Mở menu" data-open-drawer>' + icon('menu') + '</button>' +
      '<a class="logo" href="index.html" translate="no" aria-label="QCMH, về trang chủ">' + LOGO + '</a>' +
      '<div class="cat">' +
        '<button class="cat__btn" type="button" aria-expanded="false" aria-controls="mega">' + icon('grid') + '<span>Danh mục</span>' + icon('down', 'ic--sm') + '</button>' +
        '<div class="mega" id="mega" inert>' + megaHtml() + '</div>' +
      '</div>' +
      '<form class="search" action="products.html" method="get" role="search">' +
        '<label class="sr" for="q">Tìm sản phẩm</label>' +
        '<input id="q" name="q" type="search" autocomplete="off" spellcheck="false" placeholder="Tìm CPU, card màn hình, bàn nâng hạ…" value="' + esc(q) + '">' +
        '<button type="submit" aria-label="Tìm kiếm">' + icon('search') + '</button>' +
        '<div class="suggest" id="suggest" hidden></div>' +
      '</form>' +
      '<nav class="hdr__acts" aria-label="Công cụ mua hàng">' +
        '<a class="act act--build" href="build-pc.html">' + icon('chip') + '<span>Build PC</span></a>' +
        '<a class="act act--user" href="account.html" aria-label="' + meAria + '">' + icon('user') + '<span>' + meLabel + '</span></a>' +
        '<a class="act" href="wishlist.html" data-wish-link>' + icon('heart') + '<span>Yêu thích</span><b class="badge" data-wish-count hidden></b></a>' +
        '<a class="act act--cart" href="cart.html" data-cart-link>' + icon('cart') + '<span>Giỏ hàng</span><b class="badge" data-cart-count hidden></b></a>' +
      '</nav>' +
    '</div></header>' +
    '<nav class="nav" aria-label="Điều hướng chính"><div class="wrap nav__in">' + navLinks + '</div></nav>' +

    '<dialog class="drawer" id="drawer" aria-label="Menu">' +
      '<div class="drawer__head"><span class="logo" translate="no">' + LOGO + '<span class="sr">QCMH</span></span>' +
        '<button class="iconbtn" type="button" aria-label="Đóng menu" data-close-dialog>' + icon('x') + '</button></div>' +
      '<nav class="drawer__body" aria-label="Điều hướng chính">' +
        '<section><div class="drawer__heading"><h2>Danh mục</h2><a href="products.html">Xem tất cả sản phẩm</a></div>' +
          '<div class="drawer__groups">' + catGroups().map((g) =>
            '<details name="drawer-categories"><summary>' + catArt(g.items[0].id, 'drawer__art') +
              '<span>' + esc(g.name) + '</span>' + icon('down', 'drawer__chevron') + '</summary>' +
              '<ul class="drawer__cats">' + g.items.map((c) =>
                '<li><a href="products.html?cat=' + c.id + '">' + esc(c.name) + '</a></li>').join('') + '</ul>' +
              '<a class="drawer__all" href="products.html?group=' + g.slug + '">Xem tất cả ' + esc(g.name.toLowerCase()) + '</a></details>'
          ).join('') + '</div></section>' +
        '<div class="drawer__shortcuts">' + NAV.filter((n) => n.shortcut).map((n) =>
          '<a href="' + n.href + '">' + icon(n.shortcut) + '<span>' + n.label + '</span></a>').join('') + '</div>' +
        '<section><h2>Tài khoản</h2><div class="drawer__account">' +
          '<a href="account.html">' + icon('user') + '<span>' + (me ? 'Tài khoản của ' + meLabel : 'Đăng nhập, đăng ký') + '</span></a>' +
          '<a href="orders.html">' + icon('truck') + '<span>Tra cứu đơn hàng</span></a>' +
          '<a href="compare.html">' + icon('swap') + '<span>So sánh sản phẩm</span></a></div></section>' +
        '<section><h2>Hỗ trợ</h2><div class="drawer__support">' + NAV.filter((n) => n.support).map((n) =>
          '<a href="' + n.href + '">' + n.label + '</a>').join('') + '</div></section>' +
      '</nav>' +
    '</dialog>';
  }

  function footerHtml() {
    const s = D.store;
    const cats = D.categories.slice(0, 8).map((c) => '<li><a href="products.html?cat=' + c.id + '">' + esc(c.name) + '</a></li>').join('');
    return '' +
    '<footer class="ftr on-board">' +
      '<div class="wrap ftr__grid">' +
        '<div class="ftr__brand">' +
          '<a class="logo" href="index.html" translate="no" aria-label="QCMH, về trang chủ">' + LOGO + '</a>' +
          '<p>' + esc(s.slogan) + '. Linh kiện chính hãng, bảo hành rõ ràng, lắp ráp tận nơi.</p>' +
          '<p class="ftr__contact">' + icon('user') + '<span>Thông tin nhóm thực hiện: <a href="https://ngoccuu9999.github.io/portfolionhom5.github.io/" target="_blank" rel="noopener noreferrer">Portfolio Nhóm 5</a></span></p>' +
          '<p class="ftr__contact">' + icon('phone') + '<a href="' + s.hotlineHref + '" translate="no">' + s.hotline + '</a></p>' +
          '<p class="ftr__contact">' + icon('mail') + '<a href="mailto:' + s.email + '" translate="no">' + s.email + '</a></p>' +
          '<p class="ftr__contact">' + icon('clock') + '<span>' + s.hours + '</span></p>' +
        '</div>' +
        '<div><h2 class="ftr__title">Mua hàng</h2><ul>' + cats + '<li><a href="products.html">Tất cả sản phẩm</a></li></ul></div>' +
        '<div><h2 class="ftr__title">Hỗ trợ</h2><ul>' +
          '<li><a href="warranty.html">Chính sách bảo hành</a></li>' +
          '<li><a href="warranty.html#doi-tra">Đổi trả trong 7 ngày</a></li>' +
          '<li><a href="warranty.html#tra-cuu">Tra cứu bảo hành</a></li>' +
          '<li><a href="warranty.html#van-chuyen">Giao hàng & thanh toán</a></li>' +
          '<li><a href="orders.html">Tra cứu đơn hàng</a></li>' +
          '<li><a href="account.html">Tài khoản</a></li>' +
          '<li><a href="contact.html#faq">Câu hỏi thường gặp</a></li>' +
        '</ul></div>' +
        '<div><h2 class="ftr__title">QCMH</h2><ul>' +
          '<li><a href="about.html">Giới thiệu QCMH</a></li>' +
          '<li><a href="deals.html">Khuyến mãi</a></li>' +
          '<li><a href="build-pc.html">Build PC</a></li>' +
          '<li><a href="compare.html">So sánh sản phẩm</a></li>' +
          '<li><a href="news.html">Tin tức & hướng dẫn</a></li>' +
          '<li><a href="contact.html#showroom">Hệ thống showroom</a></li>' +
          '<li><a href="contact.html">Liên hệ</a></li>' +
        '</ul></div>' +
        '<form class="ftr__news" id="newsletter" novalidate>' +
          '<h2 class="ftr__title">Nhận tin khuyến mãi</h2>' +
          '<p>Mỗi tuần 1 email về mã giảm giá và hàng mới về.</p>' +
          '<label class="sr" for="nl-email">Email của bạn</label>' +
          '<div class="ftr__row">' +
            '<input id="nl-email" name="email" type="email" inputmode="email" autocomplete="email" spellcheck="false" placeholder="ban@example.com…" aria-describedby="nl-msg">' +
            '<button class="btn btn--gold" type="submit">Đăng ký nhận tin</button>' +
          '</div>' +
          '<p class="ftr__msg" id="nl-msg" aria-live="polite"></p>' +
        '</form>' +
      '</div>' +
      '<div class="wrap ftr__bottom">' +
        '<p>© ' + new Date().getFullYear() + ' <span translate="no">QCMH</span>. Website mẫu phục vụ học tập: giá, tồn kho, địa chỉ và số điện thoại là dữ liệu minh hoạ.</p>' +
        '<p>Đơn hàng và giỏ hàng chỉ lưu trên trình duyệt của bạn.</p>' +
        '<p>Giá quy đổi theo tỷ giá tham khảo ngày <time datetime="' + D.exchangeRates.date + '">' +
          fmtDate(D.exchangeRates.date + 'T12:00:00') + '</time> · <a href="https://www.exchangerate-api.com" target="_blank" rel="noopener noreferrer">ExchangeRate-API</a></p>' +
      '</div>' +
    '</footer>' +
    '<a class="cmp-pill" href="compare.html" data-compare-link hidden>' + icon('swap') + '<span>So sánh</span><b class="badge" data-compare-count></b></a>' +
    '<div class="toasts" id="toasts" aria-live="polite" aria-atomic="false"></div>' +
    '<dialog class="modal" id="confirm" aria-labelledby="confirm-title"><div class="modal__in">' +
      '<h2 class="modal__title" id="confirm-title"></h2><p class="modal__text" id="confirm-text"></p>' +
      '<div class="modal__acts"><button class="btn btn--line" type="button" data-close-dialog>Huỷ</button><button class="btn btn--danger" type="button" id="confirm-ok">Xác nhận</button></div>' +
    '</div></dialog>';
  }

  function toast(message, action) {
    const box = $('#toasts');
    if (!box) return;
    const el = document.createElement('div');
    el.className = 'toast';
    const text = document.createElement('span');
    text.textContent = message;
    el.appendChild(text);
    if (action && action.href) {
      const a = document.createElement('a');
      a.className = 'toast__act';
      a.href = action.href;
      a.textContent = action.label;
      el.appendChild(a);
    } else if (action && action.fn) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'toast__act';
      b.textContent = action.label;
      b.addEventListener('click', () => { action.fn(); el.remove(); });
      el.appendChild(b);
    }
    box.appendChild(el);
    while (box.children.length > 3) box.firstElementChild.remove();
    setTimeout(() => el.remove(), action ? 7000 : 3500);
  }

  function confirmBox(opts) {
    const dlg = $('#confirm');
    $('#confirm-title').textContent = opts.title;
    $('#confirm-text').textContent = opts.text;
    const ok = $('#confirm-ok');
    ok.textContent = opts.ok;
    ok.onclick = () => { dlg.close(); opts.onOk(); };
    dlg.showModal();
  }

  function setFieldError(form, name, message) {
    const out = form.querySelector('[data-err="' + name + '"]');
    const field = form.elements[name];
    const el = field && field.length && !field.tagName ? field[0] : field;
    if (out) out.textContent = message || '';
    if (el && el.setAttribute) {
      if (message) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
    }
    return el;
  }
  function validate(form, rules) {
    let first = null;
    Object.keys(rules).forEach((name) => {
      const field = form.elements[name];
      if (!field) return;
      const value = String(field.value == null ? '' : field.value).trim();
      const el = setFieldError(form, name, rules[name](value, form));
      if (!first && el && el.getAttribute('aria-invalid')) first = el;
    });
    if (first) first.focus();
    return !first;
  }

  function clearErrorsOnInput(form) {
    form.addEventListener('input', (e) => { if (e.target.name) setFieldError(form, e.target.name, ''); });
    form.addEventListener('change', (e) => { if (e.target.name) setFieldError(form, e.target.name, ''); });
  }

  const RE_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const RE_PHONE = /^(0|\+84)\d{9,10}$/;
  const isEmail = (v) => RE_EMAIL.test(v);
  const isPhone = (v) => RE_PHONE.test(v.replace(/[\s.\-]/g, ''));

  function countdown(el) {
    if (!el) return;
    el.setAttribute('role', 'timer');
    el.innerHTML = '<b data-h>00</b><i>giờ</i><b data-m>00</b><i>phút</i><b data-s>00</b><i>giây</i>';
    const h = $('[data-h]', el), m = $('[data-m]', el), s = $('[data-s]', el);
    const pad = (n) => String(n).padStart(2, '0');
    function tick() {
      const now = new Date();
      const end = new Date(now);
      end.setHours(24, 0, 0, 0);
      const left = Math.max(0, Math.floor((end - now) / 1000));
      h.textContent = pad(Math.floor(left / 3600));
      m.textContent = pad(Math.floor((left % 3600) / 60));
      s.textContent = pad(left % 60);
    }
    tick();
    setInterval(tick, 1000);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (e) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
      ta.remove();
      return ok;
    }
  }

  function updateBadges() {
    const n = cart.count();
    const w = wish.list().length;
    $$('[data-cart-count]').forEach((b) => { b.textContent = n > 99 ? '99+' : n; b.hidden = n === 0; });
    $$('[data-wish-count]').forEach((b) => { b.textContent = w; b.hidden = w === 0; });
    $$('[data-cart-link]').forEach((a) => a.setAttribute('aria-label', 'Giỏ hàng, ' + n + ' sản phẩm'));
    $$('[data-wish-link]').forEach((a) => a.setAttribute('aria-label', 'Yêu thích, ' + w + ' sản phẩm'));

    const c = compare.list().length;
    const onComparePage = /compare\.html$/.test(location.pathname);
    $$('[data-compare-count]').forEach((b) => { b.textContent = c; });
    $$('[data-compare-link]').forEach((a) => {
      a.hidden = c === 0 || onComparePage;
      a.setAttribute('aria-label', 'Mở bảng so sánh, ' + c + ' sản phẩm');
    });
    document.body.classList.toggle('has-cmp', c > 0 && !onComparePage);
  }

  function syncWishButtons() {
    $$('[data-wish]').forEach((b) => {
      const on = wish.has(b.getAttribute('data-wish'));
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', on);
    });
  }

  function syncCompareButtons() {
    $$('[data-compare]').forEach((b) => {
      const on = compare.has(b.getAttribute('data-compare'));
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', on);
    });
  }

  function toggleCompare(id) {
    const p = byId(id);
    const open = { label: 'Mở bảng so sánh', href: 'compare.html' };
    const result = compare.toggle(id);
    if (result === 'added') {
      toast('Đã thêm vào so sánh: ' + p.name + ' (' + compare.list().length + ' trên ' + COMPARE_MAX + ').', open);
    } else if (result === 'removed') {
      toast('Đã bỏ khỏi so sánh: ' + p.name);
    } else if (result === 'full') {
      toast('Bảng so sánh đã đủ ' + COMPARE_MAX + ' sản phẩm. Bỏ bớt một sản phẩm rồi thêm lại.', open);
    } else {
      const now = cat(byId(compare.list()[0]).cat);
      toast('Chỉ so sánh được sản phẩm cùng danh mục. Bảng đang có ' + lc(now.name) + '.', {
        label: 'Xoá bảng, so sánh ' + lc(cat(p.cat).name),
        fn: () => { compare.save([id]); toast('Đã bắt đầu bảng so sánh mới với ' + p.name + '.', open); }
      });
    }
    return result;
  }

  function initMega() {
    const btn = $('.cat__btn');
    const panel = $('#mega');
    if (!btn) return;
    const setOpen = (open) => {
      panel.inert = !open;
      btn.setAttribute('aria-expanded', String(open));
    };
    btn.addEventListener('click', () => setOpen(panel.inert));
    document.addEventListener('click', (e) => { if (!panel.inert && !e.target.closest('.cat')) setOpen(false); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !panel.inert) { setOpen(false); btn.focus(); }
    });
  }

  function initSearch() {
    const form = $('.search');
    const input = $('#q');
    const box = $('#suggest');
    if (!form) return;
    let timer = null;
    const hide = () => { box.hidden = true; box.innerHTML = ''; };
    function show() {
      const q = input.value.trim();
      if (q.length < 2) { hide(); return; }
      const found = search(q);
      if (!found.length) {
        box.innerHTML = '<p class="suggest__empty">Không thấy sản phẩm khớp “' + esc(q) + '”. Thử tên ngắn hơn, ví dụ “RTX 5070”.</p>';
      } else {
        box.innerHTML = found.slice(0, 6).map((p) =>
          '<a class="suggest__item" href="product.html?id=' + p.id + '">' + art(p, 'suggest__art') +
          '<span class="suggest__name">' + esc(p.name) + '</span><span class="suggest__price">' + money(p.price) + '</span></a>').join('') +
          '<a class="suggest__all" href="products.html?q=' + encodeURIComponent(q) + '">Xem cả ' + found.length + ' kết quả cho “' + esc(q) + '”</a>';
      }
      box.hidden = false;
    }
    input.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(show, 120); });
    input.addEventListener('focus', show);
    form.addEventListener('keydown', (e) => { if (e.key === 'Escape') { hide(); input.focus(); } });
    form.addEventListener('focusout', (e) => { if (!form.contains(e.relatedTarget)) setTimeout(hide, 150); });
    form.addEventListener('submit', (e) => { if (!input.value.trim()) { e.preventDefault(); input.focus(); } });
  }

  function initGlobalClicks() {
    document.addEventListener('click', (e) => {
      const add = e.target.closest('[data-add]');
      if (add) {
        const p = byId(add.getAttribute('data-add'));
        const qty = parseInt(add.getAttribute('data-qty') || '1', 10);
        const result = cart.add(p.id, qty);
        if (result === 'ok') toast('Đã thêm vào giỏ: ' + p.name, { label: 'Xem giỏ hàng', href: 'cart.html' });
        else if (result === 'limited') toast('Kho chỉ còn ' + p.stock + ' sản phẩm ' + p.name + '. Giỏ hàng đã đặt ở mức tối đa.', { label: 'Xem giỏ hàng', href: 'cart.html' });
        return;
      }
      const w = e.target.closest('[data-wish]');
      if (w) {
        const p = byId(w.getAttribute('data-wish'));
        const on = wish.toggle(p.id);
        toast(on ? 'Đã lưu vào yêu thích: ' + p.name : 'Đã bỏ khỏi yêu thích: ' + p.name, on ? { label: 'Xem danh sách', href: 'wishlist.html' } : null);
        return;
      }
      const c = e.target.closest('[data-compare]');
      if (c) { toggleCompare(c.getAttribute('data-compare')); return; }
      if (e.target.closest('[data-open-drawer]')) { $('#drawer').showModal(); return; }
      const closer = e.target.closest('[data-close-dialog]');
      if (closer) { closer.closest('dialog').close(); return; }

      if (e.target.tagName === 'DIALOG') e.target.close();
    });
  }

  function initNewsletter() {
    const form = $('#newsletter');
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.elements.email;
      const msg = $('#nl-msg');
      const value = input.value.trim();
      if (!isEmail(value)) {
        msg.textContent = 'Nhập email đúng dạng, ví dụ ban@example.com.';
        msg.className = 'ftr__msg is-err';
        input.setAttribute('aria-invalid', 'true');
        input.focus();
        return;
      }
      input.removeAttribute('aria-invalid');
      const list = read('mx_newsletter', []);
      if (!list.includes(value)) { list.push(value); write('mx_newsletter', list); }
      msg.textContent = 'Đã đăng ký nhận tin cho ' + value + '.';
      msg.className = 'ftr__msg is-ok';
      form.reset();
    });
  }

  /* Nút về đầu trang: hiện khi đã kéo xuống khoảng một màn hình, nằm ngay trên nút chat */
  function initToTop() {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'totop';
    btn.hidden = true;
    btn.setAttribute('aria-label', 'Về đầu trang');
    btn.title = 'Về đầu trang';
    btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 19V5M5.5 11.5 12 5l6.5 6.5"/></svg>';
    document.body.appendChild(btn);

    let ticking = false;
    function update() {
      ticking = false;
      btn.hidden = window.scrollY < window.innerHeight;
    }
    window.addEventListener('scroll', () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener('resize', update);
    update();

    btn.addEventListener('click', () => {
      const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' });
      /* Đưa con trỏ bàn phím về đầu trang để bấm Tab tiếp từ trên xuống */
      const main = document.getElementById('main');
      if (main) main.focus({ preventScroll: true });
    });
  }

  function mount() {
    const head = $('#site-header');
    const foot = $('#site-footer');
    document.body.insertAdjacentHTML('afterbegin', buildSprite());
    checkStaticImages();
    if (head) head.outerHTML = headerHtml();
    if (foot) foot.outerHTML = footerHtml();
    initMega();
    initSearch();
    initGlobalClicks();
    initNewsletter();
    initToTop();
    updateBadges();

    const flash = read('mx_flash', '');
    if (flash) { write('mx_flash', ''); toast(flash); }
    document.addEventListener('mx:cart', updateBadges);
    document.addEventListener('mx:wish', () => { updateBadges(); syncWishButtons(); });
    document.addEventListener('mx:compare', () => { updateBadges(); syncCompareButtons(); });

    window.addEventListener('storage', () => { updateBadges(); syncWishButtons(); syncCompareButtons(); });
  }

  Object.assign(MX, {
    $: $, $$: $$, esc: esc, money: money, fmtDate: fmtDate, fmtDateTime: fmtDateTime, numFmt: numFmt,
    plain: plain, lc: lc, nb: nb, param: param, byId: byId, cat: cat, catGroups: catGroups, groupBySlug: groupBySlug, setUrl: setUrl, discount: discount,
    warrantyOf: warrantyOf, byNewest: byNewest, search: search,
    read: read, write: write, cart: cart, wish: wish, orders: orders,
    compare: compare, COMPARE_MAX: COMPARE_MAX, account: account,
    checkVoucher: checkVoucher, totals: totals, summaryHtml: summaryHtml,
    icon: icon, art: art, catArt: catArt, card: card, cards: cards, priceHtml: priceHtml,
    stockInfo: stockInfo, emptyState: emptyState,
    toast: toast, confirm: confirmBox, validate: validate, setFieldError: setFieldError,
    clearErrorsOnInput: clearErrorsOnInput, isEmail: isEmail, isPhone: isPhone,
    countdown: countdown, copyText: copyText
  });

  mount();
})();
