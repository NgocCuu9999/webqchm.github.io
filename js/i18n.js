(() => {
  'use strict';

  let code;
  let indexed = false;
  const columns = { en: 0, ja: 1, 'zh-Hans': 2 };
  const lookup = new Map();
  const patterns = [];
  const vndAmount = /[−-]?\d+(?:\.\d{3})*\s*₫/;
  const wholeVndAmount = new RegExp('^' + vndAmount.source + '$');
  const normal = (text) => text.replace(/\s+/g, ' ').trim();
  const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  // Match whole messages so translated sentences can reorder their arguments.
  // {!0} in a translation echoes an entered name, code or search query verbatim.
  for (const [source, translations] of Object.entries(MX.translations)) {
    if (/\{0(?::vnd)?\}/.test(source)) {
      // A :vnd slot stops at the end of the amount, even inside a longer message.
      const parts = source.split(/(\{\d+(?::vnd)?\})/);
      const pattern = parts.map((part, i) => {
        if (i % 2 === 0) return escapeRegex(part);
        return part.endsWith(':vnd}') ? '(' + vndAmount.source + ')' : '(.+?)';
      }).join('');
      patterns.push({
        regex: new RegExp('^' + pattern + '$', 'iu'),
        weight: parts.filter((_, i) => i % 2 === 0).join('').length, translations
      });
    } else {
      lookup.set(normal(source).toLowerCase(), translations);
    }
  }
  patterns.sort((a, b) => b.weight - a.weight);

  const currencies = { en: 'USD', ja: 'JPY', 'zh-Hans': 'CNY' };
  const formats = new Map(Object.keys(columns).map(code => [code, {
    money: new Intl.NumberFormat(code, { style: 'currency', currency: currencies[code] }),
    date: new Intl.DateTimeFormat(code, { day: 'numeric', month: 'short', year: 'numeric' })
  }]));
  function translate(text, code, depth = 0) {
    const key = normal(text);
    if (depth > 8) return key;
    const column = columns[code];
    const exact = lookup.get(key.toLowerCase());
    if (exact) return exact[column];
    if (wholeVndAmount.test(key)) {
      const dong = Number(key.replace(/[.\s₫]/g, '').replace('−', '-'));
      const rates = MX.data.exchangeRates.perUSD;
      return formats.get(code).money.format(dong * rates[currencies[code]] / rates.VND);
    }
    const date = /^(\d\d)\/(\d\d)\/(\d{4})$/.exec(key);
    if (date) return formats.get(code).date.format(new Date(+date[3], +date[2] - 1, +date[1]));
    if (!/[\p{L}₫]/u.test(key)) return key;
    for (const { regex, translations } of patterns) {
      const match = regex.exec(key);
      if (match) {
        return translations[column].replace(/\{(!?)(\d+)\}/g, (_, raw, index) =>
          raw ? match[Number(index) + 1] : translate(match[Number(index) + 1], code, depth + 1));
      }
    }
    if (key.includes(', ')) {
      const parts = key.split(', ');
      const translated = parts.map(part => translate(part, code, depth + 1));
      if (parts.some((part, i) => part !== translated[i])) return translated.join(code === 'en' ? ', ' : '、');
    }
    return key;
  }

  // The product page and component chooser join specifications into sentences.
  // Index those combinations from the same catalogue that builds the pages.
  function indexSpecifications() {
    for (const product of MX.data.products) {
      const specs = Object.entries(product.specs).slice(0, 3);
      const summary = specs.map(([key, value]) => MX.lc(key) + ' ' + value).join('; ');
      const values = specs.map(([, value]) => value).join(', ');
      lookup.set(normal(summary).toLowerCase(), Object.keys(columns).map(code =>
        specs.map(([key, value]) => translate(key, code) + ': ' + translate(value, code)).join(code === 'en' ? '; ' : '、')));
      lookup.set(normal(values).toLowerCase(), Object.keys(columns).map(code =>
        specs.map(([, value]) => translate(value, code)).join(code === 'en' ? ', ' : '、')));
    }
  }

  // Keep the Vietnamese source beside each rendered value, including values
  // replaced by page scripts. Never replace elements, form values or listeners.
  const originals = new WeakMap();
  const attributes = ['aria-label', 'aria-roledescription', 'alt', 'title', 'placeholder', 'content'];
  const skip = 'script, style, textarea, [translate="no"], [contenteditable="true"], .review__name, .review > p' +
    (MX.account.current() ? ', .act--user span' : '');

  function localize(node, attribute) {
    const value = attribute ? node.getAttribute(attribute) : node.data;
    if (!value || !value.trim()) return;
    const records = originals.get(node);
    const record = records?.get(attribute);
    const source = record?.rendered === value ? record.source : value;
    let rendered = source;
    if (code !== 'vi') {
      const translated = translate(source, code);
      if (translated !== normal(source)) rendered = source.replace(/\S[\s\S]*\S|\S/u, () => translated);
    }
    if (value === rendered) return;
    const entries = records || new Map();
    originals.set(node, entries);
    entries.set(attribute, { source, rendered });
    if (attribute) node.setAttribute(attribute, rendered);
    else node.data = rendered;
  }

  function visit(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      if (!node.parentElement?.closest(skip)) localize(node);
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE || node.closest('script, style, .u448')) return;
    for (const attr of attributes) {
      if (attr === 'content' && !node.matches('meta[name="description"]')) continue;
      if (node.hasAttribute(attr)) localize(node, attr);
    }
    if (node.matches(skip)) return;
    if (node.tagName === 'OPTION' && !node.hasAttribute('value')) node.value = node.textContent;
    node.childNodes.forEach(visit);
  }

  const observer = new MutationObserver(changes => {
    for (const change of changes) {
      if (change.target.parentElement?.closest('.u448')) continue;
      if (change.type === 'childList') change.addedNodes.forEach(visit);
      else if (change.type === 'characterData') visit(change.target);
      else if (change.attributeName !== 'content' || change.target.matches('meta[name="description"]')) {
        localize(change.target, change.attributeName);
      }
    }
  });

  function setLanguage(next) {
    if (code === next) return;
    if (code === undefined && next === 'vi') { code = next; return; }
    if (!indexed) { indexSpecifications(); indexed = true; }
    code = next;
    observer.disconnect();
    visit(document.head);
    visit(document.body);
    if (code !== 'vi') observer.observe(document.documentElement, {
      subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: attributes
    });
  }

  MX.i18n = { setLanguage };
})();
