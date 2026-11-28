/* Lucian UX/UI Prompt #215 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#215 */

/* Chat hỗ trợ góc phải dưới. Cần css/support-chat-u215.css, js/data.js và js/app.js.
   Nội dung có sẵn 4 ngôn ngữ của trang (vi, en, ja, zh-Hans) và đổi theo <html lang>,
   do bộ chọn ngôn ngữ đặt. Khối này có translate="no" nên i18n.js không dịch chồng lên. */
(function () {
  'use strict';
  if (!window.MX || !MX.data || document.querySelector('.u215')) return;

  const S = MX.data.store;
  const HOURS = (/\d{1,2}:\d{2}\s*–\s*\d{1,2}:\d{2}/.exec(S.hours) || [S.hours])[0];
  const INSTALLMENT_FROM = 3000000; // theo trang Bảo hành › Giao hàng và thanh toán

  // Đội hỗ trợ hiển thị ở đầu khung chat. Người đầu tiên vào trả lời khi khách chọn "Gặp nhân viên".
  const TEAM = [
    { name: 'Linh', bg: '#F5C76B' },
    { name: 'Huy', bg: '#9ED9C0' },
    { name: 'Mai', bg: '#F4A3B4' }
  ];
  const AGENT = TEAM[0].name;

  const LINKS = {
    ship: 'warranty.html#van-chuyen',
    warranty: 'warranty.html#doi-tra',
    build: 'build-pc.html',
    pay: 'warranty.html#van-chuyen',
    other: 'contact.html'
  };

  const TEXT = {
    vi: {
      open: 'Mở chat hỗ trợ', close: 'Đóng chat hỗ trợ', dialog: 'Chat hỗ trợ QCMH',
      title: 'QCMH có thể giúp gì cho bạn?', sub: 'Đang trực ' + HOURS,
      hello: 'Chào bạn! Chọn một câu hỏi bên dưới hoặc nhắn cho QCMH 👋',
      input: 'Tin nhắn', placeholder: 'Nhập tin nhắn…',
      chips: { ship: 'Phí giao hàng bao nhiêu?', warranty: 'Đổi trả, bảo hành thế nào?', build: 'Linh kiện có tương thích không?', pay: 'Có trả góp không?', person: 'Gặp nhân viên tư vấn' },
      ans: {
        ship: (m) => 'Giao tiêu chuẩn ' + m(S.shipFee) + ', miễn phí cho đơn từ ' + m(S.freeShipFrom) + '. Nội thành nhận trong ngày, tỉnh thành khác 2 – 4 ngày làm việc. Giao hoả tốc 2 – 4 giờ tại TP. Hồ Chí Minh và Hà Nội, phí ' + m(S.expressFee) + '.',
        warranty: () => 'Sản phẩm lỗi do nhà sản xuất được đổi mới trong 7 ngày, không mất phí. Sau đó, mang tới showroom hoặc gửi chuyển phát; kỹ thuật viên kiểm tra trong 1 – 2 ngày làm việc.',
        build: () => 'Dùng trang Build PC: chọn từng linh kiện, web tự kiểm tra socket CPU, chuẩn RAM và công suất nguồn.',
        pay: (m) => 'Có. Trả góp 0% qua thẻ tín dụng cho đơn từ ' + m(INSTALLMENT_FROM) + '. Bạn cũng có thể trả tiền khi nhận hàng hoặc chuyển khoản.',
        other: () => 'Cảm ơn bạn! Nhân viên QCMH sẽ trả lời trong giờ làm việc (' + HOURS + '). Cần gấp, gọi hotline ' + S.hotline + '.'
      },
      cards: {
        ship: ['Giao hàng và thanh toán', 'Chính sách · Bảo hành'], warranty: ['Đổi trả trong 7 ngày', 'Điều kiện, quy trình, tra cứu'],
        build: ['Build PC', 'Tự dựng cấu hình máy'], pay: ['Hình thức thanh toán', 'Chính sách · Bảo hành'], other: ['Liên hệ QCMH', 'Gửi tin nhắn, xem showroom']
      },
      joined: AGENT + ' đã tham gia cuộc trò chuyện',
      agent: 'Chào bạn, mình là ' + AGENT + ' ở QCMH. Bạn cần tư vấn gì ạ? Cần gấp thì gọi hotline ' + S.hotline + ' nhé.'
    },
    en: {
      open: 'Open support chat', close: 'Close support chat', dialog: 'QCMH support chat',
      title: 'How can QCMH help?', sub: 'Online ' + HOURS,
      hello: 'Hi there! Pick a question below or send us a message 👋',
      input: 'Message', placeholder: 'Type a message…',
      chips: { ship: 'How much is delivery?', warranty: 'Returns and warranty?', build: 'Will my parts be compatible?', pay: 'Can I pay in instalments?', person: 'Talk to a person' },
      ans: {
        ship: (m) => 'Standard delivery is ' + m(S.shipFee) + ', free on orders from ' + m(S.freeShipFrom) + '. Same day in the city, 2 – 4 working days elsewhere. Express delivery takes 2 – 4 hours in Ho Chi Minh City and Hanoi for ' + m(S.expressFee) + '.',
        warranty: () => 'Products with a manufacturing fault are replaced free within 7 days. After that, bring it to a showroom or send it by courier; a technician checks it within 1 – 2 working days.',
        build: () => 'Use the PC Builder: pick each part and the site checks the CPU socket, memory standard and power supply wattage for you.',
        pay: (m) => 'Yes. 0% instalments by credit card on orders from ' + m(INSTALLMENT_FROM) + '. You can also pay on delivery or by bank transfer.',
        other: () => 'Thanks! A QCMH team member will reply during opening hours (' + HOURS + '). For anything urgent, call ' + S.hotline + '.'
      },
      cards: {
        ship: ['Delivery and payment', 'Policy · Warranty'], warranty: ['7-day returns', 'Conditions, process, lookup'],
        build: ['PC Builder', 'Build your own setup'], pay: ['Payment options', 'Policy · Warranty'], other: ['Contact QCMH', 'Send a message, find a showroom']
      },
      joined: AGENT + ' joined the chat',
      agent: 'Hi, I’m ' + AGENT + ' from QCMH. What can I help you with? If it’s urgent, call ' + S.hotline + '.'
    },
    ja: {
      open: 'サポートチャットを開く', close: 'サポートチャットを閉じる', dialog: 'QCMH サポートチャット',
      title: 'QCMH がお手伝いします', sub: '対応時間 ' + HOURS,
      hello: 'こんにちは！下の質問を選ぶか、メッセージを送ってください 👋',
      input: 'メッセージ', placeholder: 'メッセージを入力…',
      chips: { ship: '送料はいくら？', warranty: '返品・保証について', build: 'パーツの互換性は？', pay: '分割払いはできる？', person: 'スタッフと話す' },
      ans: {
        ship: (m) => '通常配送は ' + m(S.shipFee) + '、' + m(S.freeShipFrom) + ' 以上のご注文で無料です。市内は当日、その他の地域は 2 – 4 営業日。ホーチミン市とハノイでは 2 – 4 時間の特急配送（' + m(S.expressFee) + '）もご利用いただけます。',
        warranty: () => 'メーカー起因の不良品は 7 日以内なら無料で新品交換します。それ以降はショールームへお持ちいただくか配送でお送りください。技術者が 1 – 2 営業日で確認します。',
        build: () => 'PC構成ツールをご利用ください。パーツを選ぶと、CPUソケット、メモリ規格、電源容量を自動で確認します。',
        pay: (m) => 'はい。' + m(INSTALLMENT_FROM) + ' 以上のご注文はクレジットカードで 0% 分割払いが可能です。代金引換や銀行振込もご利用いただけます。',
        other: () => 'ありがとうございます！営業時間内（' + HOURS + '）にスタッフが返信します。お急ぎの場合は ' + S.hotline + ' までお電話ください。'
      },
      cards: {
        ship: ['配送とお支払い', 'ポリシー · 保証'], warranty: ['7 日間の返品', '条件、手順、保証確認'],
        build: ['PC構成ツール', '自分で構成を組む'], pay: ['お支払い方法', 'ポリシー · 保証'], other: ['QCMH へのお問い合わせ', 'メッセージ送信、ショールーム']
      },
      joined: AGENT + ' がチャットに参加しました',
      agent: 'こんにちは、QCMH の ' + AGENT + ' です。ご用件をお聞かせください。お急ぎの場合は ' + S.hotline + ' までお電話ください。'
    },
    'zh-Hans': {
      open: '打开客服聊天', close: '关闭客服聊天', dialog: 'QCMH 客服聊天',
      title: 'QCMH 能帮您什么？', sub: '在线时间 ' + HOURS,
      hello: '您好！请选择下面的问题，或直接给我们留言 👋',
      input: '消息', placeholder: '输入消息…',
      chips: { ship: '运费多少？', warranty: '退换货和保修？', build: '配件兼容吗？', pay: '可以分期付款吗？', person: '联系人工客服' },
      ans: {
        ship: (m) => '标准配送 ' + m(S.shipFee) + '，订单满 ' + m(S.freeShipFrom) + ' 免运费。市内当天送达，其他省市 2 – 4 个工作日。胡志明市和河内提供 2 – 4 小时极速配送，费用 ' + m(S.expressFee) + '。',
        warranty: () => '因厂家原因出现故障的产品，7 天内免费换新。之后可送到门店或快递寄回，技术人员会在 1 – 2 个工作日内检测。',
        build: () => '请使用模拟装机：逐个选择配件，网站会自动检查 CPU 插槽、内存规格和电源功率。',
        pay: (m) => '可以。订单满 ' + m(INSTALLMENT_FROM) + ' 可用信用卡 0% 分期。也可以货到付款或银行转账。',
        other: () => '谢谢！QCMH 客服会在营业时间（' + HOURS + '）内回复。如有急事，请拨打 ' + S.hotline + '。'
      },
      cards: {
        ship: ['配送与付款', '政策 · 保修'], warranty: ['7 天退换货', '条件、流程、保修查询'],
        build: ['模拟装机', '自己搭配配置'], pay: ['付款方式', '政策 · 保修'], other: ['联系 QCMH', '留言、查看门店']
      },
      joined: AGENT + ' 已加入对话',
      agent: '您好，我是 QCMH 的 ' + AGENT + '。请问需要什么帮助？如有急事，请拨打 ' + S.hotline + '。'
    }
  };
  const CHIPS = ['ship', 'warranty', 'build', 'pay', 'person'];
  const lang = () => (TEXT[document.documentElement.lang] ? document.documentElement.lang : 'vi');
  // Tiền theo ngôn ngữ, cùng tiền tệ và tỷ giá với i18n.js (MX.data.exchangeRates).
  const CURRENCY = { vi: 'VND', en: 'USD', ja: 'JPY', 'zh-Hans': 'CNY' };
  const fmt = {};
  const money = (code) => {
    const cur = CURRENCY[code];
    const rates = MX.data.exchangeRates && MX.data.exchangeRates.perUSD;
    if (code === 'vi' || !rates) return MX.money;
    fmt[code] = fmt[code] || new Intl.NumberFormat(code, { style: 'currency', currency: cur });
    return (n) => fmt[code].format(n * rates[cur] / rates.VND);
  };

  const root = document.createElement('div');
  root.className = 'u215';
  root.setAttribute('translate', 'no');
  root.innerHTML =
    '<div class="u215-wg" role="dialog" aria-hidden="true" inert>' +
      '<div class="u215-wh"><div class="u215-fs" aria-hidden="true">' +
        TEAM.map((p) => '<i style="background:' + p.bg + '">' + p.name.charAt(0) + '</i>').join('') +
      '</div><b></b><small></small></div>' +
      '<div class="u215-ms" aria-live="polite"></div>' +
      '<div class="u215-qs"></div>' +
      '<form class="u215-ip"><input type="text" autocomplete="off" maxlength="300"></form>' +
    '</div>' +
    '<button type="button" class="u215-ln" aria-expanded="false">' +
      '<svg class="c" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5h16v10.5H10l-5 3.5V16H4z" fill="currentColor"/></svg>' +
      '<svg class="x" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>' +
    '</button>';
  document.body.appendChild(root);

  const ln = root.querySelector('.u215-ln');
  const wg = root.querySelector('.u215-wg');
  const ms = root.querySelector('.u215-ms');
  const qs = root.querySelector('.u215-qs');
  const form = root.querySelector('.u215-ip');
  const ip = form.querySelector('input');
  const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Lịch sử chat lưu theo khoá, để đổi ngôn ngữ thì vẽ lại đúng ngôn ngữ mới.
  const log = [{ k: 'bt', key: 'hello' }];
  const asked = new Set();
  let busy = false;
  let typing = null;

  const Q = CHIPS.map((key) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'u215-qk';
    b.addEventListener('click', () => ask(key));
    qs.appendChild(b);
    return b;
  });

  function node(entry, still) {
    const t = TEXT[lang()];
    const d = document.createElement('div');
    if (entry.k === 'sy') {
      d.className = 'u215-sy';
      d.textContent = t.joined;
    } else {
      d.className = 'u215-b ' + entry.k;
      if (entry.text != null) d.textContent = entry.text;
      else if (entry.key === 'hello') d.textContent = t.hello;
      else if (entry.key === 'agent') d.textContent = t.agent;
      else if (entry.k === 'me') d.textContent = t.chips[entry.key];
      else {
        d.textContent = t.ans[entry.key](money(lang()));
        const card = t.cards[entry.key];
        const ar = document.createElement('a');
        ar.className = 'u215-ar';
        ar.href = LINKS[entry.key];
        ar.innerHTML = '<i aria-hidden="true"></i><div><b></b><small></small></div>';
        ar.querySelector('b').textContent = card[0];
        ar.querySelector('small').textContent = card[1];
        d.appendChild(ar);
      }
    }
    if (still) d.classList.add('is-still');
    return d;
  }
  function add(entry) { log.push(entry); ms.appendChild(node(entry)); ms.scrollTop = ms.scrollHeight; }
  function showTyping() {
    typing = document.createElement('div');
    typing.className = 'u215-ty';
    typing.innerHTML = '<i></i><i></i><i></i>';
    ms.appendChild(typing);
    ms.scrollTop = ms.scrollHeight;
  }
  function hideTyping() { if (typing) typing.remove(); typing = null; }

  function reply(entries) {
    busy = true;
    sync();
    setTimeout(showTyping, rm ? 0 : 300);
    setTimeout(() => {
      hideTyping();
      add(entries[0]);
      if (entries[1]) setTimeout(() => add(entries[1]), rm ? 0 : 600);
      busy = false;
      sync();
    }, rm ? 0 : 1300);
  }
  function ask(key) {
    if (busy || asked.has(key)) return;
    asked.add(key);
    add({ k: 'me', key: key });
    reply(key === 'person' ? [{ k: 'sy' }, { k: 'ag', key: 'agent' }] : [{ k: 'bt', key: key }]);
  }
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = ip.value.trim();
    if (!text || busy) return;
    ip.value = '';
    add({ k: 'me', text: text });
    reply([{ k: 'bt', key: 'other' }]);
  });

  function sync() {
    const had = Q.includes(document.activeElement);
    Q.forEach((b, i) => { b.disabled = busy || asked.has(CHIPS[i]); });
    // Nút vừa bấm bị khoá thì focus rơi về <body>: chuyển sang ô nhập để bàn phím vẫn ở trong chat.
    if (had && document.activeElement.disabled) ip.focus({ preventScroll: true });
  }

  function paint() {
    const t = TEXT[lang()];
    wg.setAttribute('aria-label', t.dialog);
    wg.querySelector('.u215-wh b').textContent = t.title;
    wg.querySelector('.u215-wh small').textContent = t.sub;
    Q.forEach((b, i) => { b.textContent = t.chips[CHIPS[i]]; });
    ip.placeholder = t.placeholder;
    ip.setAttribute('aria-label', t.input);
    ln.setAttribute('aria-label', root.classList.contains('is-open') ? t.close : t.open);
    ms.replaceChildren(...log.map((entry) => node(entry, true)));
    if (typing) ms.appendChild(typing);
    ms.scrollTop = ms.scrollHeight;
  }

  function setOpen(v) {
    root.classList.toggle('is-open', v);
    wg.setAttribute('aria-hidden', String(!v));
    wg.inert = !v;
    ln.setAttribute('aria-expanded', String(v));
    ln.setAttribute('aria-label', v ? TEXT[lang()].close : TEXT[lang()].open);
    if (v) setTimeout(() => { (Q.find((b) => !b.disabled) || ip).focus({ preventScroll: true }); }, rm ? 0 : 350);
  }
  ln.addEventListener('click', () => setOpen(!root.classList.contains('is-open')));
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !root.classList.contains('is-open')) return;
    if (!root.contains(document.activeElement) && document.activeElement !== document.body) return;
    setOpen(false);
    ln.focus();
  });

  // Theo ngôn ngữ trang (bộ chọn ngôn ngữ đặt <html lang>) và chế độ tối giống .u448.
  const dark = window.matchMedia('(prefers-color-scheme: dark)');
  function theme() {
    const th = document.documentElement.dataset.theme;
    root.toggleAttribute('data-dark', th === 'dark' || (th !== 'light' && dark.matches));
  }
  let lastLang = lang();
  new MutationObserver(() => {
    theme();
    if (lang() !== lastLang) { lastLang = lang(); paint(); }
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'data-theme'] });
  dark.addEventListener('change', theme);
  theme();
  sync();
  paint();
})();
