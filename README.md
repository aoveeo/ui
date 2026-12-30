# aoveeo-ui

Одна библиотека элементов для всех проектов: 66 элементов, 50 иконок, шрифт Onest, русский язык. Чёрный фон, один тёмно-серый тон, капсулы вместо кругов.

Посмотреть все элементы: откройте `index.html`. У каждого есть кнопка «Код».

## Как подключить

**Способ 1. Ссылкой.** Вставьте в `<head>` сайта:

```html
<link rel="stylesheet" href="https://aoveeo.github.io/ui/ui.css">
<script defer src="https://aoveeo.github.io/ui/ui.js"></script>
```

Библиотека изменится, и сайты с этой ссылкой обновятся сами. Если сайт должен остаться как есть навсегда, скопируйте файлы (способ 2).

**Способ 2. Файлами.** Работает всегда. Скопируйте в проект `ui.css`, `ui.js`, папки `fonts` и `img`:

```html
<link rel="stylesheet" href="ui.css">
<script defer src="ui.js"></script>
```

**Способ 3. Через npm** (React, Next, Vue):

```bash
npm install github:aoveeo/ui
```

```js
import 'aoveeo-ui/ui.css';
import 'aoveeo-ui'; // только в браузере
```

Дальше поставьте класс `ui` на `<body>` и вставляйте элементы из `index.html` или `ELEMENTS.md`:

```html
<body class="ui">
  <button type="button" class="ui-btn">Сохранить</button>
</body>
```

Готовая пустая страница с меню и шапкой: `start.html`.

## Свои цвета

Поменяйте значения после подключения стилей, и поменяется всё сразу:

```css
:root { --ui-tone: #1a1a1c; }
```

Светлая тема есть, но это проба: `<html data-ui-theme="light">`.

## Что где лежит

| Файл | Зачем |
| --- | --- |
| `ui.css`, `ui.js` | то, что подключают |
| `index.html` | витрина всех элементов |
| `start.html` | заготовка новой страницы |
| `ELEMENTS.md` | разметка каждого элемента |
| `RULES.md` | правила дизайна |
| `CLAUDE.md` | памятка для Claude, когда он делает проект на этой библиотеке |
| `tokens.json` | цвета, размеры, отступы |
| `src/ui.css`, `elements/`, `icons/` | исходники |
| `tools/build.py` | сборка |
| `tools/inline.py` | делает из страницы один файл без внешних ссылок |

## Как менять библиотеку

1. Правьте `src/ui.css`, файл в `elements/` или добавьте рисунок в `icons/`.
2. Запустите `python3 tools/build.py`.
3. Поднимите номер версии в `package.json` и сохраните изменения на GitHub.

`ui.css`, `index.html` и `ELEMENTS.md` собираются сами, руками их не правят.

## Чужое внутри

Шрифт Onest, лицензия OFL 1.1 (`fonts/OFL.txt`). Флаги из flag-icons, лицензия MIT. Длины телефонных номеров посчитаны по libphonenumber-js, лицензия MIT.
