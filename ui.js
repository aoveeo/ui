/* aoveeo-ui. Поведение элементов. Без зависимостей, один файл.
   Подключается обычным <script defer>. Новые элементы на странице подхватывает сам.
   События: ui:change, ui:back, ui:step, ui:done, ui:refresh, ui:search, ui:cookie, ui:expire, ui:renew (все всплывают, данные в event.detail). */
(() => {
  if (typeof window === 'undefined' || window.UI) return;
  const doc = document;
  const $ = (s, r = doc) => r.querySelector(s), $$ = (s, r = doc) => [...r.querySelectorAll(s)];
  const el = (tag, cls, text) => { const e = doc.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const icon = (name, small) => { const i = el('i', 'ui-i' + (small ? ' ui-i--s' : '')); i.dataset.i = name; return i; };
  const send = (node, name, detail) => node.dispatchEvent(new CustomEvent('ui:' + name, { bubbles: true, cancelable: true, detail }));
  const digits = (v) => String(v).replace(/\D/g, '');
  const setInput = (input, v) => { input.value = v; input.dispatchEvent(new Event('input', { bubbles: true })); input.dispatchEvent(new Event('change', { bubbles: true })); };
  const low = (t) => t.trim().toLowerCase().replace(/ё/g, 'е');
  const starts = (t, q) => low(t).split(/\s+/).some((w, i, a) => a.slice(i).join(' ').startsWith(q));

  /* ----- движение: скорости берём из стилей, чтобы менять их в одном месте ----- */
  const calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
  const speed = (name) => { const v = getComputedStyle(doc.documentElement).getPropertyValue(name).trim(); return parseFloat(v) * (v.endsWith('ms') ? 1 : 1000) || 0; };
  const move = (node, frames, name = '--ui-move') => calm() ? null : node.animate(frames, { duration: speed(name), easing: getComputedStyle(doc.documentElement).getPropertyValue('--ui-ease').trim() || 'ease' });
  const leave = (node) => { if (calm() || !node.isConnected) return node.remove(); node.classList.add('is-out'); setTimeout(() => node.remove(), speed('--ui-close')); };
  const pop = (node) => { node.classList.remove('is-pop'); void node.offsetWidth; node.classList.add('is-pop'); setTimeout(() => node.classList.remove('is-pop'), speed('--ui-move') + 50); };
  /* серая капсула едет к выбранному пункту. Конечное место меряем на невидимой копии: сама кнопка в это время ещё меняет ширину */
  const CAP = ':scope > :is([aria-pressed=true],[aria-selected=true],[aria-current]:not([aria-current=false]))';
  const cap = (box) => {
    let live = false;
    const place = () => {
      const now = $(CAP, box); if (!box.offsetWidth) return; if (!now) { box.style.setProperty('--cw', '0px'); return; }
      const c = box.cloneNode(true), i = [...box.children].indexOf(now); c.classList.remove('has-cap', 'is-live'); c.removeAttribute('id'); c.style.cssText = `position:absolute;visibility:hidden;pointer-events:none;width:${box.offsetWidth}px;inset:auto;margin:0`; [c, ...$$('*', c)].forEach((x) => { x.style.transition = 'none'; });
      box.parentNode.append(c); const t = c.children[i], v = { cx: t.offsetLeft, cy: t.offsetTop, cw: t.offsetWidth, ch: t.offsetHeight }; c.remove();
      for (const k in v) box.style.setProperty('--' + k, v[k] + 'px'); if (!live) { live = true; box.classList.add('has-cap'); requestAnimationFrame(() => requestAnimationFrame(() => box.classList.add('is-live'))); }
    };
    place(); new MutationObserver((m) => { if (m.some((r) => r.target !== box || r.type === 'childList')) place(); }).observe(box, { subtree: true, childList: true, attributes: true, attributeFilter: ['aria-current', 'aria-pressed', 'aria-selected', 'class'] });
    let w = box.offsetWidth; new ResizeObserver(() => { if (box.offsetWidth === w) return; w = box.offsetWidth; box.classList.remove('is-live'); place(); requestAnimationFrame(() => box.classList.add('is-live')); }).observe(box); doc.fonts?.ready.then(place);
  };

  /* ----- плавающие панели: data-toggle="id" ----- */
  const panelOf = (b) => doc.getElementById(b.dataset.toggle);
  const setPanel = (b, open) => { const p = panelOf(b); if (!p) return; p.hidden = !open; b.setAttribute('aria-expanded', open); };
  const closeFloats = (except) => $$('[data-toggle][aria-expanded=true]').forEach((b) => { const p = panelOf(b); if (p && p.classList.contains('ui-drop') && !p.contains(except) && !b.contains(except)) setPanel(b, false); });

  /* ----- остров ----- */
  const island = (box, name) => {
    if (name) box.dataset.open = name; else delete box.dataset.open;
    $$('[data-panel]', box).forEach((b) => b.setAttribute('aria-expanded', b.dataset.panel === name));
    if (name === 'search') $('.ui-island-search input', box)?.focus();
  };

  /* ----- счётчик ----- */
  const paintCount = (c) => {
    const n = Number(c.dataset.value || 0), min = Number(c.dataset.min || 0), max = Number(c.dataset.max || 99);
    const b = $('b', c), was = b.dataset.n, buy = c.closest('.ui-buy'); if (buy && n === 0 && was > 0) { /* уезжает вместе с последним числом, без нуля */ } else if (was === undefined || (buy && was === '0') || calm() || was === String(n)) b.textContent = n; else { const a = el('span', '', n), o = el('i', '', was), d = n > Number(was) ? 1 : -1; o.setAttribute('aria-hidden', 'true'); b.replaceChildren(a, o); move(a, [{ transform: `translateY(${d * 32}px)` }, { transform: 'none' }]); const x = move(o, [{ transform: 'none' }, { transform: `translateY(${-d * 32}px)` }]); x.onfinish = () => o.remove(); } b.dataset.n = n; const i = $('input', c); if (i) i.value = n;
    const inCard = c.closest('.ui-buy'); if (inCard) inCard.classList.toggle('is-on', n > 0);
    $('[data-step="-1"]', c).disabled = !inCard && n <= min; $('[data-step="1"]', c).disabled = n >= max;
  };
  const setCount = (c, n) => {
    n = Math.min(Number(c.dataset.max || 99), Math.max(c.closest('.ui-buy') ? 0 : Number(c.dataset.min || 0), n));
    c.dataset.value = n; paintCount(c); send(c, 'change', { value: n });
  };

  /* ----- нажатия ----- */
  doc.addEventListener('click', (e) => {
    const t = e.target.closest?.bind(e.target); if (!t) return;
    closeFloats(e.target);
    let b;
    if ((b = t('[data-open-dialog]'))) { const d = doc.getElementById(b.dataset.openDialog); if (d && !d.open) d.showModal(); }
    if ((b = t('dialog [data-close]'))) b.closest('dialog').close(b.value || b.dataset.close);
    else if ((b = t('[data-close]'))) { const p = b.closest('.ui-drop,.ui-toast,.ui-cookie'); const by = p && p.id && $(`[data-toggle="${p.id}"]`); if (by) { setPanel(by, false); by.focus(); } else if (p) p.classList.contains('ui-toast') ? leave(p) : (p.hidden = true); }
    if (e.target.matches('dialog.ui-win')) { const r = e.target.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) e.target.close(); }
    if ((b = t('[data-toggle]'))) setPanel(b, b.getAttribute('aria-expanded') !== 'true');

    if ((b = t('[data-one] > :is(button,a)'))) {
      const box = b.parentElement, nav = box.tagName === 'NAV' || box.closest('nav') === box, attr = nav ? 'aria-current' : box.getAttribute('role') === 'tablist' ? 'aria-selected' : 'aria-pressed';
      const was = nav ? b.hasAttribute(attr) : b.getAttribute(attr) === 'true', value = b.dataset.value ?? b.textContent.trim();
      if (was && b.classList.contains('is-inside')) { if (send(b, 'back', { value })) b.classList.remove('is-inside'); }
      else if (!was) {
        [...box.children].forEach((x) => { if (nav) x.removeAttribute(attr); else x.setAttribute(attr, x === b); x.classList.remove('is-inside'); });
        if (nav) b.setAttribute(attr, 'page');
        if (attr === 'aria-selected') [...box.children].forEach((x) => { const p = doc.getElementById(x.getAttribute('aria-controls')); if (p) { p.hidden = x !== b; if (x === b) move(p, [{ opacity: 0 }, { opacity: 1 }]); } });
        send(box, 'change', { value, index: [...box.children].indexOf(b) });
      }
    }
    if ((b = t('[data-press]'))) { const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); if (on) pop(b); send(b, 'change', { value: on }); }

    if ((b = t('[data-select] [role=option]'))) { const s = b.closest('[data-select]'), btn = $('[data-toggle]', s); pick(s, b); setPanel(btn, false); btn.focus(); }
    if ((b = t('[data-suggest] .ui-opt'))) { const s = b.closest('[data-suggest]'); $('input', s).value = b.dataset.text; $('.ui-list', s).hidden = true; send(s, 'change', { value: b.dataset.text }); }

    if ((b = t('.ui-count [data-step]'))) { const c = b.closest('.ui-count'); setCount(c, Number(c.dataset.value || 0) + Number(b.dataset.step)); if (!Number(c.dataset.value) && c.closest('.ui-buy')) $('.ui-add', c.closest('.ui-buy'))?.focus({ preventScroll: true }); }
    if ((b = t('.ui-buy > .ui-add'))) { const c = $('.ui-count', b.parentElement); if (c) { setCount(c, 1); $('[data-step="1"]', c).focus({ preventScroll: true }); } }
    if ((b = t('[data-scroll]'))) { const r = b.closest('[data-rail]')?.querySelector('.ui-rail'); if (r) r.scrollBy({ left: Number(b.dataset.scroll) * (r.firstElementChild.offsetWidth + 16), behavior: calm() ? 'auto' : 'smooth' }); }
    if ((b = t('.ui-table[data-rows] tbody tr'))) { $$('tr', b.parentElement).forEach((r) => r.setAttribute('aria-selected', r === b)); send(b, 'change', { value: b.dataset.value ?? b.cells[0].textContent.trim(), index: b.sectionRowIndex }); }
    if ((b = t('.ui-thumbs > button'))) { const g = b.closest('.ui-gallery'), p = $('.ui-photo', g), img = $('img', b); if (img) { const n = img.cloneNode(); n.src = b.dataset.src || img.src; n.removeAttribute('srcset'); p.replaceChildren(n); move(n, [{ opacity: 0 }, { opacity: 1 }]); } }
    if ((b = t('.ui-secret > [data-eye]'))) { e.preventDefault(); const s = b.parentElement; s.classList.toggle('is-open'); const on = s.classList.contains('is-open'); $('.ui-i', b).dataset.i = on ? 'eye' : 'eyeoff'; b.setAttribute('aria-label', on ? 'Скрыть пароль' : 'Показать пароль'); paintSecret(s); }
    if ((b = t('[data-keypad] .ui-keys button'))) key(b.closest('[data-keypad]'), b.dataset.key);
    if ((b = t('[data-calendar] [data-day]'))) { const c = b.closest('[data-calendar]'); c.dataset.value = b.dataset.day; calendar(c); send(c, 'change', { value: b.dataset.day }); $(`[data-day="${b.dataset.day}"]`, c)?.focus(); }
    if ((b = t('[data-calendar] [data-month]'))) { const c = b.closest('[data-calendar]'), [y, m] = c.dataset.view.split('-').map(Number), d = new Date(y, m - 1 + Number(b.dataset.month), 1), k = b.dataset.month; c.dataset.view = d.getFullYear() + '-' + (d.getMonth() + 1); calendar(c); $(`[data-month="${k}"]`, c).focus(); }

    if ((b = t('[data-island] [data-panel]'))) { const i = b.closest('[data-island]'), n = b.dataset.panel; island(i, i.dataset.open === n ? null : n); }
    else if ((b = t('[data-island] :is([data-panel-close],.ui-island-shade)'))) island(b.closest('[data-island]'), null);
    else if (!t('[data-island]')) $$('[data-island][data-open]').forEach((i) => island(i, null));

    if ((b = t('.ui-cookie [data-answer]'))) { const c = b.closest('.ui-cookie'); try { localStorage.setItem('ui-cookie', b.dataset.answer); } catch {} c.hidden = true; send(c, 'cookie', { value: b.dataset.answer }); }
    if ((b = t('[data-phone] [data-country]'))) { const p = b.closest('[data-phone]'), old = p.ui.c, x = BY[b.dataset.country]; p.ui.d = (x.k + (old ? p.ui.d.slice(BY[old].k.length) : '')).slice(0, x.k.length + x.m); p.ui.c = x.c; openCountries(p, false); paintPhone(p); $('input[type=tel]', p).focus(); }
    if ((b = t('.ui-phone-flag'))) { const p = b.closest('[data-phone]'); openCountries(p, $('.ui-list', p).hidden); }
    else if (!t('[data-phone] .ui-list')) $$('[data-phone]').forEach((p) => { if (p.ui && !$('.ui-list', p).hidden) openCountries(p, false); });
  });

  /* ----- клавиатура ----- */
  doc.addEventListener('keydown', (e) => {
    if (!e.target.closest) return;
    if (e.key === 'Escape') {
      $$('[data-toggle][aria-expanded=true]').forEach((b) => { if (panelOf(b)?.classList.contains('ui-drop')) { setPanel(b, false); b.focus(); } });
      $$('[data-island][data-open]').forEach((i) => { const n = i.dataset.open; island(i, null); $(`[data-panel="${n}"]`, i)?.focus(); });
      $$('[data-phone]').forEach((p) => p.ui && openCountries(p, false)); $$('[data-suggest] .ui-list').forEach((l) => (l.hidden = true));
    }
    const row = e.target.closest('.ui-table[data-rows] tbody tr');
    if (row && e.target === row && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); row.click(); }
    if (['ArrowDown', 'ArrowUp'].includes(e.key) && !e.target.dataset?.day) {
      const box = e.target.closest('[data-select],[data-suggest],[role=menu],.ui-pop,[data-phone]'); if (!box || e.target.matches('textarea')) return;
      const s = $('[data-toggle][aria-expanded=false]', box); if (s && e.target === s) setPanel(s, true);
      const all = $$('.ui-opt', box).filter((o) => o.offsetParent); if (!all.length) return; e.preventDefault();
      const i = all.indexOf(doc.activeElement); (all[i + (e.key === 'ArrowDown' ? 1 : -1)] || (i < 0 ? all[0] : null))?.focus();
    }
    const day = e.target.dataset?.day, step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
    if (day && step) { e.preventDefault(); const c = e.target.closest('[data-calendar]'), d = new Date(day + 'T12:00'); d.setDate(d.getDate() + step); const v = iso(d); if (!$(`[data-day="${v}"]`, c)) { c.dataset.view = d.getFullYear() + '-' + (d.getMonth() + 1); calendar(c); } $(`[data-day="${v}"]`, c)?.focus(); }
  });

  /* ----- ввод ----- */
  doc.addEventListener('input', (e) => {
    const i = e.target, up = i.closest?.bind(i); if (!up) return; let b;
    if ((b = up('.ui-slider'))) paintSlider(b);
    if ((b = up('.ui-stars'))) { const o = $('output', b); if (o) o.textContent = i.value + ' из ' + $$('input', b).length; }
    if ((b = up('.ui-field')) && i.maxLength > 0) { const n = $('[data-left]', b); if (n) n.textContent = i.value.length + ' из ' + i.maxLength; }
    if ((b = up('[data-secret]'))) paintSecret(b);
    if ((b = up('[data-code]'))) { const v = digits(i.value).slice(0, i.maxLength); if (v !== i.value) i.value = v; paintCode(b); if (v.length === i.maxLength) send(b, 'done', { value: v }); }
    if ((b = up('[data-suggest]'))) suggest(b);
    if ((b = up('[data-phone]'))) { if (i.type === 'tel') typePhone(b, i); else listCountries(b, i.value); }
    if ((b = up('[data-island]')) && up('.ui-island-search')) {
      const q = low(i.value); send(b, 'search', { value: i.value });
      const p = $('[data-name=search]', b); if (p && !p.hasAttribute('data-manual')) { $$('a', p).forEach((a) => { a.hidden = !!q && !starts(a.dataset.text || a.textContent, q); }); $$('.ui-none', p).forEach((z) => { z.hidden = $$('a', z.parentElement).some((a) => !a.hidden); }); }
    }
  });
  doc.addEventListener('change', (e) => {
    const b = e.target.closest?.('[data-upload]'); if (!b || e.target.type !== 'file') return;
    const list = $('[data-files]', b); if (!list) return;
    [...e.target.files].forEach((f) => {
      const r = el('div', 'ui-line'), t = el('span'), x = el('button', 'ui-ib'), s = f.size > 1048576 ? (f.size / 1048576).toFixed(1).replace('.', ',') + ' МБ' : Math.max(1, Math.round(f.size / 1024)) + ' КБ';
      t.style.cssText = 'min-width:0;overflow-wrap:anywhere'; t.append(f.name, el('small', '', s)); x.type = 'button'; x.setAttribute('aria-label', 'Убрать ' + f.name); x.append(icon('close', true)); x.onclick = () => { r.remove(); send(b, 'change', { removed: f }); };
      r.append(icon(f.type.startsWith('image/') ? 'image' : 'file'), t, x); list.append(r);
    });
    send(b, 'change', { files: [...e.target.files] });
  });

  const paintSlider = (b) => { const i = $('input', b), v = (i.value - i.min) / ((i.max || 100) - i.min) * 100; b.style.setProperty('--v', v + '%'); const o = $('b', b); if (o) o.textContent = i.value + (b.dataset.unit || ''); };
  const pick = (s, o, quiet) => { $$('[role=option]', s).forEach((x) => x.setAttribute('aria-selected', x === o)); $('[data-label]', s).textContent = o.textContent.trim(); const v = o.dataset.value ?? o.textContent.trim(), i = $('input[type=hidden]', s); if (i) i.value = v; if (!quiet) send(s, 'change', { value: v }); };

  const paintSecret = (s) => {
    const i = $('input', s), box = $('.ui-dots', s), min = i.minLength > 0 ? i.minLength : 8, n = Math.max(min, i.value.length), open = s.classList.contains('is-open');
    box.classList.toggle('is-many', n > 10); box.replaceChildren(...Array.from({ length: n }, (_, k) => k < i.value.length ? el('i', open ? 'is-open' : 'is-on', open ? i.value[k] : '') : el('i', k === i.value.length ? 'is-next' : '')));
    const t = $('small', s); if (t) t.textContent = i.value.length < min ? `Пароль, не меньше ${min} знаков` : 'Пароль';
  };
  const paintCode = (c) => { const i = $('input', c), n = i.maxLength > 0 ? i.maxLength : 5; $$('span', c).forEach((x) => x.remove()); c.prepend(...Array.from({ length: n }, (_, k) => el('span', k === i.value.length ? 'is-next' : '', i.value[k] || ''))); };

  const paintKeys = (k) => { const n = Number(k.dataset.keypad) || 4, v = k.ui; $('.ui-dots', k).replaceChildren(...Array.from({ length: n }, (_, i) => el('i', i < v.length ? 'is-on' : ''))); };
  const key = (k, d) => { const n = Number(k.dataset.keypad) || 4; if (d === 'del') k.ui = k.ui.slice(0, -1); else if (k.ui.length < n) k.ui += d; paintKeys(k); if (d !== 'del' && k.ui.length === n) send(k, 'done', { value: k.ui, reset: () => { k.ui = ''; paintKeys(k); } }); };

  const iso = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const MON = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'], MOF = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
  const calendar = (c) => {
    const sel = c.dataset.value, now = iso(new Date()), base = sel || now; if (!c.dataset.view) c.dataset.view = Number(base.slice(0, 4)) + '-' + Number(base.slice(5, 7));
    const [y, m] = c.dataset.view.split('-').map(Number), top = el('div', 'ui-cal-top'), nav = el('span', 'ui-row'), grid = el('div', 'ui-cal-days');
    nav.style.gap = 0; [[-1, 'back', 'Предыдущий месяц'], [1, 'next', 'Следующий месяц']].forEach(([s, i, l]) => { const b = el('button', 'ui-ib'); b.type = 'button'; b.dataset.month = s; b.setAttribute('aria-label', l); b.append(icon(i, true)); nav.append(b); });
    const h = el('b', '', MON[m - 1] + ' ' + y); h.setAttribute('aria-live', 'polite'); top.append(h, nav);
    ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'].forEach((d) => grid.append(el('small', '', d))); for (let i = (new Date(y, m - 1, 1).getDay() + 6) % 7; i > 0; i--) grid.append(el('span'));
    for (let d = 1, n = new Date(y, m, 0).getDate(); d <= n; d++) { const v = iso(new Date(y, m - 1, d)), b = el('button', v === now ? 'is-today' : '', d); b.type = 'button'; b.dataset.day = v; b.setAttribute('aria-label', d + ' ' + MOF[m - 1]); b.setAttribute('aria-pressed', v === sel); b.disabled = (c.dataset.min && v < c.dataset.min) || (c.dataset.max && v > c.dataset.max) || false; grid.append(b); }
    const hid = $('input[type=hidden]', c); if (hid) hid.value = sel || ''; c.replaceChildren(top, grid, ...(hid ? [hid] : []));
  };

  const suggest = (s) => {
    const l = $('.ui-list', s), q = low($('input', s).value); s.ui = s.ui || $$('.ui-opt', l).map((o) => o.textContent.trim());
    const hit = s.ui.filter((t) => q && starts(t, q)).slice(0, 6); l.hidden = !hit.length;
    l.replaceChildren(...hit.map((t) => { const b = el('button', 'ui-opt'); b.type = 'button'; b.dataset.text = t; if (low(t).startsWith(q)) b.append(t.slice(0, q.length), el('span', '', t.slice(q.length))); else b.append(el('span', '', t)); return b; }));
  };

  /* ----- телефон: страна определяется по коду ----- */
  const CT = 'AU|Австралия|61|333|11;AT|Австрия|43|36|11;AZ|Азербайджан|994|2322|9;AX|Аландские о-ва|358|27|11;AL|Албания|355|234|9;DZ|Алжир|213|3222|9;AS|Американское Самоа|1|334|10;AI|Ангилья|1|334|10;AO|Ангола|244|333|9;AD|Андорра|376|33|8;AG|Антигуа и Барбуда|1|334|10;AR|Аргентина|54|1244|11;AM|Армения|374|26|8;AW|Аруба|297|34|7;AF|Афганистан|93|234|9;BS|Багамы|1|334|10;BD|Бангладеш|880|46|10;BB|Барбадос|1|334|10;BH|Бахрейн|973|44|8;BY|Беларусь|375|2322|11;BZ|Белиз|501|34|9;BE|Бельгия|32|3222|9;BJ|Бенин|229|22222|10;BM|Бермудские о-ва|1|334|10;BG|Болгария|359|233|10;BO|Боливия|591|8|9;BQ|Бонэйр, Синт-Эстатиус и Саба|599|34|7;BA|Босния и Герцеговина|387|233|9;BW|Ботсвана|267|233|10;BR|Бразилия|55|254|11;IO|Британская территория в Индийском океане|246|34|7;BN|Бруней|673|34|7;BF|Буркина-Фасо|226|2222|8;BI|Бурунди|257|2222|8;BT|Бутан|975|2222|8;VU|Вануату|678|34|7;VA|Ватикан|39|334|12;GB|Великобритания|44|46|10;HU|Венгрия|36|234|9;VE|Венесуэла|58|37|10;VG|Виргинские о-ва (Великобритания)|1|334|10;VI|Виргинские о-ва (США)|1|334|10;TL|Восточный Тимор|670|44|8;VN|Вьетнам|84|333|10;GA|Габон|241|2222|9;HT|Гаити|509|224|8;GY|Гайана|592|34|7;GM|Гамбия|220|34|9;GH|Гана|233|234|9;GP|Гваделупа|590|3222|9;GT|Гватемала|502|44|10;GN|Гвинея|224|3222|9;GW|Гвинея-Бисау|245|333|9;DE|Германия|49|47|13;GG|Гернси|44|46|10;GI|Гибралтар|350|8|8;HN|Гондурас|504|44|10;HK|Гонконг (САР)|852|44|10;GD|Гренада|1|334|10;GL|Гренландия|299|222|6;GR|Греция|30|334|12;GE|Грузия|995|3222|9;GU|Гуам|1|334|10;DK|Дания|45|2222|8;JE|Джерси|44|46|10;DJ|Джибути|253|2222|8;DM|Доминика|1|334|10;DO|Доминиканская Республика|1|334|10;EG|Египет|20|28|10;ZM|Замбия|260|27|9;EH|Западная Сахара|212|12222|9;ZW|Зимбабве|263|234|10;IL|Израиль|972|234|11;IN|Индия|91|55|12;ID|Индонезия|62|333|11;JO|Иордания|962|144|9;IQ|Ирак|964|334|10;IR|Иран|98|334|10;IE|Ирландия|353|234|10;IS|Исландия|354|34|9;ES|Испания|34|3222|9;IT|Италия|39|334|12;YE|Йемен|967|333|9;CV|Кабо-Верде|238|322|7;KZ|Казахстан|7|334|10;KH|Камбоджа|855|233|10;CM|Камерун|237|12222|9;CA|Канада|1|334|10;QA|Катар|974|44|10;KE|Кения|254|36|10;CY|Кипр|357|26|8;KG|Киргизия|996|333|10;KI|Кирибати|686|8|8;CN|Китай|86|344|11;KP|КНДР|850|334|10;CC|Кокосовые о-ва|61|333|11;CO|Колумбия|57|37|11;KM|Коморы|269|322|7;CG|Конго - Браззавиль|242|234|9;CD|Конго - Киншаса|243|333|10;XK|Косово|383|233|10;CR|Коста-Рика|506|44|10;CI|Кот-д’Ивуар|225|2224|10;CU|Куба|53|17|10;KW|Кувейт|965|35|8;CW|Кюрасао|599|134|8;LA|Лаос|856|2233|10;LV|Латвия|371|233|8;LS|Лесото|266|44|8;LR|Либерия|231|234|9;LB|Ливан|961|233|8;LY|Ливия|218|27|9;LT|Литва|370|35|8;LI|Лихтенштейн|423|333|9;LU|Люксембург|352|333|11;MU|Маврикий|230|44|10;MR|Мавритания|222|2222|8;MG|Мадагаскар|261|2232|9;YT|Майотта|262|3222|9;MO|Макао (САР)|853|44|8;MW|Малави|265|3222|9;MY|Малайзия|60|234|10;ML|Мали|223|2222|8;MV|Мальдивы|960|34|9;MT|Мальта|356|44|8;MA|Марокко|212|12222|9;MQ|Мартиника|596|3222|9;MH|Маршалловы о-ва|692|34|7;MX|Мексика|52|334|10;MZ|Мозамбик|258|234|9;MD|Молдова|373|323|8;MC|Монако|377|12222|9;MN|Монголия|976|44|10;MS|Монтсеррат|1|334|10;MM|Мьянма (Бирма)|95|134|10;NA|Намибия|264|234|9;NR|Науру|674|34|7;NP|Непал|977|37|11;NE|Нигер|227|2222|8;NG|Нигерия|234|334|12;NL|Нидерланды|31|18|11;NI|Никарагуа|505|44|8;NU|Ниуэ|683|34|7;NZ|Новая Зеландия|64|234|11;NC|Новая Каледония|687|222|6;NO|Норвегия|47|2222|8;IM|о-в Мэн|44|46|10;NF|о-в Норфолк|672|15|6;CX|о-в Рождества|61|333|11;SH|о-в Св. Елены|290|5|5;KY|о-ва Кайман|1|334|10;CK|о-ва Кука|682|23|5;AE|ОАЭ|971|234|11;OM|Оман|968|44|9;PK|Пакистан|92|37|12;PW|Палау|680|34|7;PS|Палестинские территории|970|333|10;PA|Панама|507|44|10;PG|Папуа — Новая Гвинея|675|44|8;PY|Парагвай|595|36|11;PE|Перу|51|333|9;PL|Польша|48|333|10;PT|Португалия|351|333|9;PR|Пуэрто-Рико|1|334|10;KR|Южная Корея|82|244|12;RE|Реюньон|262|3222|9;RU|Россия|7|3322|10;RW|Руанда|250|333|9;RO|Румыния|40|333|9;SV|Сальвадор|503|44|10;WS|Самоа|685|25|9;SM|Сан-Марино|378|2222|10;ST|Сан-Томе и Принсипи|239|34|7;SA|Саудовская Аравия|966|234|10;MK|Северная Македония|389|233|8;MP|Северные Марианские о-ва|1|334|10;SC|Сейшельские о-ва|248|133|7;BL|Сен-Бартелеми|590|3222|9;MF|Сен-Мартен|590|3222|9;PM|Сен-Пьер и Микелон|508|222|8;SN|Сенегал|221|2322|9;VC|Сент-Винсент и Гренадины|1|334|10;KN|Сент-Китс и Невис|1|334|10;LC|Сент-Люсия|1|334|10;RS|Сербия|381|27|11;SG|Сингапур|65|44|10;SX|Синт-Мартен|1|334|10;SY|Сирия|963|333|9;SK|Словакия|421|333|9;SI|Словения|386|233|8;US|США|1|334|10;SB|Соломоновы о-ва|677|25|7;SO|Сомали|252|17|9;SD|Судан|249|234|9;SR|Суринам|597|34|7;SL|Сьерра-Леоне|232|26|8;TJ|Таджикистан|992|234|9;TH|Таиланд|66|234|11;TW|Тайвань|886|333|11;TZ|Танзания|255|333|9;TC|Тёркс и Кайкос|1|334|10;TG|Того|228|2222|8;TK|Токелау|690|4|6;TO|Тонга|676|34|7;TT|Тринидад и Тобаго|1|334|10;TV|Тувалу|688|24|7;TN|Тунис|216|233|8;TM|Туркменистан|993|26|8;TR|Турция|90|3322|12;UG|Уганда|256|36|9;UZ|Узбекистан|998|2322|9;UA|Украина|380|234|10;WF|Уоллис и Футуна|681|222|8;UY|Уругвай|598|233|10;FO|Фарерские о-ва|298|222|6;FM|Федеративные Штаты Микронезии|691|34|7;FJ|Фиджи|679|34|9;PH|Филиппины|63|334|12;FI|Финляндия|358|27|11;FK|Фолклендские о-ва|500|5|5;FR|Франция|33|12222|9;GF|Французская Гвиана|594|3222|9;PF|Французская Полинезия|689|2222|9;HR|Хорватия|385|234|9;CF|Центрально-Африканская Республика|236|2222|8;TD|Чад|235|2222|8;ME|Черногория|382|233|9;CZ|Чехия|420|333|11;CL|Чили|56|144|11;CH|Швейцария|41|2322|11;SE|Швеция|46|2322|11;SJ|Шпицберген и Ян-Майен|47|2222|8;LK|Шри-Ланка|94|234|9;EC|Эквадор|593|234|11;GQ|Экваториальная Гвинея|240|333|9;ER|Эритрея|291|133|7;SZ|Эсватини|268|44|9;EE|Эстония|372|44|10;ET|Эфиопия|251|234|9;ZA|Южно-Африканская Республика|27|234|10;SS|Южный Судан|211|333|9;JM|Ямайка|1|334|10;JP|Япония|81|244|12'.split(';').map((r, i) => { const [c, n, k, g, m] = r.split('|'); return { c, n, k, g: g.split('').map(Number), m: +m, f: -(i % 16) * 32 + 'px ' + -Math.floor(i / 16) * 24 + 'px' }; });
  const BY = Object.fromEntries(CT.map((x) => [x.c, x])), MAIN = Object.fromEntries('1:US,7:RU,39:IT,44:GB,47:NO,61:AU,212:MA,262:RE,290:SH,358:FI,590:GP,599:CW'.split(',').map((x) => x.split(':'))), AR = {};
  'CA:204,226,236,249,250,257,263,273,289,306,343,354,365,367,368,382,403,416,418,428,431,437,438,450,468,474,506,514,519,548,579,581,584,587,600,604,613,622,633,639,647,672,683,705,709,742,753,778,780,782,807,819,825,867,873,879,902,905,942;BS:242;BB:246;AI:264;AG:268;VG:284;VI:340;KY:345;BM:441;GD:473;TC:649;JM:658,876;MS:664;MP:670;GU:671;AS:684;SX:721;LC:758;DM:767;VC:784;PR:787,939;DO:809,829,849;TT:868;KN:869'.split(';').forEach((r) => { const [c, a] = r.split(':'); a.split(',').forEach((z) => { AR[z] = c; }); });
  const findCountry = (d, cur) => {
    for (let n = 3; n > 0; n--) {
      const k = d.slice(0, n), l = n <= d.length ? CT.filter((x) => x.k === k) : []; if (!l.length) continue;
      if (k === '7') return /^7[67]/.test(d) || (d.length < 2 && cur === 'KZ') ? 'KZ' : 'RU';
      if (k === '1') return d.length < 4 ? (cur && BY[cur].k === '1' ? cur : 'US') : AR[d.slice(1, 4)] || 'US';
      return cur && BY[cur].k === k ? cur : MAIN[k] || l[0].c;
    }
    return null;
  };
  const fmt = (d, c) => { if (!c) return '+' + d; const x = BY[c], q = d.slice(x.k.length, x.k.length + x.m); let r = '+' + x.k, i = 0; x.g.forEach((n, j) => { const p = q.slice(i, j === x.g.length - 1 ? undefined : i + n); if (p) r += ' ' + p; i += n; }); return r; };
  const flag = (x) => { const f = el('span', 'ui-flag'); if (x) f.style.backgroundPosition = x.f; return f; };
  const paintPhone = (p) => {
    const { d, c } = p.ui, x = c && BY[c], i = $('input[type=tel]', p), v = d ? fmt(d, c) : '', all = x ? fmt(x.k + '0'.repeat(x.g.reduce((a, b) => a + b, 0)), c) : '', b = $('.ui-phone-flag', p);
    if (i.value !== v) i.value = v; if (!CSS.supports('field-sizing', 'content')) i.style.width = Math.max(1.2, v.length * .62) + 'em';
    $('.ui-phone-in span', p).textContent = d ? all.slice(v.length) : ' код и номер'; b.replaceChildren(flag(x), icon('down', true)); b.setAttribute('aria-label', (x ? x.n + ', +' + x.k : 'Страна не выбрана') + '. Выбрать страну');
    $('.ui-phone-name', p).textContent = x ? x.n : d && !CT.some((y) => y.k.startsWith(d)) ? 'Такого кода нет' : 'Телефон';
    const h = $('input[type=hidden]', p); if (h) h.value = d ? '+' + d : ''; send(p, 'change', { value: d ? '+' + d : '', country: c, full: !!x && d.length >= x.k.length + x.g.reduce((a, b) => a + b, 0) });
  };
  const typePhone = (p, i) => {
    const before = digits(i.value.slice(0, i.selectionStart ?? i.value.length)).length, atEnd = (i.selectionStart ?? 0) >= i.value.length;
    let d = digits(i.value); if (/^89/.test(d)) d = '7' + d.slice(1); const c = findCountry(d, p.ui.c); if (c) d = d.slice(0, BY[c].k.length + BY[c].m);
    p.ui.d = d.slice(0, 15); p.ui.c = c; paintPhone(p);
    if (!atEnd) { let k = 0, at = 0; while (at < i.value.length && k < before) if (/\d/.test(i.value[at++])) k++; i.setSelectionRange(Math.max(at, 1), Math.max(at, 1)); }
  };
  const TOP = ['RU', 'AZ', 'KZ', 'BY', 'UZ', 'KG', 'AM', 'GE', 'CN', 'KR', 'TR', 'AE'];
  const listCountries = (p, q) => {
    const z = low(q), zd = z.replace(/^\+/, ''), l = z ? CT.filter((x) => /^\d+$/.test(zd) ? x.k.startsWith(zd) : low(x.n).includes(z)).sort((a, b) => low(b.n).startsWith(z) - low(a.n).startsWith(z)) : TOP.map((c) => BY[c]).concat(CT.filter((x) => !TOP.includes(x.c)));
    $('.ui-phone-all', p).replaceChildren(...(l.length ? l.map((x) => { const b = el('button', 'ui-opt'); b.type = 'button'; b.dataset.country = x.c; b.append(flag(x), el('span', '', x.n), el('i', 'ui-quiet', '+' + x.k)); return b; }) : [el('p', 'ui-quiet', 'Ничего не найдено')]));
  };
  const openCountries = (p, open) => { const l = $('.ui-list', p); if (l.hidden === !open) return; l.hidden = !open; $('.ui-phone-flag', p).setAttribute('aria-expanded', open); if (open) { const i = $('input[type=search]', l); i.value = ''; listCountries(p, ''); i.focus(); } };

  /* ----- обновление потягиванием ----- */
  const pull = (p) => {
    let y0 = null, y = 0; const set = (v) => p.style.setProperty('--y', v + 'px');
    const go = () => { p.classList.add('is-load'); set(48); const done = () => { p.classList.remove('is-load'); set(0); }; if (send(p, 'refresh', { done })) setTimeout(done, 1500); };
    p.addEventListener('touchstart', (e) => { y0 = p.scrollTop <= 0 && !p.classList.contains('is-load') ? e.touches[0].clientY : null; y = 0; }, { passive: true });
    p.addEventListener('touchmove', (e) => { if (y0 === null) return; y = Math.min(72, (e.touches[0].clientY - y0) / 2); if (y > 0) { e.preventDefault(); p.classList.add('is-drag'); set(y); } }, { passive: false });
    ['touchend', 'touchcancel'].forEach((n) => p.addEventListener(n, () => { if (y0 === null) return; p.classList.remove('is-drag'); y > 44 ? go() : set(0); y0 = null; })); p.ui = { go };
  };


  /* ----- QR-код: рисует сам из data-qr, рамка отсчитывает data-seconds ----- */
  const QRV = [0, [26, 13, 1], [44, 22, 1], [70, 18, 2], [100, 26, 2], [134, 18, 4], [172, 24, 4], [196, 18, 6], [242, 22, 6], [292, 20, 8], [346, 24, 8], [404, 28, 8], [466, 26, 10], [532, 24, 12], [581, 20, 16], [655, 30, 12]];
  const QRA = [[], [], [18], [22], [26], [30], [34], [22, 38], [24, 42], [26, 46], [28, 50], [30, 54], [32, 58], [34, 62], [26, 46, 66], [26, 48, 70]];
  const qrMatrix = (text) => {
    const bytes = [...new TextEncoder().encode(text)]; let v = 2; const cap = (x) => QRV[x][0] - QRV[x][1] * QRV[x][2] - (x < 10 ? 2 : 3);
    while (v < 15 && cap(v) < bytes.length) v++; if (cap(v) < bytes.length) throw new Error('QR: текст длиннее ' + cap(15) + ' байт');
    const [total, ec, nb] = QRV[v], dataLen = total - ec * nb, bits = []; const put = (x, n) => { for (let i = n - 1; i >= 0; i--) bits.push(x >> i & 1); };
    put(4, 4); put(bytes.length, v < 10 ? 8 : 16); bytes.forEach((b) => put(b, 8)); put(0, Math.min(4, dataLen * 8 - bits.length)); while (bits.length % 8) bits.push(0);
    const data = []; for (let i = 0; i < bits.length; i += 8) data.push(parseInt(bits.slice(i, i + 8).join(''), 2)); for (let p = 236; data.length < dataLen; p ^= 253) data.push(p);
    const mul = (x, y) => { let z = 0; for (let i = 7; i >= 0; i--) { z = z << 1 ^ (z >> 7) * 285; z ^= (y >> i & 1) * x; } return z; };
    const gen = Array(ec).fill(0); gen[ec - 1] = 1; for (let i = 0, r = 1; i < ec; i++, r = mul(r, 2)) for (let k = 0; k < ec; k++) gen[k] = mul(gen[k], r) ^ (gen[k + 1] || 0);
    const short = Math.floor(total / nb), nShort = nb - total % nb, blocks = [];
    for (let i = 0, k = 0; i < nb; i++) { const d = data.slice(k, k += short - ec + (i < nShort ? 0 : 1)), r = Array(ec).fill(0); d.forEach((b) => { const f = b ^ r.shift(); r.push(0); gen.forEach((c, x) => { r[x] ^= mul(c, f); }); }); blocks.push([d, r]); }
    const out = []; for (let i = 0; i <= short - ec; i++) blocks.forEach(([d]) => { if (i < d.length) out.push(d[i]); }); for (let i = 0; i < ec; i++) blocks.forEach(([, r]) => out.push(r[i]));
    const n = v * 4 + 17, m = Array.from({ length: n }, () => Array(n).fill(0)), fix = Array.from({ length: n }, () => Array(n).fill(false)); const set = (x, y, b) => { if (x >= 0 && y >= 0 && x < n && y < n) { m[y][x] = b ? 1 : 0; fix[y][x] = true; } };
    for (let i = 0; i < n; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
    [[3, 3], [n - 4, 3], [3, n - 4]].forEach(([cx, cy]) => { for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) { const d = Math.max(Math.abs(x), Math.abs(y)); set(cx + x, cy + y, d !== 2 && d !== 4); } });
    const al = v > 1 ? [6, ...QRA[v]] : []; al.forEach((cy, i) => al.forEach((cx, k) => { if ((i === 0 && k === 0) || (i === 0 && k === al.length - 1) || (i === al.length - 1 && k === 0)) return; for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) set(cx + x, cy + y, Math.max(Math.abs(x), Math.abs(y)) !== 1); }));
    const format = (mask) => { const d = 3 << 3 | mask; let r = d; for (let i = 0; i < 10; i++) r = r << 1 ^ (r >> 9) * 0x537; const b = (d << 10 | r) ^ 0x5412, g = (i) => b >> i & 1; for (let i = 0; i <= 5; i++) set(8, i, g(i)); set(8, 7, g(6)); set(8, 8, g(7)); set(7, 8, g(8)); for (let i = 9; i < 15; i++) set(14 - i, 8, g(i)); for (let i = 0; i < 8; i++) set(n - 1 - i, 8, g(i)); for (let i = 8; i < 15; i++) set(8, n - 15 + i, g(i)); set(8, n - 8, 1); };
    format(0); if (v > 6) { let r = v; for (let i = 0; i < 12; i++) r = r << 1 ^ (r >> 11) * 0x1F25; const b = v << 12 | r; for (let i = 0; i < 18; i++) { const a = n - 11 + i % 3, c = Math.floor(i / 3); set(a, c, b >> i & 1); set(c, a, b >> i & 1); } }
    let i = 0; for (let right = n - 1; right >= 1; right -= 2) { if (right === 6) right = 5; for (let k = 0; k < n; k++) for (let j = 0; j < 2; j++) { const x = right - j, y = (right + 1 & 2) === 0 ? n - 1 - k : k; if (!fix[y][x] && i < out.length * 8) { m[y][x] = out[i >> 3] >> 7 - (i & 7) & 1; i++; } } }
    const F = [(x, y) => (x + y) % 2, (x, y) => y % 2, (x) => x % 3, (x, y) => (x + y) % 3, (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2, (x, y) => x * y % 2 + x * y % 3, (x, y) => (x * y % 2 + x * y % 3) % 2, (x, y) => ((x + y) % 2 + x * y % 3) % 2];
    const flip = (k) => { for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!fix[y][x] && F[k](x, y) === 0) m[y][x] ^= 1; };
    const score = () => { let s = 0, dark = 0; for (const t of [0, 1]) for (let y = 0; y < n; y++) { let l = ''; for (let x = 0; x < n; x++) l += t ? m[x][y] : m[y][x]; (l.match(/0{5,}|1{5,}/g) || []).forEach((r) => { s += r.length - 2; }); for (let x = 0; x < n - 10; x++) { const p = l.slice(x, x + 11); if (p === '10111010000' || p === '00001011101') s += 40; } } for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { dark += m[y][x]; if (x < n - 1 && y < n - 1 && m[y][x] === m[y][x + 1] && m[y][x] === m[y + 1][x] && m[y][x] === m[y + 1][x + 1]) s += 3; } return s + Math.floor(Math.abs(dark / n / n * 20 - 10)) * 10; };
    let best = 0, low1 = Infinity; for (let k = 0; k < 8; k++) { flip(k); format(k); const s = score(); if (s < low1) { low1 = s; best = k; } flip(k); } flip(best); format(best); return m;
  };
  const SVG = 'http://www.w3.org/2000/svg'; const shape = (p, x, y, w, r, cls) => { const e = doc.createElementNS(SVG, 'rect'); Object.entries({ x, y, width: w, height: w, rx: r }).forEach(([k, v]) => e.setAttribute(k, +v.toFixed(2))); if (cls) e.setAttribute('class', cls); p.append(e); return e; };
  const QRT = { scanned: ['Код отсканирован', 'Подтвердите вход на телефоне'], done: ['Вход выполнен', 'Можно продолжать'], expired: ['Код устарел', 'Обновите его, чтобы войти'] };
  const qrDraw = (q) => {
    const own = $(':scope > :not(svg,.ui-qr-new)', q), m = qrMatrix(q.dataset.qr), n = m.length, framed = Number(q.dataset.seconds) > 0, side = framed ? 256 : 288, off = (336 - side) / 2, u = side / n, half = own ? Math.max(3, Math.round(n * .1)) : 0, c = (n - 1) / 2;
    $$(':scope > svg', q).forEach((x) => x.remove()); const s = doc.createElementNS(SVG, 'svg'), code = doc.createElementNS(SVG, 'g'), eye = (x, y) => (x < 7 && y < 7) || (x >= n - 7 && y < 7) || (x < 7 && y >= n - 7);
    s.setAttribute('viewBox', '0 0 336 336'); s.setAttribute('role', 'img'); s.setAttribute('aria-label', q.dataset.label || 'QR-код'); code.setAttribute('class', 'ui-qr-code'); s.append(code);
    const G = [], ray = (d) => { const k = Math.round(d / (2 * n - 2) * 19); if (!G[k]) { G[k] = doc.createElementNS(SVG, 'g'); G[k].style.setProperty('--k', k); code.append(G[k]); } return G[k]; };
    m.forEach((r, y) => r.forEach((b, x) => { if (b && !eye(x, y) && !(own && Math.abs(x - c) <= half && Math.abs(y - c) <= half)) shape(ray(x + y), off + (x + .08) * u, off + (y + .08) * u, .84 * u, .28 * u); }));
    [[0, 0], [n - 7, 0], [0, n - 7]].forEach(([x, y]) => { const o = shape(ray(0), off + (x + .5) * u, off + (y + .5) * u, 6 * u, 1.9 * u, 'ui-qr-eye'); o.style.strokeWidth = u; shape(ray(0), off + (x + 2) * u, off + (y + 2) * u, 3 * u, u); });
    q.style.setProperty('--ui-qr-in', (2 * half + 1) * u / 336 * 74 + '%');
    if (framed) { const g = doc.createElementNS(SVG, 'g'); g.setAttribute('class', 'ui-qr-time'); const R = 52, a = 325, st = a - 2 * R, arc = Math.PI * R / 2, len = 4 * (st + arc); for (let i = 0; i < 60; i++) { let d = (st / 2 + len * i / 60) % len, k = 0, x, y; for (; ; k++) { if (d < st) { x = R + d; y = 0; break; } d -= st; if (d < arc) { x = a - R + R * Math.sin(d / R); y = R - R * Math.cos(d / R); break; } d -= arc; } for (; k > 0; k--) [x, y] = [a - y, x]; shape(g, x + 1, y + 1, 9, 3); } s.append(g); }
    const ck = doc.createElementNS(SVG, 'path'); Object.entries({ class: 'ui-qr-check', d: 'M5.5 12.5l4.3 4.3L18.5 8', pathLength: 1, 'stroke-width': 2.6, transform: 'translate(108 108) scale(5)' }).forEach(([k, v]) => ck.setAttribute(k, v)); s.append(ck);
    q.prepend(s); if (!$('.ui-qr-new', q)) { const b = el('button', 'ui-btn ui-qr-new', 'Обновить'); b.type = 'button'; b.onclick = () => { if (send(q, 'renew', { set: (t) => qrSet(q, { text: t }) })) qrSet(q, {}); }; q.append(b); }
  };
  const qrTick = (q) => {
    const all = Number(q.dataset.seconds), st = q.dataset.state || 'wait'; if (!(all > 0) || st === 'done' || st === 'expired') return;
    const left = Math.max(0, (q.ui.end - Date.now()) / 1000), on = Math.ceil(left / all * 60 - .001); $$('.ui-qr-time > rect', q).forEach((r, i) => r.classList.toggle('is-off', i < 60 - on)); if (left <= 0) { qrState(q, 'expired'); send(q, 'expire', {}); }
  };
  const qrState = (q, state) => { q.dataset.state = state; const t = q.nextElementSibling; if (t?.classList.contains('ui-qr-text')) { const [h, p] = t.children; q.ui.text = q.ui.text || [h.textContent, p?.textContent]; const x = QRT[state] || q.ui.text; h.textContent = x[0]; if (p) p.textContent = x[1]; } $$('.ui-qr-time > rect', q).forEach((r) => r.classList.toggle('is-off', state === 'expired')); };
  const qrSet = (q, { text, seconds, state } = {}) => {
    if (text) q.dataset.qr = text; if (seconds != null) q.dataset.seconds = seconds; if (text || seconds != null || !q.ui) { q.ui = q.ui || {}; qrDraw(q); }
    if (state && state !== 'wait') return qrState(q, state); q.ui.end = Date.now() + Number(q.dataset.seconds || 0) * 1000; qrState(q, 'wait'); qrTick(q);
  };
  const qrStart = (q) => { qrSet(q, { state: q.dataset.state }); if (Number(q.dataset.seconds) > 0) { if (!q.ui.end) q.ui.end = Date.now() + Number(q.dataset.seconds) * 1000; const t = setInterval(() => { if (!q.isConnected) return clearInterval(t); qrTick(q); }, 250); } };

  /* ----- подготовка элементов, которым нужны знаки или числа ----- */
  const START = {
    '.ui-count': (c) => { c.dataset.value = c.dataset.value || $('input', c)?.value || $('b', c).textContent; paintCount(c); },
    '.ui-bar,.ui-tabs,.ui-side,.ui-pages': cap, '.ui-slider': paintSlider, '[data-secret]': paintSecret, '[data-code]': paintCode,
    '[data-keypad]': (k) => { k.ui = ''; const g = el('div', 'ui-keys'); [1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, 'del'].forEach((d) => { if (d === '') return g.append(el('span')); const b = el('button', '', d === 'del' ? null : d); b.type = 'button'; b.dataset.key = d; if (d === 'del') { b.setAttribute('aria-label', 'Стереть'); b.append(icon('erase')); } g.append(b); }); if (!$('.ui-dots', k)) k.prepend(el('div', 'ui-dots')); k.append(g); paintKeys(k); },
    '[data-calendar]': calendar, '[data-pull]': pull, '[data-qr]': qrStart,
    '[data-select]': (s) => { const o = $('[aria-selected=true]', s); if (o) pick(s, o, true); },
    '[data-suggest]': (s) => { s.ui = $$('.ui-list .ui-opt', s).map((o) => o.textContent.trim()); },
    '.ui-table[data-rows] tbody tr': (r) => { r.tabIndex = 0; },
    '.ui-cookie': (c) => { try { if (localStorage.getItem('ui-cookie')) c.hidden = true; } catch {} },
    '[data-phone]': (p) => {
      const i = $('input[type=tel]', p), d = digits(p.dataset.value || i.value), f = el('button', 'ui-phone-flag'), box = el('div', 'ui-list'), s = el('label', 'ui-search'), q = el('input');
      f.type = 'button'; f.setAttribute('aria-expanded', 'false'); $('.ui-phone-row', p).prepend(f); if (!$('.ui-phone-in span', p)) { const r = el('span'); r.setAttribute('aria-hidden', 'true'); $('.ui-phone-in', p).append(r); }
      box.hidden = true; q.type = 'search'; q.placeholder = 'Страна или код'; q.setAttribute('aria-label', 'Найти страну'); s.append(icon('search'), q); box.append(s, el('div', 'ui-phone-all')); p.append(box);
      p.ui = { d, c: findCountry(d, null) }; paintPhone(p);
    },
  };
  const ready = new WeakSet();
  const start = (root) => { for (const s in START) { const l = $$(s, root); if (root.matches?.(s)) l.unshift(root); l.forEach((n) => { if (n.isConnected && !ready.has(n)) { ready.add(n); START[s](n); } }); } };
  const boot = () => { start(doc); new MutationObserver((m) => m.forEach((r) => r.addedNodes.forEach((n) => n.nodeType === 1 && start(n)))).observe(doc.body, { childList: true, subtree: true }); };
  doc.readyState === 'loading' ? doc.addEventListener('DOMContentLoaded', boot) : boot();

  /* ----- то, что вызывают из кода ----- */
  window.UI = {
    /* UI.toast('Сохранено', { icon: 'check', kind: 'ok', action: 'Отменить', onAction() {}, time: 4000 }) */
    toast(text, { icon: name = 'check', kind = 'ok', action, onAction, time = 4000 } = {}) {
      const host = $('.ui') || doc.body; let box = $('.ui-toasts'); if (!box) { box = el('div', 'ui-toasts'); box.setAttribute('role', 'status'); host.append(box); }
      const t = el('div', 'ui-toast'), i = icon(name); i.classList.add('ui-' + kind); t.append(i, el('b', '', text));
      if (action) { const b = el('button', 'ui-txt', action); b.type = 'button'; b.onclick = () => { leave(t); onAction?.(); }; t.append(b); } else t.style.paddingRight = '24px';
      box.replaceChildren(t); if (time) setTimeout(() => leave(t), time); return t;
    },
    open: (id) => doc.getElementById(id)?.showModal(), close: (id) => doc.getElementById(id)?.close(),
    set: (node, value) => { const c = node.matches('.ui-count') ? node : $('.ui-count', node); if (c) setCount(c, value); else if (node.matches('[data-calendar]')) { node.dataset.value = value; delete node.dataset.view; calendar(node); } else if (node.matches('[data-phone]')) { node.ui.d = digits(value); node.ui.c = findCountry(node.ui.d, null); paintPhone(node); } else { const i = $('input', node); if (i) setInput(i, value); } },
    /* UI.qr(элемент, { text, seconds, state: 'wait' | 'scanned' | 'done' | 'expired' }) */
    qr: qrSet,
    refresh: (node) => node.ui?.go?.(), island: (node, name) => island(node, name),
    cookie: () => { try { return localStorage.getItem('ui-cookie'); } catch { return null; } },
    icon, start,
  };
})();
