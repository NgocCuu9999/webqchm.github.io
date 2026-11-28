// Lucian UX/UI Prompt #448 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#448
(() => {
  'use strict';

  const bar = document.querySelector('.topbar__in');
  if (!bar) return;

  const languages = [
    { code: 'en', name: 'English', label: 'Language' },
    { code: 'ja', name: '日本語', label: '言語' },
    { code: 'vi', name: 'Tiếng Việt', label: 'Ngôn ngữ' },
    { code: 'zh-Hans', name: '简体中文', label: '语言' }
  ];
  const storageKey = 'mx_language';
  const root = document.createElement('div');
  root.className = 'u448';
  root.translate = false;
  const meridians = [-13, -5, 3, 11, 19, 27].map(x =>
    'M' + x + ' 2.4c-4.2 2.6-4.2 14.6 0 17.2M' + x + ' 2.4c4.2 2.6 4.2 14.6 0 17.2').join('');
  root.innerHTML = `
    <button type="button" class="u448-b" aria-haspopup="listbox" aria-controls="u448-list" aria-expanded="false">
      <span class="u448-g" aria-hidden="true"><svg viewBox="0 0 22 22">
        <defs><clipPath id="u448-globe"><circle cx="11" cy="11" r="8.6"/></clipPath></defs>
        <circle cx="11" cy="11" r="8.6"/><g clip-path="url(#u448-globe)">
          <g class="mer"><path d="${meridians}"/></g><path d="M2.6 8.2h16.8M2.6 13.8h16.8"/>
        </g></svg></span>
      <span class="u448-lb" aria-hidden="true"></span>
      <svg class="u448-cv" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.6 6 7.6l3-3"/></svg>
    </button>
    <ul class="u448-p" id="u448-list" role="listbox" tabindex="-1" inert>
      ${languages.map(({ code, name }, index) => `
        <li class="u448-o" id="u448-option-${index}" role="option" lang="${code}" style="--i:${index}">
          <span>${name}</span><em aria-hidden="true">${code.slice(0, 2).toUpperCase()}</em>
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-6.5"/></svg>
        </li>`).join('')}
    </ul>
    <span class="sr" role="status"></span>`;
  bar.append(root);
  const button = root.querySelector('button');
  const panel = root.querySelector('[role="listbox"]');
  const label = root.querySelector('.u448-lb');
  const globe = root.querySelector('.u448-g');
  const live = root.querySelector('[role="status"]');
  const options = Array.from(panel.children);
  let current;
  let active;

  function fit() {
    const name = label.lastElementChild;
    if (name) label.style.width = name.offsetWidth + 'px';
  }

  function select(index, animate) {
    if (current === index) return;
    current = index;
    const { code, name, label: caption } = languages[index];
    document.documentElement.lang = code;
    root.lang = code;
    button.setAttribute('aria-label', caption + ' · ' + name);
    panel.setAttribute('aria-label', caption);
    options.forEach((item, i) => item.setAttribute('aria-selected', String(i === index)));
    label.querySelector('.is-out')?.remove();
    const old = label.lastElementChild;
    const next = document.createElement('span');
    next.lang = code;
    next.textContent = name;
    if (old && animate) {
      old.className = 'is-out';
      next.className = 'is-in';
      setTimeout(() => old.remove(), 420);
      globe.classList.remove('is-spin');
      void globe.offsetWidth;
      globe.classList.add('is-spin');
      live.textContent = caption + ' · ' + name;
    } else old?.remove();
    label.append(next);
    fit();
    MX.i18n.setLanguage(code);
  }

  function highlight(index) {
    active = (index + options.length) % options.length;
    options.forEach((item, i) => item.classList.toggle('is-act', i === active));
    panel.setAttribute('aria-activedescendant', options[active].id);
  }
  function open() {
    panel.inert = false;
    root.classList.add('is-open');
    button.setAttribute('aria-expanded', 'true');
    highlight(current);
    panel.focus({ preventScroll: true });
  }
  function close(restoreFocus = false) {
    if (restoreFocus) button.focus({ preventScroll: true });
    root.classList.remove('is-open');
    button.setAttribute('aria-expanded', 'false');
    panel.inert = true;
  }
  function pick(index) {
    close(true);
    select(index, true);
    MX.write(storageKey, languages[index].code);
  }
  button.addEventListener('click', () => panel.inert ? open() : close());
  button.addEventListener('keydown', event => {
    if (['ArrowDown', 'ArrowUp'].includes(event.key)) { event.preventDefault(); open(); }
  });
  options.forEach((item, i) => {
    item.addEventListener('click', () => pick(i));
    item.addEventListener('pointerenter', () => { if (!panel.inert) highlight(i); });
  });
  panel.addEventListener('keydown', event => {
    switch (event.key) {
      case 'ArrowDown': highlight(active + 1); break;
      case 'ArrowUp': highlight(active - 1); break;
      case 'Home': highlight(0); break;
      case 'End': highlight(options.length - 1); break;
      case 'Enter': case ' ': pick(active); break;
      case 'Escape': event.stopPropagation(); close(true); break;
      default: return;
    }
    event.preventDefault();
  });
  root.addEventListener('focusout', event => {
    if (!root.contains(event.relatedTarget)) close();
  });
  document.addEventListener('pointerdown', event => {
    if (!panel.inert && !root.contains(event.target)) close();
  }, true);

  function restore() {
    const saved = MX.read(storageKey, 'vi');
    const index = languages.findIndex(lang => lang.code === saved);
    select(index < 0 ? languages.findIndex(lang => lang.code === 'vi') : index, false);
  }
  const dark = matchMedia('(prefers-color-scheme: dark)');
  const syncTheme = () => {
    const theme = document.documentElement.dataset.theme;
    root.toggleAttribute('data-dark', theme === 'dark' || (theme !== 'light' && dark.matches));
  };
  dark.addEventListener('change', syncTheme);
  new MutationObserver(syncTheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  syncTheme();
  restore();
  document.fonts?.ready.then(fit);
  window.addEventListener('storage', event => { if (!event.key || event.key === storageKey) restore(); });
  window.addEventListener('pageshow', restore);
})();
