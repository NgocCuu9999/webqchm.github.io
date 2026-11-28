(function () {
  'use strict';

  const { $, $$, esc, money, art, catArt, icon, cat, byNewest } = MX;
  const D = MX.data;

  const SLOTS = [
    { key: 'cpu', need: true }, { key: 'mainboard', need: true }, { key: 'ram', need: true },
    { key: 'vga', need: false }, { key: 'storage', need: true }, { key: 'psu', need: true },
    { key: 'case', need: true }, { key: 'cooler', need: false },
    { key: 'monitor', need: false }, { key: 'keyboard', need: false }, { key: 'mouse', need: false }, { key: 'headset', need: false }
  ];
  const BASE_WATT = 100;

  let build = {};

  function parse(text) {
    const out = {};
    String(text || '').split(',').forEach((pair) => {
      const [slot, id] = pair.split(':');
      const p = MX.byId(id);
      if (p && SLOTS.some((s) => s.key === slot) && p.cat === slot) out[slot] = id;
    });
    return out;
  }
  const serialize = () => SLOTS.filter((s) => build[s.key]).map((s) => s.key + ':' + build[s.key]).join(',');
  function persist() {
    const text = serialize();
    MX.write('mx_build', text);
    MX.setUrl(text ? 'b=' + text : '', false);
  }
  const part = (key) => MX.byId(build[key]);

  function estimateWatt() {
    const cpu = part('cpu');
    const vga = part('vga');
    if (!cpu && !vga) return 0;
    return (cpu ? cpu.watt : 0) + (vga ? vga.watt : 0) + BASE_WATT;
  }
  const recommended = (watt) => Math.ceil(watt * 1.3 / 50) * 50;

  function whyNot(slot, p) {
    const cpu = part('cpu'), mb = part('mainboard'), ram = part('ram');
    if (p.stock < 1) return 'Tạm hết hàng';
    if (slot === 'cpu' && mb && mb.socket !== p.socket) return 'Khác socket với mainboard đã chọn (' + mb.socket + ')';
    if (slot === 'mainboard') {
      if (cpu && cpu.socket !== p.socket) return 'Khác socket với CPU đã chọn (' + cpu.socket + ')';
      if (ram && ram.ddr !== p.ddr) return 'Không dùng được RAM ' + ram.ddr + ' đã chọn';
    }
    if (slot === 'ram' && mb && mb.ddr !== p.ddr) return 'Mainboard đã chọn dùng ' + mb.ddr;
    if (slot === 'psu' && estimateWatt() > p.capacity) return 'Thấp hơn mức tiêu thụ ước tính ' + estimateWatt() + ' W';
    return '';
  }

  function checks() {
    const list = [];
    const bad = {};
    const cpu = part('cpu'), mb = part('mainboard'), ram = part('ram'), vga = part('vga'), psu = part('psu');
    const watt = estimateWatt();

    if (cpu && mb) {
      if (cpu.socket === mb.socket) list.push({ level: 'ok', text: 'CPU và mainboard cùng socket ' + cpu.socket + '.' });
      else { list.push({ level: 'bad', text: 'CPU dùng socket ' + cpu.socket + ' nhưng mainboard là ' + mb.socket + '. Đổi một trong hai để cùng socket.' }); bad.cpu = bad.mainboard = true; }
    }
    if (ram && mb) {
      if (ram.ddr === mb.ddr) list.push({ level: 'ok', text: 'RAM ' + ram.ddr + ' đúng chuẩn của mainboard.' });
      else { list.push({ level: 'bad', text: 'RAM là ' + ram.ddr + ' nhưng mainboard chỉ nhận ' + mb.ddr + '. Đổi RAM hoặc đổi mainboard.' }); bad.ram = true; }
    }
    if (cpu && !vga && cpu.specs['Đồ hoạ tích hợp'] === 'Không') {
      list.push({ level: 'bad', text: cpu.name + ' không có đồ hoạ tích hợp. Thêm card màn hình để máy xuất được hình.' });
      bad.vga = true;
    }
    if (psu && watt) {
      const rec = recommended(watt);
      if (psu.capacity < watt) { list.push({ level: 'bad', text: 'Nguồn ' + psu.capacity + ' W thấp hơn mức tiêu thụ ước tính ' + watt + ' W. Chọn nguồn từ ' + rec + ' W.' }); bad.psu = true; }
      else if (psu.capacity < rec) list.push({ level: 'info', text: 'Nguồn ' + psu.capacity + ' W đủ chạy nhưng dư ít. Nên dùng từ ' + rec + ' W để máy êm và bền hơn.' });
      else list.push({ level: 'ok', text: 'Nguồn ' + psu.capacity + ' W dư công suất cho cấu hình này.' });
    } else if (!psu && watt) {
      list.push({ level: 'info', text: 'Cấu hình cần nguồn từ ' + recommended(watt) + ' W.' });
    }
    const missing = SLOTS.filter((s) => s.need && !build[s.key]).map((s) => MX.lc(cat(s.key).name));
    if (missing.length && Object.keys(build).length) list.push({ level: 'info', text: 'Còn thiếu để thành bộ máy hoàn chỉnh: ' + missing.join(', ') + '.' });
    return { list: list, bad: bad };
  }

  function render(focusSlot) {
    const result = checks();

    $('#slots').innerHTML = SLOTS.map((s) => {
      const c = cat(s.key);
      const p = part(s.key);
      const label = '<p class="slot__label"><b>' + esc(c.name) + '</b>' + (c.silk ? '<code translate="no">' + c.silk + '</code>' : '') + (s.need ? '' : '<span>Không bắt buộc</span>') + '</p>';
      if (!p) {
        return '<li class="slot is-empty' + (result.bad[s.key] ? ' is-bad' : '') + '">' + catArt(s.key, 'slot__art') +
          '<div>' + label + '<p class="slot__empty">Chưa chọn</p></div>' +
          '<div class="slot__acts"><button class="btn btn--board btn--sm" type="button" data-pick="' + s.key + '">' + icon('plus') + 'Chọn ' + esc(c.name) + '</button></div></li>';
      }
      return '<li class="slot' + (result.bad[s.key] ? ' is-bad' : '') + '">' + art(p, 'slot__art') +
        '<div>' + label + '<a class="slot__name" href="product.html?id=' + p.id + '">' + esc(p.name) + '</a><p class="slot__price">' + money(p.price) + '</p></div>' +
        '<div class="slot__acts"><button class="btn btn--line btn--sm" type="button" data-pick="' + s.key + '" aria-label="Đổi ' + esc(c.name) + '">Đổi</button>' +
        '<button class="iconbtn" type="button" data-drop="' + s.key + '" aria-label="Bỏ ' + esc(p.name) + ' khỏi cấu hình">' + icon('x') + '</button></div></li>';
    }).join('');

    const chosen = SLOTS.map((s) => part(s.key)).filter(Boolean);
    const total = chosen.reduce((n, p) => n + p.price, 0);
    $('#build-count').textContent = chosen.length + ' trên ' + SLOTS.length + ' vị trí đã chọn';
    $('#build-total').textContent = money(total);

    const watt = estimateWatt();
    const psu = part('psu');
    const meter = $('#watt-meter');
    $('#watt-text').textContent = watt ? 'Ước tính ' + watt + ' W' + (psu ? ' trên nguồn ' + psu.capacity + ' W' : '') : 'Chọn CPU hoặc card màn hình để ước tính';
    const ratio = watt && psu ? Math.min(100, Math.round(watt / psu.capacity * 100)) : 0;
    meter.className = 'meter' + (psu && watt > psu.capacity ? ' is-bad' : ratio > 77 ? ' is-warn' : '');
    $('i', meter).style.transform = 'scaleX(' + ratio / 100 + ')';

    $('#build-checks').innerHTML = result.list.length
      ? result.list.map((x) => '<li class="is-' + x.level + '">' + icon(x.level === 'ok' ? 'check' : 'info') + '<span>' + esc(x.text) + '</span></li>').join('')
      : '<li class="is-info">' + icon('info') + '<span>Chọn CPU và mainboard trước, web sẽ lọc các linh kiện còn lại cho hợp.</span></li>';

    const hasBad = result.list.some((x) => x.level === 'bad');
    $('#build-add').disabled = !chosen.length;
    $('#build-share').disabled = !chosen.length;
    $('#build-reset').disabled = !chosen.length;
    $('#build-warn').hidden = !hasBad;

    if (focusSlot) {
      const btn = $('[data-pick="' + focusSlot + '"]');
      if (btn) btn.focus();
    }
  }

  const dlg = $('#picker');
  let pickingSlot = '';

  function openPicker(slot) {
    pickingSlot = slot;
    const c = cat(slot);
    $('#picker-title').textContent = 'Chọn ' + c.name;
    const list = D.products.filter((p) => p.cat === slot).map((p) => ({ p: p, why: whyNot(slot, p) }))
      .sort((a, b) => (a.why ? 1 : 0) - (b.why ? 1 : 0) || a.p.price - b.p.price);
    $('#picker-list').innerHTML = list.map((x) => {
      const p = x.p;
      const sub = Object.keys(p.specs).slice(0, 3).map((k) => p.specs[k]).join(', ');
      return '<button class="pick" type="button" data-choose="' + p.id + '"' + (x.why ? ' disabled' : '') + (build[slot] === p.id ? ' aria-current="true"' : '') + '>' +
        art(p, 'pick__art') +
        '<span><span class="pick__name">' + esc(p.name) + '</span><br><span class="pick__sub">' + esc(sub) + '</span>' +
        (x.why ? '<br><span class="pick__why">' + esc(x.why) + '</span>' : '') + '</span>' +
        '<span class="pick__price">' + money(p.price) + '</span></button>';
    }).join('');
    dlg.showModal();
  }

  document.addEventListener('click', (e) => {
    const pick = e.target.closest('[data-pick]');
    if (pick) { openPicker(pick.getAttribute('data-pick')); return; }

    const choose = e.target.closest('[data-choose]');
    if (choose && !choose.disabled) {
      build[pickingSlot] = choose.getAttribute('data-choose');
      dlg.close();
      persist();
      render(pickingSlot);
      return;
    }

    const drop = e.target.closest('[data-drop]');
    if (drop) {
      const slot = drop.getAttribute('data-drop');
      const before = Object.assign({}, build);
      const p = part(slot);
      delete build[slot];
      persist();
      render(slot);
      MX.toast('Đã bỏ khỏi cấu hình: ' + p.name, { label: 'Hoàn tác', fn: () => { build = before; persist(); render(slot); } });
    }
  });

  $('#build-add').addEventListener('click', () => {
    const chosen = SLOTS.map((s) => part(s.key)).filter(Boolean);
    chosen.forEach((p) => MX.cart.add(p.id, 1));
    MX.toast('Đã thêm ' + chosen.length + ' linh kiện vào giỏ hàng.', { label: 'Xem giỏ hàng', href: 'cart.html' });
  });

  $('#build-share').addEventListener('click', async () => {
    const ok = await MX.copyText(location.href);
    MX.toast(ok ? 'Đã sao chép link cấu hình. Gửi link này để người khác mở đúng cấu hình của bạn.' : 'Không sao chép tự động được. Hãy sao chép địa chỉ trên thanh trình duyệt.');
  });

  $('#build-reset').addEventListener('click', () => {
    MX.confirm({
      title: 'Xoá cấu hình đang dựng?',
      text: 'Tất cả linh kiện đã chọn sẽ bị bỏ khỏi cấu hình. Giỏ hàng không bị ảnh hưởng.',
      ok: 'Xoá cấu hình',
      onOk: () => { build = {}; persist(); render(); }
    });
  });

  build = parse(MX.param('b'));
  if (!Object.keys(build).length) build = parse(MX.read('mx_build', ''));
  persist();
  render();
})();
