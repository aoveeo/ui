#!/usr/bin/env python3
"""Собирает библиотеку: python3 tools/build.py
src/ui.css + icons/ + fonts/ -> aoveeo-ui.css
elements/ -> index.html (витрина) и ELEMENTS.md (справочник для разработчика и для Claude)"""
import glob, html, os, re, urllib.parse
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
rd = lambda p: open(p, encoding='utf-8').read()
def wr(p, t): open(p, 'w', encoding='utf-8').write(t)

RANGE = {'latin': 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD',
 'latin-ext': 'U+0100-0130,U+0132-0151,U+0154-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+1E00-1E9F,U+1EF2-1EFF,U+20A0-20AB,U+20AD-20C0,U+2C60-2C7F,U+A720-A7FF',
 'cyrillic': 'U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116', 'cyrillic-ext': 'U+0460-052F,U+1C80-1C8A,U+2DE0-2DFF,U+A640-A69F'}
fonts = '\n'.join(f'@font-face{{font-family:Onest;font-style:normal;font-display:swap;font-weight:{w};src:url(fonts/onest-{s}-{w}.woff2) format("woff2");unicode-range:{r}}}' for w in (400, 600) for s, r in RANGE.items())

def uri(p):
    s = re.sub(r'\s*\n\s*', '', rd(p)).replace('currentColor', '#000').replace(' width="24" height="24"', '').replace('"', "'")
    return 'url("data:image/svg+xml,' + urllib.parse.quote(s, safe=" ='/:;,()-.") + '")'
names = sorted(os.path.basename(p)[:-4] for p in glob.glob('icons/*.svg') if not p.endswith('-fill.svg'))
icons = '.ui{--ui-check:%s;--ui-x:%s;--ui-out:%s;--ui-pic:%s}\n' % tuple(uri(f'icons/{n}.svg') for n in ('check', 'close', 'link', 'image'))
icons += '\n'.join(f'.ui-i[data-i={n}]{{--i:{uri(f"icons/{n}.svg")}' + (f';--f:{uri(f"icons/{n}-fill.svg")}' if os.path.exists(f'icons/{n}-fill.svg') else '') + '}' for n in names)
css = rd('src/ui.css').replace('@@FONTS@@', fonts).replace('@@ICONS@@', icons).replace('Исходник стилей. Готовый файл aoveeo-ui.css собирает tools/build.py', 'Собрано из src/ui.css, icons/ и fonts/ командой python3 tools/build.py. Меняйте src/ui.css')
wr('aoveeo-ui.css', css)

items = []
for p in sorted(glob.glob('elements/*.html')):
    head, body = rd(p).split('\n', 1); num, title, group, note = [x.strip() for x in re.match(r'<!-- (.*) -->', head)[1].split('|', 3)]
    items.append((num, title, group, note, body.strip()))
WIDE = {'Шапка-остров от 840', 'Подвал сайта', 'Карточка на большом экране', 'Карусель'}
groups = list(dict.fromkeys(i[2] for i in items)); order = ['Навигация', 'Кнопки и ссылки', 'Выбор', 'Ввод', 'Содержимое', 'Окна и сообщения', 'Состояния экрана']
groups.sort(key=lambda g: order.index(g) if g in order else 99)

md = ['# Элементы\n', 'Готовая разметка каждого элемента. Номера те же, что в макетах. Файл собирается сам из папки `elements`.\n']; page = []
root = dict(re.findall(r'(--ui-(?:bg|tone|edge|blank|line|text|quiet|off|ok|bad|photo)):([^;]+);', css.split('@media')[0]))
COL = [('--ui-bg', 'Фон'), ('--ui-tone', 'Кнопка, плашка'), ('--ui-edge', 'Край окна, нажато'), ('--ui-blank', 'Не заполнено'), ('--ui-line', 'Обводка поля'), ('--ui-text', 'Главное'), ('--ui-quiet', 'Тихое'), ('--ui-off', 'Недоступно'), ('--ui-ok', 'Готово'), ('--ui-bad', 'Ошибка'), ('--ui-photo', 'Фон под фото')]
page.append('<section id="g0"><h2 class="ui-h1">Основы</h2><div class="d-grid"><div class="d-item d-wide"><div class="d-colors">' + ''.join(f'<div><i style="background: var({v})"></i><b>{t}</b><small>{v}<br>{root[v]}</small></div>' for v, t in COL) + '</div></div><div class="d-item d-wide"><p class="d-title">Иконки: имя пишут в data-i</p><div class="d-icons">' + ''.join(f'<div><i class="ui-i" data-i="{n}"></i><small>{n}</small></div>' for n in names) + '</div></div></div></section>')
for gi, g in enumerate(groups, 1):
    cells = []; md.append(f'\n## {g}\n')
    for num, title, gg, note, body in items:
        if gg != g: continue
        cells.append(f'<div class="d-item{" d-wide" if title in WIDE else ""}" id="e{num}"><p class="d-title"><b>{num}</b>{title}<button type="button" class="d-copy">Код</button></p><div class="d-show d-{num}">{body}</div>' + (f'<small class="d-note">{html.escape(note)}</small>' if note else '') + f'<textarea class="d-src" hidden>{html.escape(body)}</textarea></div>')
        md.append(f'### {num}. {title}\n' + (f'\n{note}\n' if note else '') + f'\n```html\n{body}\n```\n')
    page.append(f'<section id="g{gi}"><h2 class="ui-h1">{g}</h2><div class="d-grid">{"".join(cells)}</div></section>')
wr('ELEMENTS.md', '\n'.join(md))
nav = ''.join(f'<a href="#g{i}">{g}</a>' for i, g in enumerate(['Основы'] + groups))
wr('index.html', f'''<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>aoveeo-ui: библиотека элементов</title>
<link rel="stylesheet" href="aoveeo-ui.css"><script defer src="aoveeo-ui.js"></script>
<style>
/* только для этой витрины */
html{{background:#000;scroll-behavior:smooth;scroll-padding-top:24px}}body{{margin:0}}main{{padding-block:48px 96px}}
section[id^=g]{{margin-top:96px}}.d-nav{{display:flex;flex-wrap:wrap;gap:4px 24px;margin-top:24px;color:var(--ui-quiet)}}.d-nav a{{padding:8px 0}}.d-nav a:hover{{color:var(--ui-text)}}
.d-grid{{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,340px),1fr));gap:64px 48px;margin-top:40px;align-items:start}}.d-wide{{grid-column:1/-1}}.d-item{{min-width:0}}
.d-title{{display:flex;align-items:center;gap:8px;font-size:15px;line-height:20px;color:var(--ui-quiet);margin-bottom:20px!important}}.d-title b{{color:var(--ui-text)}}.d-copy{{margin-left:auto!important;font-size:14px!important;padding:6px 0!important;color:var(--ui-quiet)}}.d-copy:hover{{color:var(--ui-text)}}
.d-show{{display:grid;grid-template-columns:minmax(0,1fr);gap:12px;position:relative}}.d-show>:is(.ui-btn:not(.ui-wide),.ui-group,.ui-pop,.ui-load,.ui-ring,.ui-qr,.ui-txt){{justify-self:start}}.d-show>:is(.ui-choice,.ui-switch,.ui-line,.ui-acc){{margin-block:-4px}}.d-note{{display:block;margin-top:12px}}
[data-files]{{margin-top:8px}}.d-18{{height:200px;border:1.5px solid var(--ui-edge);border-radius:44px}}.d-18>.ui-float{{position:absolute!important;right:14.5px;bottom:14.5px!important}}.d-60>.ui-cookie{{position:static;display:block!important}}.d-10{{min-height:56px}}@media (max-width:839.98px){{.d-10{{overflow-x:auto}}.d-10>.ui-island{{width:880px}}}}
.d-colors{{display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:20px 8px}}.d-colors i{{display:block;height:72px;border-radius:24px;box-shadow:inset 0 0 0 1px #2c2c2f;margin-bottom:8px}}.d-colors b,.d-colors small{{display:block;font-size:14px;line-height:20px}}
.d-icons{{display:grid;grid-template-columns:repeat(auto-fill,minmax(80px,1fr));gap:24px 8px}}.d-icons div{{display:grid;justify-items:center;gap:8px}}
</style>
</head>
<body class="ui">
<a class="ui-btn ui-skip" href="#main">Перейти к содержимому</a>
<main class="ui-page" id="main">
<h1 class="ui-h1">aoveeo-ui</h1><p class="ui-quiet">Элементы для любого проекта. Нажмите «Код» у нужного и вставьте его к себе.</p>
<nav class="d-nav" aria-label="Разделы">{nav}</nav>
{"".join(page)}
</main>
<script>
document.addEventListener('click', async (e) => {{
  const b = e.target.closest('.d-copy'); if (b) {{ const t = b.closest('.d-item').querySelector('.d-src'); try {{ await navigator.clipboard.writeText(t.value); }} catch {{ t.hidden = false; t.select(); document.execCommand('copy'); t.hidden = true; }} UI.toast('Код скопирован'); }}
  if (e.target.closest('a[href="#"],a[href^="#link"],a[href="#cookie"]')) e.preventDefault();
}});
</script>
</body>
</html>
''')
print(len({i[0] for i in items}), 'элементов,', len(names), 'иконок,', round(len(css) / 1024), 'КБ стилей')
