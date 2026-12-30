# aoveeo-ui

Одна библиотека элементов для всех проектов: 66 элементов, 50 иконок, шрифт Onest, русский язык. Чёрный фон, один тёмно-серый тон, капсулы вместо кругов.

Посмотреть все элементы: откройте `index.html`. У каждого есть кнопка «Код».

## Как подключить

**Способ 1. Ссылкой.** Работает, если репозиторий открытый. Вставьте в `<head>` сайта:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/aoveeo/ui@022979b7744afc78b68a4361142e72e0665f2ab9/aoveeo-ui.css">
<script defer src="https://cdn.jsdelivr.net/gh/aoveeo/ui@022979b7744afc78b68a4361142e72e0665f2ab9/aoveeo-ui.js"></script>
```

Длинный номер это версия 1.0.0. Пока его не поменяете, сайт останется прежним, даже если библиотека изменилась. Номер новой версии виден на GitHub в списке Commits.

**Способ 2. Файлами.** Работает всегда. Скопируйте в проект `aoveeo-ui.css`, `aoveeo-ui.js`, папки `fonts` и `img`:

```html
<link rel="stylesheet" href="aoveeo-ui.css">
<script defer src="aoveeo-ui.js"></script>
```

**Способ 3. Через npm** (React, Next, Vue):

```bash
npm install github:aoveeo/ui#022979b7744afc78b68a4361142e72e0665f2ab9
```

```js
import 'aoveeo-ui/aoveeo-ui.css';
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
| `aoveeo-ui.css`, `aoveeo-ui.js` | то, что подключают |
| `index.html` | витрина всех элементов |
| `start.html` | заготовка новой страницы |
| `ELEMENTS.md` | разметка каждого элемента |
| `RULES.md` | правила дизайна |
| `CLAUDE.md` | памятка для Claude, когда он делает проект на этой библиотеке |
| `tokens.json` | цвета, размеры, отступы |
| `src/ui.css`, `elements/`, `icons/` | исходники |
| `tools/build.py` | сборка |

## Как менять библиотеку

1. Правьте `src/ui.css`, файл в `elements/` или добавьте рисунок в `icons/`.
2. Запустите `python3 tools/build.py`.
3. Поднимите номер версии в `package.json` и сохраните изменения на GitHub.
4. Обновите номер в ссылках: здесь и на тех сайтах, где нужна новая версия.

`aoveeo-ui.css`, `index.html` и `ELEMENTS.md` собираются сами, руками их не правят.

## Чужое внутри

Шрифт Onest, лицензия OFL 1.1 (`fonts/OFL.txt`). Флаги из flag-icons, лицензия MIT. Длины телефонных номеров посчитаны по libphonenumber-js, лицензия MIT.
