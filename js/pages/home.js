(function () {
  'use strict';

  const { $, $$, esc, money, cards, cat, discount, byNewest, catArt, fmtDate, param } = MX;
  const D = MX.data;

  function initSlider() {
    const root = $('#slider');
    if (!root) return;
    const slides = $$('.slide', root);
    const dotsBox = $('.slider__dots', root);
    const toggle = $('[data-slider-toggle]', root);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let index = 0;
    let timer = null;
    let playing = !reduce;
    let hovering = false;

    const dots = slides.map((s, i) => {
      s.setAttribute('aria-label', 'Banner ' + (i + 1) + ' trên ' + slides.length);
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'slider__dot';
      b.setAttribute('aria-label', 'Xem banner ' + (i + 1));
      b.addEventListener('click', () => go(i));
      dotsBox.appendChild(b);
      return b;
    });

    function go(i) {
      index = (i + slides.length) % slides.length;
      slides.forEach((s, n) => s.classList.toggle('is-active', n === index));
      dots.forEach((d, n) => d.setAttribute('aria-current', String(n === index)));
      root.classList.toggle('is-light', slides[index].classList.contains('slide--alu'));
    }
    function run() {
      clearInterval(timer);
      if (playing && !hovering) timer = setInterval(() => go(index + 1), 6000);
    }
    function paintToggle() {
      toggle.setAttribute('aria-label', playing ? 'Tạm dừng tự chuyển banner' : 'Tiếp tục tự chuyển banner');
      $('use', toggle).setAttribute('href', playing ? '#i-pause' : '#i-play');
    }

    toggle.addEventListener('click', () => { playing = !playing; paintToggle(); run(); });
    $('[data-slider-prev]', root).addEventListener('click', () => { go(index - 1); run(); });
    $('[data-slider-next]', root).addEventListener('click', () => { go(index + 1); run(); });
    root.addEventListener('mouseenter', () => { hovering = true; run(); });
    root.addEventListener('mouseleave', () => { hovering = false; run(); });
    root.addEventListener('focusin', () => { hovering = true; run(); });
    root.addEventListener('focusout', () => { hovering = false; run(); });

    go(0);
    paintToggle();
    run();
  }

  function fillBannerNumbers() {
    $$('[data-max-off]').forEach((el) => {
      const cats = el.getAttribute('data-max-off').split(',');
      const max = Math.max(0, ...D.products.filter((p) => cats.includes(p.cat)).map(discount));
      el.textContent = max + '%';
    });
    $$('[data-min-price]').forEach((el) => {
      const list = D.products.filter((p) => p.cat === el.getAttribute('data-min-price') && !p.art);
      if (list.length) el.textContent = money(Math.min(...list.map((p) => p.price)));
    });
  }

  function boardHtml() {
    const hot = (id, label, inner, extra) =>
      '<a class="mb__hot" href="products.html?cat=' + id + (extra || '') + '" data-cat="' + id + '" aria-label="' + esc(label) + '">' + inner + '</a>';

    const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
    const ring = (x, y, w, h, r) => '<rect class="mb__ring" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 4) + '"/>';
    const cap = (x, y, r) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="url(#mbg-cap)"/><circle cx="' + x + '" cy="' + y + '" r="' + (r * 0.55) + '" fill="none" stroke="#7d858b" stroke-width="0.8"/>';
    const choke = (x, y) => '<rect x="' + x + '" y="' + y + '" width="13" height="13" rx="2" fill="#3a3f44" stroke="#565d63" stroke-width="0.8"/><rect x="' + (x + 4) + '" y="' + (y + 4) + '" width="5" height="5" fill="#2a2e32"/>';
    const port = (x, y, w, h, inner) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="2" fill="url(#mbg-steel)" stroke="#e6eaed" stroke-width="0.8"/>' + inner;
    const ramSlot = (x, i) => '<rect x="' + x + '" y="40" width="14" height="190" rx="2" fill="' + (i % 2 ? '#2b3034' : '#1b1e21') + '" stroke="#3d444a" stroke-width="0.8"/>' +
      '<rect x="' + (x + 5.5) + '" y="52" width="3" height="166" fill="#0b0c0d"/>' +
      '<rect x="' + (x + 1) + '" y="34" width="12" height="12" rx="2" fill="#d9dde0"/><rect x="' + (x + 1) + '" y="224" width="12" height="12" rx="2" fill="#d9dde0"/>';

    const svg =
      '<svg class="mb" viewBox="0 0 680 520" role="group" aria-label="Bo mạch chủ. Chọn một vị trí để xem linh kiện lắp vào đó.">' +
        '<defs>' +
          '<linearGradient id="mbg-pcb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1d2125"/><stop offset="1" stop-color="#0e1012"/></linearGradient>' +
          '<linearGradient id="mbg-steel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9edf0"/><stop offset=".5" stop-color="#a9b1b7"/><stop offset="1" stop-color="#d3d8dc"/></linearGradient>' +
          '<linearGradient id="mbg-alu" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5b636a"/><stop offset=".45" stop-color="#9aa3aa"/><stop offset=".55" stop-color="#7c858c"/><stop offset="1" stop-color="#3f454b"/></linearGradient>' +
          '<linearGradient id="mbg-dark" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a4046"/><stop offset=".5" stop-color="#262b2f"/><stop offset="1" stop-color="#16191c"/></linearGradient>' +
          '<radialGradient id="mbg-cap" cx=".35" cy=".35" r=".7"><stop offset="0" stop-color="#e9edf0"/><stop offset="1" stop-color="#6c757c"/></radialGradient>' +
          '<pattern id="mbg-fins" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#4a5258"/><rect width="3" height="6" fill="#8d969d"/></pattern>' +
          '<pattern id="mbg-finsv" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#4a5258"/><rect width="6" height="3" fill="#8d969d"/></pattern>' +
          '<pattern id="mbg-pins" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="#6b5313"/><circle cx="2" cy="2" r="1.1" fill="#f0c75e"/></pattern>' +
          '<pattern id="mbg-atx" width="7" height="7" patternUnits="userSpaceOnUse"><rect width="7" height="7" fill="#151719"/><rect x="1.2" y="1.2" width="4.6" height="4.6" rx="1" fill="#000"/></pattern>' +
          '<pattern id="mbg-hdr" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#111"/><rect x="2" y="2" width="2" height="2" fill="#e9c35a"/></pattern>' +
        '</defs>' +

        '<rect x="4" y="4" width="672" height="512" rx="10" fill="url(#mbg-pcb)"/>' +
        '<g fill="none" stroke="#262c31" stroke-width="1.2">' +
          rep(9, (i) => '<path d="M352 ' + (90 + i * 14) + 'h' + (40 + (i % 3) * 12) + 'l10-10"/>') +
          rep(7, (i) => '<path d="M' + (200 + i * 26) + ' 230v24h' + (i % 2 ? 14 : -10) + '"/>') +
          rep(6, (i) => '<path d="M' + (500 + i * 18) + ' 412v' + (24 + i * 6) + 'h-30"/>') +
          '<path d="M150 400h-70v80M260 455h120l20 20M420 300h70M610 250h50M540 240v40"/>' +
        '</g>' +

        rep(5, (i) => { const pt = [[26, 26], [654, 26], [26, 494], [654, 494], [330, 500]][i]; return '<circle cx="' + pt[0] + '" cy="' + pt[1] + '" r="8" fill="#c9a24a"/><circle cx="' + pt[0] + '" cy="' + pt[1] + '" r="4.5" fill="#0b0c0d"/>'; }) +

        '<text class="mb__brand" x="430" y="268">QCMH B850 GAMING</text>' +
        '<text x="244" y="455" class="mb__silk">PCIEX4</text><text x="250" y="398" class="mb__silk">PCIEX1_1</text>' +

        '<path d="M78 12 H142 V292 H96 L78 274 Z" fill="url(#mbg-dark)" stroke="#4b5258" stroke-width="1"/>' +
        '<path d="M84 30 L84 262" stroke="#dc143c" stroke-width="3"/>' +
        '<rect x="148" y="44" width="34" height="178" rx="4" fill="url(#mbg-fins)" stroke="#2c3135"/>' +
        '<rect x="196" y="22" width="158" height="32" rx="4" fill="url(#mbg-finsv)" stroke="#2c3135"/>' +
        rep(6, (i) => choke(186, 60 + i * 26)) + rep(6, (i) => choke(202 + i * 24, 56)) +
        cap(118, 300, 6) + cap(134, 300, 6) +

        '<rect x="150" y="372" width="96" height="12" rx="2" fill="#1a1d20" stroke="#3d444a"/><rect x="156" y="377" width="84" height="2" fill="#000"/>' +
        '<rect x="150" y="414" width="330" height="14" rx="2" fill="#1a1d20" stroke="#3d444a"/><rect x="158" y="420" width="314" height="2" fill="#000"/>' +
        '<rect x="300" y="478" width="60" height="16" rx="2" fill="url(#mbg-hdr)" stroke="#333"/><rect x="376" y="478" width="60" height="16" rx="2" fill="url(#mbg-hdr)" stroke="#333"/>' +
        '<circle cx="516" cy="452" r="17" fill="url(#mbg-cap)" stroke="#9aa2a8"/>' +
        '<g fill="#e2ad37" stroke="#7a5a10" stroke-width="1"><circle cx="112" cy="436" r="6"/><circle cx="132" cy="436" r="6"/><circle cx="122" cy="454" r="6"/></g>' +

        hot('monitor', cat('monitor').full,
          port(14, 40, 60, 54, '<rect x="22" y="48" width="44" height="14" rx="2" fill="#111"/><rect x="26" y="70" width="36" height="14" rx="2" fill="#111"/>') +
          ring(12, 38, 64, 58) + '<text x="90" y="71">DP_HDMI</text>') +
        hot('keyboard', cat('keyboard').full,
          port(14, 104, 60, 54, '<rect x="22" y="112" width="44" height="14" rx="2" fill="#1f5fd1"/><rect x="22" y="134" width="44" height="14" rx="2" fill="#1f5fd1"/>') +
          ring(12, 102, 64, 58) + '<text x="90" y="135">USB_12</text>') +
        hot('mouse', cat('mouse').full,
          port(14, 168, 60, 54, '<rect x="22" y="176" width="44" height="14" rx="2" fill="#c8102e"/><rect x="22" y="198" width="44" height="14" rx="2" fill="#111"/>') +
          ring(12, 166, 64, 58) + '<text x="90" y="199">USB_34</text>') +
        hot('headset', cat('headset').full,
          port(14, 232, 60, 44, '<circle cx="28" cy="246" r="6" fill="#7bc142"/><circle cx="44" cy="246" r="6" fill="#ec82b4"/><circle cx="60" cy="246" r="6" fill="#4aa8e0"/><circle cx="36" cy="263" r="6" fill="#f08a24"/><circle cx="52" cy="263" r="6" fill="#222"/>') +
          ring(12, 230, 64, 48) + '<text x="90" y="258">AUDIO</text>') +

        hot('cpu', cat('cpu').full,
          '<rect x="196" y="64" width="156" height="156" rx="6" fill="url(#mbg-steel)" stroke="#7b848a"/>' +
          '<rect x="210" y="78" width="128" height="128" rx="3" fill="url(#mbg-pins)"/>' +
          '<rect x="232" y="100" width="84" height="84" rx="4" fill="#15181b" opacity=".92"/><text x="244" y="146" class="mb__silk" style="font-size:10px">SOCKET AM5</text>' +
          '<path d="M354 80 V214" stroke="#d9dde0" stroke-width="4" stroke-linecap="round"/><path d="M354 80 h10" stroke="#d9dde0" stroke-width="4" stroke-linecap="round"/>' +
          ring(192, 60, 166, 164, 8) + '<text x="196" y="238">CPU1</text>') +

        hot('cooler', cat('cooler').full,
          '<rect x="372" y="24" width="48" height="16" rx="2" fill="#e9ecee" stroke="#9aa2a8"/><rect x="378" y="29" width="36" height="6" fill="url(#mbg-hdr)"/>' +
          ring(368, 20, 56, 24) + '<text x="372" y="58">CPU_FAN</text>') +

        hot('ram', cat('ram').full, ramSlot(440, 0) + ramSlot(464, 1) + ramSlot(488, 0) + ramSlot(512, 1) +
          ring(436, 30, 94, 210) + '<text x="440" y="250">DIMM_A2</text>') +

        hot('psu', cat('psu').full,
          '<rect x="572" y="60" width="30" height="150" rx="3" fill="#151719" stroke="#3d444a"/><rect x="577" y="66" width="20" height="138" fill="url(#mbg-atx)"/>' +
          ring(568, 56, 38, 158) + '<text x="556" y="228">ATX_PWR1</text>') +

        hot('storage', 'Ổ cứng SSD M.2',
          '<rect x="196" y="262" width="200" height="34" rx="4" fill="url(#mbg-alu)" stroke="#2c3135"/>' +
          rep(10, (i) => '<path d="M' + (212 + i * 16) + ' 268 l-8 22" stroke="#5c646b" stroke-width="2"/>') +
          '<circle cx="382" cy="279" r="5" fill="url(#mbg-cap)" stroke="#555"/><text x="206" y="283" class="mb__silk" style="fill:#e8ecef">M.2 SHIELD</text>' +
          ring(192, 258, 208, 42) + '<text x="404" y="283">M2_1</text>') +

        hot('vga', cat('vga').full,
          '<rect x="150" y="322" width="330" height="20" rx="3" fill="url(#mbg-steel)" stroke="#7b848a"/><rect x="158" y="329" width="250" height="6" rx="1" fill="#0b0c0d"/><rect x="416" y="329" width="54" height="6" rx="1" fill="#0b0c0d"/>' +
          '<rect x="472" y="318" width="12" height="28" rx="2" fill="#d9dde0"/>' +
          ring(146, 316, 342, 32) + '<text x="150" y="314">PCIEX16_1</text>') +

        hot('mainboard', cat('mainboard').full,
          '<rect x="500" y="296" width="110" height="104" rx="8" fill="url(#mbg-alu)" stroke="#2c3135"/>' +
          '<rect x="512" y="308" width="86" height="80" rx="5" fill="url(#mbg-dark)"/><path d="M512 372 L598 324" stroke="#dc143c" stroke-width="4"/>' +
          '<text x="531" y="354" class="mb__brand" style="font-size:15px">QCMH</text>' +
          ring(496, 292, 118, 112, 10) + '<text x="500" y="418">PCH</text>') +

        hot('storage', 'Ổ cứng HDD cổng SATA',
          '<rect x="626" y="300" width="36" height="100" rx="3" fill="#15181b" stroke="#3d444a"/>' +
          rep(4, (i) => '<path d="M632 ' + (308 + i * 22) + 'h24v16h-24zM632 ' + (314 + i * 22) + 'h6" fill="#000" stroke="#4b5258" stroke-width="0.8"/>') +
          ring(622, 296, 44, 108) + '<text x="616" y="292">SATA6G</text>', '&amp;q=hdd') +

        hot('case', cat('case').full,
          '<rect x="560" y="476" width="76" height="20" rx="2" fill="#111" stroke="#3d444a"/><rect x="566" y="480" width="64" height="12" fill="url(#mbg-hdr)"/>' +
          ring(556, 472, 84, 28) + '<text x="560" y="468">F_PANEL</text>') +
      '</svg>';

    const onBoard = D.categories.filter((c) => c.silk);
    const offBoard = D.categories.filter((c) => !c.silk);
    const count = (id) => D.products.filter((p) => p.cat === id).length;

    const list = '<div><ul class="boardlist">' + onBoard.map((c) =>
      '<li><a href="products.html?cat=' + c.id + '" data-cat="' + c.id + '"><code translate="no">' + c.silk + '</code><span>' + esc(c.name) + '</span><i>' + count(c.id) + '<b class="sr"> sản phẩm</b></i></a></li>').join('') +
      '</ul><p class="boardmap__extra">Không cắm vào bo mạch: ' +
      offBoard.map((c) => '<a class="link" href="products.html?cat=' + c.id + '">' + esc(MX.lc(c.name)) + '</a>').join(', ') + '.</p></div>';

    return svg + list;
  }

  function initBoard() {
    const root = $('#boardmap');
    if (!root) return;
    root.innerHTML = boardHtml();

    function light(id, on) {
      $$('[data-cat="' + id + '"]', root).forEach((el) => el.classList.toggle('is-on', on));
    }
    $$('[data-cat]', root).forEach((el) => {
      const id = el.getAttribute('data-cat');
      el.addEventListener('mouseenter', () => light(id, true));
      el.addEventListener('mouseleave', () => light(id, false));
      el.addEventListener('focus', () => light(id, true));
      el.addEventListener('blur', () => light(id, false));
    });
  }

  function initNewTabs() {
    const tabsBox = $('#new-tabs');
    const panel = $('#new-panel');
    if (!tabsBox) return;
    let current = cat(param('moi')) ? param('moi') : D.categories[0].id;

    tabsBox.innerHTML = D.categories.map((c) =>
      '<button class="tab" type="button" role="tab" id="tab-' + c.id + '" data-tab="' + c.id + '" aria-controls="new-panel">' + esc(c.name) + '</button>').join('');

    function show(id, focusTab, writeUrl) {
      current = id;
      const c = cat(id);
      $$('.tab', tabsBox).forEach((t) => {
        const on = t.getAttribute('data-tab') === id;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        if (on && focusTab) t.focus();
      });
      const list = D.products.filter((p) => p.cat === id).sort(byNewest).slice(0, 5);
      panel.setAttribute('aria-labelledby', 'tab-' + id);
      panel.innerHTML = '<div class="tray">' + cards(list) + '</div>' +
        '<p class="tabpanel__more"><a class="link" href="products.html?cat=' + id + '">Xem tất cả ' + D.products.filter((p) => p.cat === id).length + ' sản phẩm ' + esc(c.name) + '</a></p>';

      if (writeUrl) MX.setUrl('moi=' + id, false);
    }

    tabsBox.addEventListener('click', (e) => {
      const t = e.target.closest('[data-tab]');
      if (t) show(t.getAttribute('data-tab'), false, true);
    });

    tabsBox.addEventListener('keydown', (e) => {
      const ids = D.categories.map((c) => c.id);
      let i = ids.indexOf(current);
      if (e.key === 'ArrowRight') i = (i + 1) % ids.length;
      else if (e.key === 'ArrowLeft') i = (i - 1 + ids.length) % ids.length;
      else if (e.key === 'Home') i = 0;
      else if (e.key === 'End') i = ids.length - 1;
      else return;
      e.preventDefault();
      show(ids[i], true, true);
    });

    show(current);
  }

  function initLists() {
    const flash = D.products.filter((p) => p.flash && p.stock > 0);
    $('#flash-list').innerHTML = cards(flash);
    MX.countdown($('#flash-timer'));

    const deals = D.products.filter((p) => discount(p) > 0 && p.stock > 0)
      .sort((a, b) => discount(b) - discount(a)).slice(0, 10);
    $('#deal-list').innerHTML = cards(deals);

    const setup = D.products.filter((p) => p.cat === 'desk' || p.cat === 'chair')
      .sort((a, b) => discount(b) - discount(a) || byNewest(a, b)).slice(0, 8);
    $('#setup-list').innerHTML = cards(setup);

    const brandCount = {};
    D.products.forEach((p) => { brandCount[p.brand] = (brandCount[p.brand] || 0) + 1; });
    const brands = Object.keys(brandCount).sort((a, b) => brandCount[b] - brandCount[a] || a.localeCompare(b, 'vi')).slice(0, 16);
    $('#brand-list').innerHTML = brands.map((b) =>
      '<a href="products.html?brand=' + encodeURIComponent(b) + '">' + esc(b) + '</a>').join('');

    $('#teasers').innerHTML = D.guides.slice(0, 3).map((g) =>
      '<article class="teaser">' + catArt(g.cat, 'teaser__art') +
        '<div><h3><a href="news.html#' + g.id + '">' + esc(g.title) + '</a></h3>' +
        '<time datetime="' + g.date + '">' + fmtDate(g.date) + '</time>' +
        '<p>' + esc(g.summary) + '</p></div>' +
      '</article>').join('');
  }

  fillBannerNumbers();
  initSlider();
  initBoard();
  initNewTabs();
  initLists();
})();
