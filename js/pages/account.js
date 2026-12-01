(function () {
  'use strict';

  const { $, $$, esc, icon, param, fmtDate, lc } = MX;
  const D = MX.data;
  const root = $('#account-root');
  const title = $('#acc-title');
  const lead = $('#acc-lead');
  const MIN_PASS = 8;

  const nextRaw = param('next') || '';
  const next = /^[a-z-]+\.html$/.test(nextRaw) ? nextRaw : '';

  const cleanPhone = (v) => v.replace(/[\s.\-]/g, '').replace(/^\+84/, '0');
  const saveUsers = (list) => MX.write('mx_users', list);

  function randomSalt() {
    if (window.crypto && crypto.getRandomValues) {
      return Array.from(crypto.getRandomValues(new Uint8Array(12))).map((b) => b.toString(16).padStart(2, '0')).join('');
    }
    return Math.random().toString(36).slice(2) + Date.now().toString(36);
  }
  async function hashPass(pass, salt) {
    const text = salt + ':' + pass;
    if (window.crypto && crypto.subtle && window.TextEncoder) {
      try {
        const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
        return 'sha256:' + Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
      } catch (e) {  }
    }

    let h = 5381;
    for (let i = 0; i < text.length; i++) h = ((h << 5) + h + text.charCodeAt(i)) >>> 0;
    return 'djb2:' + h.toString(16);
  }

  function field(o) {
    const input = '<input id="' + o.id + '" name="' + o.name + '" type="' + (o.type || 'text') + '" autocomplete="' + o.auto + '"' +
      (o.attrs ? ' ' + o.attrs : '') + ' aria-describedby="err-' + o.id + '">';
    return '' +
      '<div class="field' + (o.span ? ' span-2' : '') + '">' +
        '<label for="' + o.id + '">' + o.label + (o.hint ? ' <span class="hint">' + o.hint + '</span>' : '') + '</label>' +
        (o.type === 'password'
          ? '<div class="pass">' + input + '<button class="iconbtn pass__toggle" type="button" data-toggle-pass="' + o.id + '" aria-pressed="false" aria-label="Hiện ' + lc(o.label) + '">' + icon('eye') + '</button></div>'
          : input) +
        '<p class="field__err" id="err-' + o.id + '" data-err="' + o.name + '"></p>' +
      '</div>';
  }

  function busy(btn, text) {
    const originalLabel = Array.from(btn.childNodes);
    btn.disabled = true;
    btn.textContent = text;
    return () => { btn.disabled = false; btn.replaceChildren(...originalLabel); };
  }

  root.addEventListener('click', (e) => {
    const t = e.target.closest('[data-toggle-pass]');
    if (!t) return;
    const input = $('#' + t.getAttribute('data-toggle-pass'));
    const show = input.type === 'password';
    input.type = show ? 'text' : 'password';
    t.setAttribute('aria-pressed', String(show));
  });

  let dirty = false;
  window.addEventListener('beforeunload', (e) => {
    if (dirty) { e.preventDefault(); e.returnValue = ''; }
  });

  const rules = {
    name: (v) => (v.length < 2 ? 'Nhập họ và tên, ít nhất 2 ký tự.' : ''),
    phone: (v) => (!MX.isPhone(v) ? 'Nhập số điện thoại 10 số, bắt đầu bằng 0. Ví dụ 0912 345 678.' : ''),
    email: (v) => (!MX.isEmail(v) ? 'Nhập email đúng dạng, ví dụ ban@example.com.' : ''),
    newPass: (raw) => (raw.length < MIN_PASS ? 'Mật khẩu cần ít nhất ' + MIN_PASS + ' ký tự. Thêm ' + (MIN_PASS - raw.length) + ' ký tự nữa.' : '')
  };

  function taken(key, value, exceptId) {
    return MX.account.users().some((u) => u.id !== exceptId && u[key] === value);
  }

  const TABS = [
    { id: 'dang-nhap', label: 'Đăng nhập', lead: 'Đăng nhập để trang thanh toán điền sẵn thông tin nhận hàng của bạn.' },
    { id: 'dang-ky', label: 'Đăng ký', lead: 'Tạo tài khoản trong 1 phút. Chỉ cần họ tên, số điện thoại, email và mật khẩu.' }
  ];

  function renderAuth() {
    root.innerHTML =
      '<div class="auth">' +
        '<section class="box" aria-label="Đăng nhập hoặc đăng ký">' +
          '<div class="tabs" role="tablist" aria-label="Chọn đăng nhập hoặc đăng ký">' +
            TABS.map((t) => '<button class="tab" type="button" role="tab" id="tab-' + t.id + '" data-tab="' + t.id + '" aria-controls="panel-' + t.id + '">' + t.label + '</button>').join('') +
          '</div>' +

          '<div class="box__body" role="tabpanel" id="panel-dang-nhap" aria-labelledby="tab-dang-nhap">' +
            U403Login.markup({
              formId: 'login-form', userId: 'li-user', passId: 'li-pass',
              userLabel: 'Email hoặc số điện thoại', passLabel: 'Mật khẩu', eyeLabel: 'Hiện mật khẩu', submitLabel: 'Đăng nhập',
              after: '<details class="hint mt-l"><summary>Quên mật khẩu?</summary><p>Đây là tài khoản mẫu lưu trên trình duyệt này, nên không gửi được email khôi phục. Hãy đăng ký tài khoản mới bằng email và số điện thoại khác.</p></details>'
            }) +
          '</div>' +

          '<div class="box__body" role="tabpanel" id="panel-dang-ky" aria-labelledby="tab-dang-ky" hidden>' +
            '<form class="form-grid form-grid--2" id="register-form" novalidate>' +
              field({ id: 'rg-name', name: 'name', label: 'Họ và tên', auto: 'name', span: true, attrs: 'placeholder="Ví dụ: Nguyễn Văn An…"' }) +
              field({ id: 'rg-phone', name: 'phone', label: 'Số điện thoại', type: 'tel', auto: 'tel', attrs: 'inputmode="tel" placeholder="Ví dụ: 0912 345 678…"' }) +
              field({ id: 'rg-email', name: 'email', label: 'Email', type: 'email', auto: 'email', attrs: 'inputmode="email" spellcheck="false" placeholder="ban@example.com…"' }) +
              field({ id: 'rg-pass', name: 'password', label: 'Mật khẩu', hint: '(ít nhất ' + MIN_PASS + ' ký tự)', type: 'password', auto: 'new-password' }) +
              field({ id: 'rg-pass2', name: 'password2', label: 'Nhập lại mật khẩu', type: 'password', auto: 'new-password' }) +
              '<div class="form-acts span-2"><button class="btn btn--gold btn--lg" type="submit">Tạo tài khoản</button></div>' +
            '</form>' +
          '</div>' +
        '</section>' +

        '<aside class="auth__why" aria-labelledby="why-title">' +
          '<h2 id="why-title">Có tài khoản để làm gì?</h2>' +
          '<ul>' +
            '<li>' + icon('check') + '<span>Trang thanh toán điền sẵn họ tên, số điện thoại và địa chỉ nhận hàng.</span></li>' +
            '<li>' + icon('check') + '<span>Xem nhanh đơn hàng, sản phẩm yêu thích và bảng so sánh ở một chỗ.</span></li>' +
            '<li>' + icon('check') + '<span>Tra thời hạn bảo hành của từng món đã mua.</span></li>' +
          '</ul>' +
          '<p class="mt-l">Tài khoản mẫu: thông tin chỉ lưu trên trình duyệt này, không gửi đi đâu. Đừng dùng mật khẩu thật của bạn.</p>' +
        '</aside>' +
      '</div>';

    function showTab(id, focus) {
      if (!TABS.some((t) => t.id === id)) id = TABS[0].id;
      TABS.forEach((t) => {
        const on = t.id === id;
        const tab = $('#tab-' + t.id);
        tab.setAttribute('aria-selected', String(on));
        tab.tabIndex = on ? 0 : -1;
        $('#panel-' + t.id).hidden = !on;
        if (on) {
          title.textContent = t.label;
          lead.textContent = t.lead;
          document.title = t.label + ' – QCMH';
          if (focus) tab.focus();
        }
      });
      const parts = [];
      if (id !== TABS[0].id) parts.push('tab=' + id);
      if (next) parts.push('next=' + next);
      MX.setUrl(parts.join('&'), false);
      return id;
    }
    let current = showTab(param('tab') || TABS[0].id);
    const tablist = $('.tabs', root);
    tablist.addEventListener('click', (e) => {
      const t = e.target.closest('[data-tab]');
      if (t) current = showTab(t.getAttribute('data-tab'));
    });
    tablist.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      current = showTab(current === TABS[0].id ? TABS[1].id : TABS[0].id, true);
    });

    let loggedIn = null;
    U403Login.mount($('.u403', root), {
      text: { busy: 'Đang đăng nhập…', ok: 'Đã đăng nhập' },
      check: async (id, pass) => {
        if (!MX.isEmail(id) && !MX.isPhone(id)) return { field: 'username', message: 'Nhập email hoặc số điện thoại bạn đã đăng ký. Ví dụ ban@example.com hoặc 0912 345 678.' };
        if (!pass) return { field: 'password', message: 'Nhập mật khẩu của bạn.' };
        const user = MX.account.users().find((u) => (id.includes('@') ? u.email === id.toLowerCase() : u.phone === cleanPhone(id)));
        const good = user && (await hashPass(pass, user.salt)) === user.pass;
        if (!good) return { field: 'password', message: 'Email, số điện thoại hoặc mật khẩu chưa đúng. Kiểm tra lại, hoặc chuyển sang Đăng ký nếu bạn chưa có tài khoản.' };
        loggedIn = user;
        return null;
      },
      onSuccess: () => {
        MX.write('mx_session', loggedIn.id);
        MX.write('mx_flash', 'Đã đăng nhập. Chào ' + MX.account.shortName(loggedIn) + '.');
        dirty = false;
        location.href = next || 'account.html';
      }
    });

    const reg = $('#register-form');
    MX.clearErrorsOnInput(reg);
    reg.addEventListener('input', () => { dirty = true; });
    reg.addEventListener('submit', async (e) => {
      e.preventDefault();
      const f = reg.elements;
      const ok = MX.validate(reg, {
        name: rules.name,
        phone: (v) => rules.phone(v) || (taken('phone', cleanPhone(v)) ? 'Số điện thoại này đã có tài khoản. Chuyển sang Đăng nhập, hoặc dùng số khác.' : ''),
        email: (v) => rules.email(v) || (taken('email', v.toLowerCase()) ? 'Email này đã có tài khoản. Chuyển sang Đăng nhập, hoặc dùng email khác.' : ''),
        password: () => rules.newPass(f.password.value),
        password2: () => (f.password2.value !== f.password.value ? 'Hai lần nhập mật khẩu chưa giống nhau. Nhập lại cho khớp.' : '')
      });
      if (!ok) return;
      busy($('button[type=submit]', reg), 'Đang tạo tài khoản…');
      const salt = randomSalt();
      const user = {
        id: 'u' + Date.now().toString(36),
        name: f.name.value.trim(),
        phone: cleanPhone(f.phone.value.trim()),
        email: f.email.value.trim().toLowerCase(),
        province: '',
        address: '',
        salt: salt,
        pass: await hashPass(f.password.value, salt),
        created: new Date().toISOString()
      };
      saveUsers(MX.account.users().concat(user));
      MX.write('mx_session', user.id);
      MX.write('mx_flash', 'Đã tạo tài khoản. Chào ' + MX.account.shortName(user) + '.');
      dirty = false;
      location.href = next || 'account.html';
    });
  }

  function renderProfile(me) {
    title.textContent = 'Tài khoản của bạn';
    lead.textContent = 'Chào ' + MX.account.shortName(me) + '. Sửa thông tin nhận hàng ở đây, trang thanh toán sẽ tự điền theo.';
    document.title = 'Tài khoản của bạn – QCMH';

    const link = (href, ic, label, n) => '<li><a href="' + href + '">' + icon(ic) + '<span>' + label + '</span>' + (n == null ? '' : '<b>' + n + '</b>') + '</a></li>';

    root.innerHTML =
      '<div class="acc">' +
        '<div class="stack">' +
          '<section class="box" aria-labelledby="acc-info"><div class="box__body">' +
            '<h2 class="legend" id="acc-info">Thông tin nhận hàng</h2>' +
            '<form class="form-grid form-grid--2" id="profile-form" novalidate>' +
              field({ id: 'pf-name', name: 'name', label: 'Họ và tên', auto: 'name' }) +
              field({ id: 'pf-phone', name: 'phone', label: 'Số điện thoại', type: 'tel', auto: 'tel', attrs: 'inputmode="tel"' }) +
              field({ id: 'pf-email', name: 'email', label: 'Email', type: 'email', auto: 'email', attrs: 'inputmode="email" spellcheck="false"' }) +
              '<div class="field"><label for="pf-province">Tỉnh, thành phố <span class="hint">(không bắt buộc)</span></label>' +
                '<select id="pf-province" name="province" autocomplete="address-level1"><option value="">Chọn tỉnh, thành phố</option>' +
                D.provinces.map((x) => '<option>' + esc(x) + '</option>').join('') + '</select></div>' +
              field({ id: 'pf-address', name: 'address', label: 'Địa chỉ nhận hàng', hint: '(không bắt buộc)', auto: 'street-address', span: true, attrs: 'placeholder="Số nhà, tên đường, phường hoặc xã…"' }) +
              '<div class="form-acts span-2"><button class="btn btn--gold" type="submit">Lưu thông tin</button></div>' +
            '</form>' +
          '</div></section>' +

          '<section class="box" aria-labelledby="acc-pass"><div class="box__body">' +
            '<h2 class="legend" id="acc-pass">Đổi mật khẩu</h2>' +
            '<form class="form-grid form-grid--2" id="pass-form" novalidate>' +
              field({ id: 'pw-old', name: 'current', label: 'Mật khẩu hiện tại', type: 'password', auto: 'current-password' }) +
              field({ id: 'pw-new', name: 'password', label: 'Mật khẩu mới', hint: '(ít nhất ' + MIN_PASS + ' ký tự)', type: 'password', auto: 'new-password' }) +
              '<div class="form-acts span-2"><button class="btn btn--line" type="submit">Đổi mật khẩu</button></div>' +
            '</form>' +
          '</div></section>' +
        '</div>' +

        '<aside class="stack" aria-label="Lối tắt và phiên đăng nhập">' +
          '<section class="box" aria-labelledby="acc-yours">' +
            '<div class="box__head"><h2 id="acc-yours">Của bạn trên trình duyệt này</h2></div>' +
            '<ul class="acc__links">' +
              link('orders.html', 'box', 'Đơn hàng', MX.orders.mine(me).length) +
              link('wishlist.html', 'heart', 'Sản phẩm yêu thích', MX.wish.list().length) +
              link('compare.html', 'swap', 'Bảng so sánh', MX.compare.list().length) +
              link('warranty.html#tra-cuu', 'shield', 'Tra cứu bảo hành') +
            '</ul>' +
          '</section>' +
          '<section class="box" aria-labelledby="acc-session"><div class="box__body">' +
            '<h2 class="legend" id="acc-session">Phiên đăng nhập</h2>' +
            '<p class="acc__who">Đang đăng nhập bằng <b translate="no">' + esc(me.email) + '</b></p>' +
            '<p class="hint">Tạo tài khoản ngày ' + fmtDate(me.created) + '. Tài khoản mẫu, chỉ lưu trên trình duyệt này.</p>' +
            '<div class="form-acts">' +
              '<button class="btn btn--board" type="button" id="logout">' + icon('logout') + 'Đăng xuất</button>' +
              '<button class="btn btn--line" type="button" id="delete-account">Xoá tài khoản</button>' +
            '</div>' +
          '</div></section>' +
        '</aside>' +
      '</div>';

    const pf = $('#profile-form');
    ['name', 'phone', 'email', 'province', 'address'].forEach((k) => { pf.elements[k].value = me[k] || ''; });
    MX.clearErrorsOnInput(pf);
    pf.addEventListener('input', () => { dirty = true; });
    pf.addEventListener('submit', (e) => {
      e.preventDefault();
      const f = pf.elements;
      const ok = MX.validate(pf, {
        name: rules.name,
        phone: (v) => rules.phone(v) || (taken('phone', cleanPhone(v), me.id) ? 'Số điện thoại này thuộc về một tài khoản khác. Dùng số khác.' : ''),
        email: (v) => rules.email(v) || (taken('email', v.toLowerCase(), me.id) ? 'Email này thuộc về một tài khoản khác. Dùng email khác.' : '')
      });
      if (!ok) return;
      const users = MX.account.users();
      const u = users.find((x) => x.id === me.id);
      u.name = f.name.value.trim();
      u.phone = cleanPhone(f.phone.value.trim());
      u.email = f.email.value.trim().toLowerCase();
      u.province = f.province.value;
      u.address = f.address.value.trim();
      saveUsers(users);
      me = u;
      dirty = false;

      $$('.act--user span').forEach((s) => { s.textContent = MX.account.shortName(u); });
      $('.acc__who b').textContent = u.email;
      MX.toast('Đã lưu thông tin nhận hàng.');
    });

    const pw = $('#pass-form');
    MX.clearErrorsOnInput(pw);
    pw.addEventListener('submit', async (e) => {
      e.preventDefault();
      const f = pw.elements;
      const ok = MX.validate(pw, {
        current: () => (!f.current.value ? 'Nhập mật khẩu hiện tại để xác nhận.' : ''),
        password: () => rules.newPass(f.password.value) || (f.password.value === f.current.value ? 'Mật khẩu mới đang trùng mật khẩu hiện tại. Chọn mật khẩu khác.' : '')
      });
      if (!ok) return;
      const release = busy($('button[type=submit]', pw), 'Đang đổi mật khẩu…');
      const users = MX.account.users();
      const u = users.find((x) => x.id === me.id);
      if ((await hashPass(f.current.value, u.salt)) !== u.pass) {
        release();
        MX.setFieldError(pw, 'current', 'Mật khẩu hiện tại chưa đúng. Kiểm tra lại rồi nhập lần nữa.').focus();
        return;
      }
      u.salt = randomSalt();
      u.pass = await hashPass(f.password.value, u.salt);
      saveUsers(users);
      release();
      pw.reset();
      $$('[data-toggle-pass]', pw).forEach((b) => { b.setAttribute('aria-pressed', 'false'); $('#' + b.getAttribute('data-toggle-pass')).type = 'password'; });
      MX.toast('Đã đổi mật khẩu.');
    });

    $('#logout').addEventListener('click', () => {
      MX.write('mx_session', '');
      MX.write('mx_flash', 'Đã đăng xuất.');
      dirty = false;
      location.href = 'account.html';
    });
    $('#delete-account').addEventListener('click', () => {
      MX.confirm({
        title: 'Xoá tài khoản này?',
        text: 'Thông tin đăng nhập và địa chỉ nhận hàng sẽ bị xoá khỏi trình duyệt này và không lấy lại được. Đơn hàng và danh sách yêu thích vẫn được giữ.',
        ok: 'Xoá tài khoản',
        onOk: () => {
          saveUsers(MX.account.users().filter((x) => x.id !== me.id));
          MX.write('mx_session', '');
          MX.write('mx_flash', 'Đã xoá tài khoản.');
          dirty = false;
          location.href = 'account.html';
        }
      });
    });
  }

  const me = MX.account.current();
  if (me) renderProfile(me); else renderAuth();
})();
