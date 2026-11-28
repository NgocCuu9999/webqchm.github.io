/* Lucian UX/UI Prompt #403 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#403 */

/* Ô đăng nhập #403. Cần css/login-u403.css.
   U403Login.markup(opts)  -> chuỗi HTML của form
   U403Login.mount(root, { check, onSuccess })
     check(user, pass)  -> Promise<null | { field: 'username' | 'password', message }>
     onSuccess()        -> gọi sau khi nút đã hiện dấu tích
   Nút mắt dùng data-toggle-pass, nên trình xử lý click sẵn có của trang lo việc ẩn/hiện mật khẩu. */
(function () {
  'use strict';

  const EYE = '<svg viewBox="0 0 20 20" aria-hidden="true"><g class="lid"><path d="M2 10s3-5.2 8-5.2S18 10 18 10s-3 5.2-8 5.2S2 10 2 10z"/><circle cx="10" cy="10" r="2.4"/></g><g class="lash"><path d="M3 10.4c2 2.4 4.4 3.4 7 3.4s5-1 7-3.4M6 13l-1 1.6M10 14v1.8M14 13l1 1.6"/></g></svg>';
  const CHECK = '<svg viewBox="0 0 22 22" aria-hidden="true"><path d="M5.5 11.5l4 4L17 7.5"/></svg>';

  function markup(o) {
    return '' +
      '<div class="u403">' +
        '<form class="u403-form" id="' + o.formId + '" novalidate>' +
          '<div class="u403-f">' +
            '<input class="u403-in" id="' + o.userId + '" name="username" type="text" autocomplete="username" spellcheck="false" autocapitalize="none">' +
            '<label for="' + o.userId + '">' + o.userLabel + '</label>' +
          '</div>' +
          '<div class="u403-f u403-pw">' +
            '<input class="u403-in" id="' + o.passId + '" name="password" type="password" autocomplete="current-password">' +
            '<label for="' + o.passId + '">' + o.passLabel + '</label>' +
            '<button type="button" class="u403-eye" data-toggle-pass="' + o.passId + '" aria-label="' + o.eyeLabel + '" aria-pressed="false">' + EYE + '</button>' +
          '</div>' +
          '<p class="u403-msg" id="' + o.formId + '-msg" aria-live="polite"></p>' +
          '<button type="submit" class="u403-go"><span>' + o.submitLabel + '</span><i aria-hidden="true"></i>' + CHECK + '</button>' +
          (o.after || '') +
        '</form>' +
        '<p class="u403-live" role="status"></p>' +
      '</div>';
  }

  function mount(root, opts) {
    const T = Object.assign({ busy: 'Đang kiểm tra', ok: 'Đã đăng nhập' }, opts.text || {});
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const form = root.querySelector('.u403-form');
    const fs = [].slice.call(root.querySelectorAll('.u403-f'));
    const ins = fs.map((f) => f.querySelector('.u403-in'));
    const go = root.querySelector('.u403-go');
    const msg = root.querySelector('.u403-msg');
    const live = root.querySelector('.u403-live');
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));

    function sync() { fs.forEach((f, k) => { f.classList.toggle('is-up', f.classList.contains('is-f') || !!ins[k].value); }); }
    function clearErr(k) {
      if (!fs[k].classList.contains('is-err')) return;
      fs[k].classList.remove('is-err');
      msg.classList.remove('is-on');
      ins[k].removeAttribute('aria-invalid');
      ins[k].removeAttribute('aria-describedby');
    }

    root.addEventListener('pointerdown', (e) => { fs.forEach((f) => { f.classList.toggle('is-f', f.contains(e.target)); }); sync(); });
    ins.forEach((i, k) => {
      i.addEventListener('focus', () => { fs[k].classList.add('is-f'); sync(); });
      i.addEventListener('blur', () => { fs[k].classList.remove('is-f'); sync(); });
      i.addEventListener('input', () => { clearErr(k); sync(); });
      i.addEventListener('change', sync);
    });
    fs.forEach((f) => { f.addEventListener('animationend', () => f.classList.remove('is-shake')); });
    sync();
    setTimeout(sync, 400); // trình duyệt tự điền sau khi trang tải

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (go.classList.contains('is-busy') || go.classList.contains('is-ok')) return;
      fs.forEach((f) => f.classList.remove('is-f'));
      sync();
      go.classList.add('is-busy');
      go.setAttribute('aria-busy', 'true');
      live.textContent = T.busy;

      const user = ins[0].value.trim();
      const pass = ins[1].value;
      const [err] = await Promise.all([opts.check(user, pass), wait(rm ? 200 : 650)]);
      if (!root.isConnected) return;
      go.classList.remove('is-busy');
      go.removeAttribute('aria-busy');

      if (!err) {
        go.classList.add('is-ok');
        live.textContent = T.ok;
        await wait(rm ? 300 : 900);
        opts.onSuccess();
        return;
      }

      const k = err.field === 'password' ? 1 : 0;
      fs.forEach((_, j) => { if (j !== k) clearErr(j); });
      const f = fs[k], inp = ins[k];
      f.classList.remove('is-shake'); void f.offsetWidth; f.classList.add('is-err', 'is-shake');
      inp.setAttribute('aria-invalid', 'true');
      inp.setAttribute('aria-describedby', msg.id);
      msg.textContent = err.message;
      msg.classList.add('is-on');
      live.textContent = '';
      inp.focus({ preventScroll: true });
      if (k === 1) inp.select();
    });
  }

  window.U403Login = { markup: markup, mount: mount };
})();
