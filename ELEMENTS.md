# Элементы

Готовая разметка каждого элемента. Номера те же, что в макетах. Файл собирается сам из папки `elements`.


## Навигация

### 1. Меню навигации

Чтобы прижать к низу телефона, добавьте класс ui-fixed, а на body класс ui-has-bar. На втором экране раздела поставьте кнопке класс is-inside: появится стрелка. Нажатие на неё даёт событие ui:back

```html
<nav class="ui-bar" data-one aria-label="Меню">
  <button type="button" data-value="home" aria-label="Главная"><i class="ui-i ui-back" data-i="back"></i><i class="ui-i" data-i="home"></i></button>
  <button type="button" data-value="bag" aria-label="Корзина" aria-current="page" class="is-inside"><i class="ui-i ui-back" data-i="back"></i><i class="ui-i" data-i="bag"></i></button>
  <button type="button" data-value="spark" aria-label="Помощник"><i class="ui-i ui-back" data-i="back"></i><i class="ui-i" data-i="spark"></i></button>
  <button type="button" data-value="user" aria-label="Профиль"><i class="ui-i ui-back" data-i="back"></i><i class="ui-i" data-i="user"></i></button>
  <button type="button" data-value="more" aria-label="Ещё"><i class="ui-i ui-back" data-i="back"></i><i class="ui-i" data-i="more"></i></button>
</nav>
```

### 2. Меню: два вида

Сверху начало раздела, снизу второй экран

```html
<nav class="ui-bar" aria-label="Начало раздела">
  <a href="#" aria-label="Главная"><i class="ui-i" data-i="home"></i></a>
  <a href="#" aria-current="page" aria-label="Корзина"><i class="ui-i" data-i="bag"></i></a>
  <a href="#" aria-label="Помощник"><i class="ui-i" data-i="spark"></i></a>
  <a href="#" aria-label="Профиль"><i class="ui-i" data-i="user"></i></a>
  <a href="#" aria-label="Ещё"><i class="ui-i" data-i="more"></i></a>
</nav>
<nav class="ui-bar" aria-label="Внутри раздела">
  <a href="#" aria-label="Главная"><i class="ui-i" data-i="home"></i></a>
  <a href="#" aria-current="page" class="is-inside" aria-label="Корзина"><i class="ui-i ui-back" data-i="back"></i><i class="ui-i" data-i="bag"></i></a>
  <a href="#" aria-label="Помощник"><i class="ui-i" data-i="spark"></i></a>
  <a href="#" aria-label="Профиль"><i class="ui-i" data-i="user"></i></a>
  <a href="#" aria-label="Ещё"><i class="ui-i" data-i="more"></i></a>
</nav>
```

### 3. Меню телефона с числом

Шапки на телефоне нет: логотип стоит вверху страницы и уезжает при прокрутке

```html
<nav class="ui-bar" aria-label="Меню">
  <a href="#" aria-current="page" aria-label="Главная"><i class="ui-i" data-i="home"></i></a>
  <a href="#" aria-label="Поиск"><i class="ui-i" data-i="search"></i></a>
  <a href="#" aria-label="Корзина, 2"><i class="ui-i" data-i="bag"></i><sup class="ui-num">2</sup></a>
  <a href="#" aria-label="Избранное"><i class="ui-i" data-i="heart"></i></a>
  <a href="#" aria-label="Профиль"><i class="ui-i" data-i="user"></i></a>
</nav>
```

### 4. Вкладки и сегменты

Один вид: открывает раздел или меняет показ

```html
<div class="ui-tabs" data-one role="tablist" aria-label="Записи">
  <button type="button" role="tab" aria-selected="true" aria-controls="tab-1">Все</button>
  <button type="button" role="tab" aria-selected="false" aria-controls="tab-2">Новые</button>
  <button type="button" role="tab" aria-selected="false" aria-controls="tab-3">Готовые</button>
</div>
<div id="tab-1" role="tabpanel"><div class="ui-line">Первая запись<i>Сегодня</i></div></div>
<div id="tab-2" role="tabpanel" hidden><div class="ui-line">Новая запись<i>Сейчас</i></div></div>
<div id="tab-3" role="tabpanel" hidden><div class="ui-line">Готовая запись<i>Вчера</i></div></div>

<div class="ui-tabs" data-one role="group" aria-label="Период">
  <button type="button" aria-pressed="false">Неделя</button>
  <button type="button" aria-pressed="true">Месяц</button>
  <button type="button" aria-pressed="false">Год</button>
</div>
```

### 5. Боковое меню

```html
<nav class="ui-side" data-one aria-label="Профиль">
  <button type="button" aria-current="page"><i class="ui-i" data-i="bag"></i>Заказы</button>
  <button type="button"><i class="ui-i" data-i="heart"></i>Избранное</button>
  <button type="button"><i class="ui-i" data-i="bell"></i>Уведомления</button>
  <button type="button"><i class="ui-i" data-i="settings"></i>Настройки</button>
</nav>
```

### 6. Хлебные крошки

```html
<nav class="ui-path" aria-label="Путь">
  <a href="#">Главная</a><i class="ui-i ui-i--s" data-i="next"></i><a href="#">Раздел</a><i class="ui-i ui-i--s" data-i="next"></i><span aria-current="page">Страница</span>
</nav>
```

### 7. Страницы

```html
<nav class="ui-pages" aria-label="Страницы">
  <a href="#" aria-label="Предыдущая"><i class="ui-i ui-i--s" data-i="back"></i></a>
  <a href="#">1</a><a href="#" aria-current="page">2</a><a href="#">3</a><a href="#">4</a>
  <a href="#" aria-label="Следующая"><i class="ui-i ui-i--s" data-i="next"></i></a>
</nav>
<button type="button" class="ui-btn ui-wide">Показать ещё</button>
```

### 8. Шаги

Пройденный шаг отмечен галочкой, текущий назван словом

```html
<ol class="ui-steps">
  <li class="is-done">1<span>Первый</span></li>
  <li aria-current="step">2<span>Второй</span></li>
  <li>3<span>Третий</span></li>
  <li>4<span>Готово</span></li>
</ol>
```

### 9. Ссылка «к содержимому»

Первая ссылка на странице. Видна, только когда по сайту идут клавишей Tab: нажмите Tab в начале этой страницы

```html
<a class="ui-btn ui-skip" href="#main">Перейти к содержимому</a>
```

### 10. Шапка-остров от 840

Чтобы остров стоял поверх страницы, добавьте класс ui-fixed, а на body класс ui-has-island. От 840 он появляется сам, нижнее меню скрывается

```html
<header class="ui-island" data-island>
  <div class="ui-island-shade"></div>
  <div class="ui-island-bar">
    <a class="ui-logo" href="#">Название</a>
    <nav class="ui-island-links" aria-label="Меню сайта">
      <a href="#">Главная</a>
      <button type="button" data-panel="sections" aria-expanded="false">Разделы</button>
      <a href="#">О нас</a><a href="#">Помощь</a><a href="#">Контакты</a>
    </nav>
    <label class="ui-island-search"><i class="ui-i ui-i--s" data-i="search"></i><input type="search" placeholder="Найти" aria-label="Поиск по сайту"><button type="button" data-panel-close aria-label="Закрыть поиск"><i class="ui-i ui-i--s" data-i="close"></i></button></label>
    <div class="ui-island-icons">
      <button type="button" data-panel="search" aria-expanded="false" aria-label="Поиск"><i class="ui-i ui-i--s" data-i="search"></i></button>
      <a href="#" aria-label="Избранное"><i class="ui-i ui-i--s" data-i="heart"></i></a>
      <a href="#" aria-label="Профиль"><i class="ui-i ui-i--s" data-i="user"></i></a>
    </div>
  </div>
  <div class="ui-island-panel" data-name="sections">
    <div class="ui-sections">
      <a class="ui-section-main" href="#"><span class="ui-ph"></span><span><span><b>Название</b><small>Главное</small></span><i class="ui-i ui-i--s" data-i="next"></i></span></a>
      <div><a class="ui-section" href="#"><b>Первый раздел</b><small>Подробности</small><span class="ui-ph"></span></a><a class="ui-section" href="#"><b>Второй раздел</b><small>Подробности</small><span class="ui-ph"></span></a><a class="ui-section" href="#"><b>Третий раздел</b><small>Подробности</small><span class="ui-ph"></span></a><a class="ui-section" href="#"><b>Четвёртый раздел</b><small>Подробности</small><span class="ui-ph"></span></a></div>
    </div>
    <nav class="ui-links" aria-label="Быстрые ссылки"><a href="#">Первая ссылка</a><a href="#">Вторая ссылка</a><a href="#">Третья ссылка</a><a href="#">Все разделы <i class="ui-i ui-i--s" data-i="next"></i></a></nav>
  </div>
  <div class="ui-island-panel" data-name="search">
    <div class="ui-find">
      <div><small>Часто ищут</small><a href="#">первый раздел</a><a href="#">помощь</a><a href="#">контакты</a></div>
      <div><small>Нашли</small>
        <a href="#" data-text="Первая запись"><span class="ui-photo"></span><span>Первая запись<small>Подробности</small></span></a>
        <a href="#" data-text="Подробная запись"><span class="ui-photo"></span><span>Подробная запись<small>Подробности</small></span></a>
        <a href="#" data-text="Последняя запись"><span class="ui-photo"></span><span>Последняя запись<small>Подробности</small></span></a>
        <p class="ui-none ui-quiet" hidden>Ничего не нашли. Попробуйте другое слово</p>
      </div>
    </div>
  </div>
</header>
```

### 11. Подвал сайта

Доставка, оплата и возврат живут здесь

```html
<footer class="ui-foot">
  <div><a class="ui-logo" href="#">Название</a><p>Одна короткая фраза о том, что это за проект.</p></div>
  <div><b>Условия</b><a href="#">Доставка</a><a href="#">Оплата</a><a href="#">Возврат</a></div>
  <div><b>О проекте</b><a href="#">О нас</a><a href="#">Вопросы</a><a href="#">Контакты</a></div>
  <div><b>Связь</b><a href="#">Telegram</a><a href="#">Instagram</a><a href="#">Почта</a></div>
  <small>© 2026. Политика и условия</small>
</footer>
```


## Кнопки и ссылки

### 12. Главная кнопка

Обычная, ожидание, недоступная

```html
<button type="button" class="ui-btn ui-wide">Сохранить</button>
<button type="button" class="ui-btn ui-wide" aria-busy="true" style="--v: 60%"><b>Сохраняем</b></button>
<button type="button" class="ui-btn ui-wide" disabled>Сохранить</button>
```

### 13. Вторая рядом с главной

Главная справа, ближе к большому пальцу

```html
<div class="ui-two">
  <button type="button" class="ui-txt">Отменить</button>
  <button type="button" class="ui-btn">Сохранить</button>
</div>
```

### 14. Опасная

```html
<div class="ui-two">
  <button type="button" class="ui-txt">Отмена</button>
  <button type="button" class="ui-btn ui-btn--bad">Удалить</button>
</div>
```

### 15. Текстовая

Тихая, заметная, опасная

```html
<button type="button" class="ui-txt">Забыли пароль?</button>
<button type="button" class="ui-txt ui-txt--main"><i class="ui-i" data-i="plus"></i>Добавить</button>
<button type="button" class="ui-txt ui-txt--bad">Выйти</button>
```

### 16. Кнопка-иконка

Нажмите на сердце: выбранное ложится на капсулу

```html
<div class="ui-row">
  <button type="button" class="ui-ib ui-ib--heart" data-press aria-pressed="true" aria-label="В избранное"><i class="ui-i" data-i="heart"></i></button>
  <button type="button" class="ui-ib" aria-label="Поделиться"><i class="ui-i" data-i="share"></i></button>
  <button type="button" class="ui-ib" aria-label="Ещё"><i class="ui-i" data-i="more"></i></button>
</div>
```

### 17. Группа кнопок

```html
<div class="ui-group" role="group" aria-label="Действия">
  <button type="button" aria-label="Изменить"><i class="ui-i" data-i="edit"></i></button>
  <button type="button" aria-label="Скопировать"><i class="ui-i" data-i="copy"></i></button>
  <button type="button" aria-label="Поделиться"><i class="ui-i" data-i="share"></i></button>
  <button type="button" aria-label="Удалить"><i class="ui-i" data-i="trash"></i></button>
</div>
```

### 18. Плавающая кнопка

16 до правого края и до низа. Над нижним меню поднимается сама

```html
<button type="button" class="ui-btn ui-float"><i class="ui-i" data-i="plus"></i>Добавить</button>
```

### 19. Ссылка

Ссылка внутри текста лежит в пилюле

```html
<p>Прочитайте <a class="ui-link" href="#link">условия доставки</a> до оплаты. Если передумаете, поможет <a class="ui-link is-seen" href="#link2">возврат</a>, он описан отдельно.</p>
<p><a class="ui-link" href="https://example.com" target="_blank" rel="noopener">на другой сайт</a></p>
```


## Выбор

### 20. Переключатель

```html
<label class="ui-switch">Уведомления<input type="checkbox" role="switch" name="notify" checked></label>
<label class="ui-switch">Звук<input type="checkbox" role="switch" name="sound"></label>
```

### 21. Галочка

Можно выбрать несколько

```html
<label class="ui-choice">Первое<input type="checkbox" name="add" value="1" checked></label>
<label class="ui-choice">Второе<input type="checkbox" name="add" value="2"></label>
<label class="ui-choice">Третье<input type="checkbox" name="add" value="3" checked></label>
```

### 22. Радиокнопка

Только одно: галочка переходит

```html
<label class="ui-choice">Самовывоз<input type="radio" name="way" value="1"></label>
<label class="ui-choice">Курьер<input type="radio" name="way" value="2" checked></label>
<label class="ui-choice">Почта<input type="radio" name="way" value="3"></label>
```

### 23. Чипы-фильтры

```html
<div class="ui-chips">
  <label>Первый<input type="checkbox" name="filter" value="1" checked></label>
  <label>Второй<input type="checkbox" name="filter" value="2"></label>
  <label>Третий<input type="checkbox" name="filter" value="3" checked></label>
  <label>Четвёртый<input type="checkbox" name="filter" value="4"></label>
</div>
```

### 24. Выпадающий список

```html
<div class="ui-select" data-select>
  <button type="button" class="ui-btn" data-toggle="city" aria-haspopup="listbox" aria-expanded="false"><span data-label>Владивосток</span><i class="ui-i ui-i--s" data-i="down"></i></button>
  <div class="ui-list ui-drop" id="city" role="listbox" hidden>
    <button type="button" class="ui-opt" role="option" aria-selected="true" data-value="vvo">Владивосток</button>
    <button type="button" class="ui-opt" role="option" aria-selected="false" data-value="nakhodka">Находка</button>
    <button type="button" class="ui-opt" role="option" aria-selected="false" data-value="ussuriysk">Уссурийск</button>
  </div>
  <input type="hidden" name="city">
</div>
```

### 25. Дата и время

data-value ставит день, data-min и data-max ограничивают выбор: 2026-12-25

```html
<div data-calendar><input type="hidden" name="date"></div>
<div class="ui-tabs" data-one role="group" aria-label="Время">
  <button type="button" aria-pressed="false">10:00</button>
  <button type="button" aria-pressed="true">12:00</button>
  <button type="button" aria-pressed="false">14:00</button>
  <button type="button" aria-pressed="false">16:00</button>
</div>
```

### 26. Ползунок

```html
<label class="ui-slider"><span>Громкость</span><b>40</b><input type="range" name="volume" min="0" max="100" value="40"></label>
```

### 27. Счётчик

Тот же, что в карточке. На наименьшем числе минус гаснет

```html
<div class="ui-count" data-min="1" data-max="99">
  <button type="button" data-step="-1" aria-label="Меньше"><i class="ui-i ui-i--s" data-i="minus"></i></button>
  <b aria-live="polite">2</b>
  <button type="button" data-step="1" aria-label="Больше"><i class="ui-i ui-i--s" data-i="plus"></i></button>
  <input type="hidden" name="count">
</div>
```

### 28. Оценка

```html
<fieldset class="ui-stars">
  <legend class="ui-sr">Оценка</legend>
  <label aria-label="1 из 5"><i class="ui-i" data-i="star"></i><input type="radio" name="rate" value="1"></label>
  <label aria-label="2 из 5"><i class="ui-i" data-i="star"></i><input type="radio" name="rate" value="2"></label>
  <label aria-label="3 из 5"><i class="ui-i" data-i="star"></i><input type="radio" name="rate" value="3"></label>
  <label aria-label="4 из 5"><i class="ui-i" data-i="star"></i><input type="radio" name="rate" value="4" checked></label>
  <label aria-label="5 из 5"><i class="ui-i" data-i="star"></i><input type="radio" name="rate" value="5"></label>
  <output>4 из 5</output>
</fieldset>
```


## Ввод

### 29. Текстовое поле

Обводка есть всегда. Где печатают, она белая. Единицу ставят в подпись: «Вес, кг»

```html
<label class="ui-field"><input name="street" value="Светланская, 10"><small>Улица и дом</small></label>
<label class="ui-field"><input name="flat" value="42" inputmode="numeric"><small>Квартира</small></label>
<label class="ui-field"><input name="entrance" placeholder="Не заполнено"><small>Подъезд</small></label>
```

### 30. Подпись, подсказка и ошибка

Ошибку включает aria-invalid="true" у поля

```html
<label class="ui-field"><input name="name" placeholder="Имя"><small>Как в документе</small></label>
<label class="ui-field"><input name="flat2" placeholder="Квартира" aria-invalid="true"><small>Введите номер квартиры</small></label>
<label class="ui-field"><input value="Россия" disabled><small>Менять нельзя</small></label>
```

### 31. Большое поле

```html
<label class="ui-field"><textarea rows="3" maxlength="200" name="comment">Позвоните за 10 минут</textarea><small><span>Комментарий</span><span data-left>21 из 200</span></small></label>
```

### 32. Поиск

```html
<label class="ui-search"><i class="ui-i" data-i="search"></i><input type="search" placeholder="Найти" aria-label="Поиск"></label>
```

### 33. Автодополнение

Начните печатать «Вла». Список слов лежит прямо в разметке

```html
<div class="ui-suggest" data-suggest>
  <label class="ui-search"><i class="ui-i" data-i="search"></i><input type="search" placeholder="Город" aria-label="Город" autocomplete="off"></label>
  <div class="ui-list ui-drop" hidden>
    <button type="button" class="ui-opt">Владивосток</button>
    <button type="button" class="ui-opt">Владикавказ</button>
    <button type="button" class="ui-opt">Владимир</button>
    <button type="button" class="ui-opt">Москва</button>
    <button type="button" class="ui-opt">Находка</button>
    <button type="button" class="ui-opt">Уссурийск</button>
    <button type="button" class="ui-opt">Хабаровск</button>
  </div>
</div>
```

### 34. Пароль

Нажмите на квадратики и печатайте

```html
<div class="ui-secret" data-secret>
  <div class="ui-dots" aria-hidden="true"></div>
  <small></small>
  <input type="password" name="password" minlength="8" maxlength="64" autocomplete="current-password" aria-label="Пароль">
  <button type="button" class="ui-ib" data-eye aria-label="Показать пароль"><i class="ui-i" data-i="eyeoff"></i></button>
</div>
```

### 35. Телефон

Флаг меняется сам, когда печатают код. Нажмите на флаг, чтобы выбрать страну

```html
<div class="ui-phone" data-phone data-value="+7900">
  <div class="ui-phone-row"><label class="ui-phone-in"><input type="tel" inputmode="tel" autocomplete="tel" placeholder="+" aria-label="Телефон"></label></div>
  <small class="ui-phone-name"></small>
  <input type="hidden" name="phone">
</div>
```

### 36. Код из SMS

Нажмите и печатайте. Когда код набран, приходит событие ui:done

```html
<div class="ui-code" data-code><input type="text" name="code" inputmode="numeric" autocomplete="one-time-code" maxlength="5" aria-label="Код из SMS"></div>
```

### 38. Цифровая клавиатура

Число знаков стоит в data-keypad. Когда код набран, приходит событие ui:done

```html
<div data-keypad="4" role="group" aria-label="Код входа"></div>
```

### 39. Загрузка файла

Выбранные файлы появляются в списке сами. Отправку на сервер пишет проект

```html
<div data-upload>
  <label class="ui-btn ui-wide"><i class="ui-i" data-i="plus"></i>Выбрать файл<input class="ui-sr" type="file" name="files" multiple></label>
  <div data-files>
    <div class="ui-line"><i class="ui-i" data-i="file"></i><span>договор.pdf<small>2 МБ</small></span><i class="ui-ok">Готово</i></div>
  </div>
</div>
```


## Содержимое

### 40. Карточка

Плитка, две в ряд. Для списка добавьте к ui-cards класс is-list. Фото ставят внутрь ui-photo: <img src="…" alt="…">

```html
<div class="ui-cards">
<article class="ui-card">
  <div class="ui-photo"></div>
  <button type="button" class="ui-ib ui-ib--heart ui-like" data-press aria-pressed="false" aria-label="В избранное"><i class="ui-i" data-i="heart"></i></button>
  <div class="ui-plate">
    <b>Название</b><small>подробности</small>
    <div class="ui-buy">
      <i>Цена</i>
      <button type="button" class="ui-add" aria-label="Добавить"><i class="ui-i ui-i--s" data-i="plus"></i></button>
      <div class="ui-count" data-min="0" data-max="99">
        <button type="button" data-step="-1" aria-label="Меньше"><i class="ui-i ui-i--s" data-i="minus"></i></button>
        <b aria-live="polite">0</b>
        <button type="button" data-step="1" aria-label="Больше"><i class="ui-i ui-i--s" data-i="plus"></i></button>
      </div>
    </div>
  </div>
</article>
<article class="ui-card">
  <div class="ui-photo"></div>
  <button type="button" class="ui-ib ui-ib--heart ui-like" data-press aria-pressed="false" aria-label="В избранное"><i class="ui-i" data-i="heart"></i></button>
  <div class="ui-plate">
    <b>Название</b><small>подробности</small>
    <div class="ui-buy">
      <i>Цена</i>
      <button type="button" class="ui-add" aria-label="Добавить"><i class="ui-i ui-i--s" data-i="plus"></i></button>
      <div class="ui-count" data-min="0" data-max="99">
        <button type="button" data-step="-1" aria-label="Меньше"><i class="ui-i ui-i--s" data-i="minus"></i></button>
        <b aria-live="polite">1</b>
        <button type="button" data-step="1" aria-label="Больше"><i class="ui-i ui-i--s" data-i="plus"></i></button>
      </div>
    </div>
  </div>
</article>
<article class="ui-card">
  <div class="ui-photo"></div>
  <button type="button" class="ui-ib ui-ib--heart ui-like" data-press aria-pressed="false" aria-label="В избранное"><i class="ui-i" data-i="heart"></i></button>
  <div class="ui-plate">
    <b>Название</b><small>подробности</small>
    <a class="ui-go" href="#">Открыть<i class="ui-i ui-i--s" data-i="next"></i></a>
  </div>
</article>
<article class="ui-card">
  <div class="ui-photo"></div>
  <button type="button" class="ui-ib ui-ib--heart ui-like" data-press aria-pressed="false" aria-label="В избранное"><i class="ui-i" data-i="heart"></i></button>
  <div class="ui-plate">
    <b>Название</b><small>подробности</small>
  </div>
</article>
</div>
```

### 40. Карточка: список и главная

```html
<div class="ui-cards is-list">
<article class="ui-card">
  <div class="ui-photo"></div>
  <button type="button" class="ui-ib ui-ib--heart ui-like" data-press aria-pressed="false" aria-label="В избранное"><i class="ui-i" data-i="heart"></i></button>
  <div class="ui-plate">
    <b>Название</b><small>подробности</small>
    <div class="ui-buy">
      <i>Цена</i>
      <button type="button" class="ui-add" aria-label="Добавить"><i class="ui-i ui-i--s" data-i="plus"></i></button>
      <div class="ui-count" data-min="0" data-max="99">
        <button type="button" data-step="-1" aria-label="Меньше"><i class="ui-i ui-i--s" data-i="minus"></i></button>
        <b aria-live="polite">0</b>
        <button type="button" data-step="1" aria-label="Больше"><i class="ui-i ui-i--s" data-i="plus"></i></button>
      </div>
    </div>
  </div>
</article>
<article class="ui-card">
  <div class="ui-photo"></div>
  <button type="button" class="ui-ib ui-ib--heart ui-like" data-press aria-pressed="false" aria-label="В избранное"><i class="ui-i" data-i="heart"></i></button>
  <div class="ui-plate">
    <b>Название</b><small>подробности</small>
    <div class="ui-buy">
      <i>Цена</i>
      <button type="button" class="ui-add" aria-label="Добавить"><i class="ui-i ui-i--s" data-i="plus"></i></button>
      <div class="ui-count" data-min="0" data-max="99">
        <button type="button" data-step="-1" aria-label="Меньше"><i class="ui-i ui-i--s" data-i="minus"></i></button>
        <b aria-live="polite">1</b>
        <button type="button" data-step="1" aria-label="Больше"><i class="ui-i ui-i--s" data-i="plus"></i></button>
      </div>
    </div>
  </div>
</article>
</div>
<article class="ui-card ui-card--main">
  <div class="ui-photo"></div>
  <button type="button" class="ui-ib ui-ib--heart ui-like" data-press aria-pressed="false" aria-label="В избранное"><i class="ui-i" data-i="heart"></i></button>
  <div class="ui-plate">
    <small>Главное</small><b>Название</b><small>подробности в одну или две строки</small>
    <div class="ui-buy">
      <i>Цена</i>
      <button type="button" class="ui-add" aria-label="Добавить"><i class="ui-i ui-i--s" data-i="plus"></i></button>
      <div class="ui-count" data-min="0" data-max="99">
        <button type="button" data-step="-1" aria-label="Меньше"><i class="ui-i ui-i--s" data-i="minus"></i></button>
        <b aria-live="polite">0</b>
        <button type="button" data-step="1" aria-label="Больше"><i class="ui-i ui-i--s" data-i="plus"></i></button>
      </div>
    </div>
  </div>
</article>
```

### 40. Карточка на большом экране

Наведите мышь: плашка раскроется

```html
<div class="ui-cards" style="grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 16px">
<article class="ui-card ui-card--big">
  <div class="ui-photo"></div>
  <button type="button" class="ui-ib ui-ib--heart ui-like" data-press aria-pressed="false" aria-label="В избранное"><i class="ui-i" data-i="heart"></i></button>
  <div class="ui-plate">
    <b>Название</b>
    <div class="ui-more"><div>
      <p>Подробности в одну или две строки, чтобы не открывать страницу</p>
      <dl><div><dt>Первое свойство</dt><dd>Значение</dd></div><div><dt>Второе свойство</dt><dd>Значение</dd></div></dl>
    </div></div>
    <div class="ui-buy">
      <i>Цена</i>
      <button type="button" class="ui-add" aria-label="Добавить"><i class="ui-i ui-i--s" data-i="plus"></i></button>
      <div class="ui-count" data-min="0" data-max="99">
        <button type="button" data-step="-1" aria-label="Меньше"><i class="ui-i ui-i--s" data-i="minus"></i></button>
        <b aria-live="polite">0</b>
        <button type="button" data-step="1" aria-label="Больше"><i class="ui-i ui-i--s" data-i="plus"></i></button>
      </div>
    </div>
  </div>
</article>
<article class="ui-card ui-card--big">
  <div class="ui-photo"></div>
  <button type="button" class="ui-ib ui-ib--heart ui-like" data-press aria-pressed="false" aria-label="В избранное"><i class="ui-i" data-i="heart"></i></button>
  <div class="ui-plate">
    <b>Название</b>
    <div class="ui-more"><div>
      <p>Подробности в одну или две строки, чтобы не открывать страницу</p>
      <dl><div><dt>Первое свойство</dt><dd>Значение</dd></div><div><dt>Второе свойство</dt><dd>Значение</dd></div></dl>
    </div></div>
    <div class="ui-buy">
      <i>Цена</i>
      <button type="button" class="ui-add" aria-label="Добавить"><i class="ui-i ui-i--s" data-i="plus"></i></button>
      <div class="ui-count" data-min="0" data-max="99">
        <button type="button" data-step="-1" aria-label="Меньше"><i class="ui-i ui-i--s" data-i="minus"></i></button>
        <b aria-live="polite">0</b>
        <button type="button" data-step="1" aria-label="Больше"><i class="ui-i ui-i--s" data-i="plus"></i></button>
      </div>
    </div>
  </div>
</article>
<article class="ui-card ui-card--big">
  <div class="ui-photo"></div>
  <button type="button" class="ui-ib ui-ib--heart ui-like" data-press aria-pressed="false" aria-label="В избранное"><i class="ui-i" data-i="heart"></i></button>
  <div class="ui-plate">
    <b>Название</b>
    <div class="ui-more"><div>
      <p>Подробности в одну или две строки, чтобы не открывать страницу</p>
      <dl><div><dt>Первое свойство</dt><dd>Значение</dd></div><div><dt>Второе свойство</dt><dd>Значение</dd></div></dl>
    </div></div>
    <div class="ui-buy">
      <i>Цена</i>
      <button type="button" class="ui-add" aria-label="Добавить"><i class="ui-i ui-i--s" data-i="plus"></i></button>
      <div class="ui-count" data-min="0" data-max="99">
        <button type="button" data-step="-1" aria-label="Меньше"><i class="ui-i ui-i--s" data-i="minus"></i></button>
        <b aria-live="polite">0</b>
        <button type="button" data-step="1" aria-label="Больше"><i class="ui-i ui-i--s" data-i="plus"></i></button>
      </div>
    </div>
  </div>
</article>
</div>
```

### 41. Строка списка

```html
<div class="ui-line">Название</div>
<div class="ui-line">Со значением<i>Да</i></div>
<a class="ui-line" href="#"><i class="ui-i" data-i="bell"></i>С иконкой<i class="ui-i ui-i--s" data-i="next"></i></a>
<div class="ui-line"><span class="ui-photo"></span><span>С картинкой<small>Подпись под названием</small></span></div>
```

### 42. Таблица

Нажмите на строку, чтобы выделить. Без data-rows таблица просто для чтения

```html
<table class="ui-table" data-rows>
  <thead><tr><th>Размер</th><th>Длина</th><th>Ширина</th></tr></thead>
  <tbody>
    <tr aria-selected="false"><td>S</td><td>68 см</td><td>50 см</td></tr>
    <tr aria-selected="true"><td>M</td><td>70 см</td><td>53 см</td></tr>
    <tr aria-selected="false"><td>L</td><td>72 см</td><td>56 см</td></tr>
    <tr aria-selected="false"><td>XL</td><td>74 см</td><td>59 см</td></tr>
  </tbody>
</table>
```

### 43. Раскрывающийся блок

```html
<details class="ui-acc" name="faq" open><summary>Первый вопрос<i class="ui-i ui-i--s" data-i="down"></i></summary><p>Короткий ответ в две строки, чтобы было видно, как раскрывается текст.</p></details>
<details class="ui-acc" name="faq"><summary>Второй вопрос<i class="ui-i ui-i--s" data-i="down"></i></summary><p>Короткий ответ в две строки, чтобы было видно, как раскрывается текст.</p></details>
<details class="ui-acc" name="faq"><summary>Третий вопрос<i class="ui-i ui-i--s" data-i="down"></i></summary><p>Короткий ответ в две строки, чтобы было видно, как раскрывается текст.</p></details>
```

### 44. Разделитель

Группы делит пустота в 32, без линий

```html
<div class="ui-line">Первая группа</div>
<div class="ui-gap"></div>
<div class="ui-line">Вторая группа</div>
<p class="ui-or">или</p>
```

### 45. Карусель

Листается стрелками, колесом или пальцем

```html
<section data-rail aria-label="Заголовок">
  <div class="ui-rail-top"><h2 class="ui-h2">Заголовок</h2><span class="ui-row"><button type="button" class="ui-ib" data-scroll="-1" aria-label="Назад"><i class="ui-i" data-i="back"></i></button><button type="button" class="ui-ib" data-scroll="1" aria-label="Вперёд"><i class="ui-i" data-i="next"></i></button></span></div>
  <div class="ui-rail" tabindex="0">
<article class="ui-card ui-card--big">
  <div class="ui-photo"></div>
  <button type="button" class="ui-ib ui-ib--heart ui-like" data-press aria-pressed="false" aria-label="В избранное"><i class="ui-i" data-i="heart"></i></button>
  <div class="ui-plate">
    <b>Название</b>
    <div class="ui-more"><div>
      <p>Подробности в одну или две строки, чтобы не открывать страницу</p>
      <dl><div><dt>Первое свойство</dt><dd>Значение</dd></div><div><dt>Второе свойство</dt><dd>Значение</dd></div></dl>
    </div></div>
    <div class="ui-buy">
      <i>Цена</i>
      <button type="button" class="ui-add" aria-label="Добавить"><i class="ui-i ui-i--s" data-i="plus"></i></button>
      <div class="ui-count" data-min="0" data-max="99">
        <button type="button" data-step="-1" aria-label="Меньше"><i class="ui-i ui-i--s" data-i="minus"></i></button>
        <b aria-live="polite">0</b>
        <button type="button" data-step="1" aria-label="Больше"><i class="ui-i ui-i--s" data-i="plus"></i></button>
      </div>
    </div>
  </div>
</article>
<article class="ui-card ui-card--big">
  <div class="ui-photo"></div>
  <button type="button" class="ui-ib ui-ib--heart ui-like" data-press aria-pressed="false" aria-label="В избранное"><i class="ui-i" data-i="heart"></i></button>
  <div class="ui-plate">
    <b>Название</b>
    <div class="ui-more"><div>
      <p>Подробности в одну или две строки, чтобы не открывать страницу</p>
      <dl><div><dt>Первое свойство</dt><dd>Значение</dd></div><div><dt>Второе свойство</dt><dd>Значение</dd></div></dl>
    </div></div>
    <div class="ui-buy">
      <i>Цена</i>
      <button type="button" class="ui-add" aria-label="Добавить"><i class="ui-i ui-i--s" data-i="plus"></i></button>
      <div class="ui-count" data-min="0" data-max="99">
        <button type="button" data-step="-1" aria-label="Меньше"><i class="ui-i ui-i--s" data-i="minus"></i></button>
        <b aria-live="polite">0</b>
        <button type="button" data-step="1" aria-label="Больше"><i class="ui-i ui-i--s" data-i="plus"></i></button>
      </div>
    </div>
  </div>
</article>
<article class="ui-card ui-card--big">
  <div class="ui-photo"></div>
  <button type="button" class="ui-ib ui-ib--heart ui-like" data-press aria-pressed="false" aria-label="В избранное"><i class="ui-i" data-i="heart"></i></button>
  <div class="ui-plate">
    <b>Название</b>
    <div class="ui-more"><div>
      <p>Подробности в одну или две строки, чтобы не открывать страницу</p>
      <dl><div><dt>Первое свойство</dt><dd>Значение</dd></div><div><dt>Второе свойство</dt><dd>Значение</dd></div></dl>
    </div></div>
    <div class="ui-buy">
      <i>Цена</i>
      <button type="button" class="ui-add" aria-label="Добавить"><i class="ui-i ui-i--s" data-i="plus"></i></button>
      <div class="ui-count" data-min="0" data-max="99">
        <button type="button" data-step="-1" aria-label="Меньше"><i class="ui-i ui-i--s" data-i="minus"></i></button>
        <b aria-live="polite">0</b>
        <button type="button" data-step="1" aria-label="Больше"><i class="ui-i ui-i--s" data-i="plus"></i></button>
      </div>
    </div>
  </div>
</article>
<article class="ui-card ui-card--big">
  <div class="ui-photo"></div>
  <button type="button" class="ui-ib ui-ib--heart ui-like" data-press aria-pressed="false" aria-label="В избранное"><i class="ui-i" data-i="heart"></i></button>
  <div class="ui-plate">
    <b>Название</b>
    <div class="ui-more"><div>
      <p>Подробности в одну или две строки, чтобы не открывать страницу</p>
      <dl><div><dt>Первое свойство</dt><dd>Значение</dd></div><div><dt>Второе свойство</dt><dd>Значение</dd></div></dl>
    </div></div>
    <div class="ui-buy">
      <i>Цена</i>
      <button type="button" class="ui-add" aria-label="Добавить"><i class="ui-i ui-i--s" data-i="plus"></i></button>
      <div class="ui-count" data-min="0" data-max="99">
        <button type="button" data-step="-1" aria-label="Меньше"><i class="ui-i ui-i--s" data-i="minus"></i></button>
        <b aria-live="polite">0</b>
        <button type="button" data-step="1" aria-label="Больше"><i class="ui-i ui-i--s" data-i="plus"></i></button>
      </div>
    </div>
  </div>
</article>
<article class="ui-card ui-card--big">
  <div class="ui-photo"></div>
  <button type="button" class="ui-ib ui-ib--heart ui-like" data-press aria-pressed="false" aria-label="В избранное"><i class="ui-i" data-i="heart"></i></button>
  <div class="ui-plate">
    <b>Название</b>
    <div class="ui-more"><div>
      <p>Подробности в одну или две строки, чтобы не открывать страницу</p>
      <dl><div><dt>Первое свойство</dt><dd>Значение</dd></div><div><dt>Второе свойство</dt><dd>Значение</dd></div></dl>
    </div></div>
    <div class="ui-buy">
      <i>Цена</i>
      <button type="button" class="ui-add" aria-label="Добавить"><i class="ui-i ui-i--s" data-i="plus"></i></button>
      <div class="ui-count" data-min="0" data-max="99">
        <button type="button" data-step="-1" aria-label="Меньше"><i class="ui-i ui-i--s" data-i="minus"></i></button>
        <b aria-live="polite">0</b>
        <button type="button" data-step="1" aria-label="Больше"><i class="ui-i ui-i--s" data-i="plus"></i></button>
      </div>
    </div>
  </div>
</article>
  </div>
</section>
```

### 46. Галерея

Большое фото меняется само. data-src у кнопки задаёт крупный файл

```html
<div class="ui-gallery">
  <div class="ui-photo"></div>
  <div class="ui-thumbs" data-one role="group" aria-label="Фото">
    <button type="button" aria-pressed="true" aria-label="Фото 1"><span class="ui-photo"></span></button>
    <button type="button" aria-pressed="false" aria-label="Фото 2"><span class="ui-photo"></span></button>
    <button type="button" aria-pressed="false" aria-label="Фото 3"><span class="ui-photo"></span></button>
    <button type="button" aria-pressed="false" aria-label="Фото 4"><span class="ui-photo"></span></button>
  </div>
</div>
```

### 47. Изображение

Грузится, готово, не вышло

```html
<div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px">
  <div class="ui-pic ui-skel" aria-label="Грузится"></div>
  <div class="ui-pic ui-photo"></div>
  <div class="ui-pic ui-pic--bad" role="img" aria-label="Не загрузилось"><i class="ui-i" data-i="image"></i></div>
</div>
```

### 48. Аватар

Буква, фото, никого, несколько человек

```html
<div class="ui-row" style="gap: 16px">
  <span class="ui-ava">А</span>
  <span class="ui-ava ui-photo"></span>
  <span class="ui-ava"><i class="ui-i" data-i="user"></i></span>
  <span class="ui-avas"><span class="ui-ava">А</span><span class="ui-ava">Л</span><span class="ui-ava">+3</span></span>
</div>
```

### 49. Бейдж и статус

Главное на капсуле, в строке без неё

```html
<div class="ui-row" style="gap: 12px">
  <span class="ui-badge"><i class="ui-i" data-i="bell"></i><sup class="ui-num">3</sup></span>
  <span class="ui-tag">Новинка</span><span class="ui-tag ui-ok">Готово</span><span class="ui-tag ui-bad">Ошибка</span>
</div>
<div class="ui-row" style="gap: 20px">
  <span class="ui-state ui-ok"><i class="ui-i ui-i--s" data-i="check"></i>Готово</span><span class="ui-state"><i class="ui-i ui-i--s" data-i="refresh"></i>В работе</span><span class="ui-state ui-bad"><i class="ui-i ui-i--s" data-i="close"></i>Ошибка</span>
</div>
```

### 50. График

--max наибольшее число, --n значение. Нажатие на столбик даёт ui:change

```html
<div class="ui-bars" data-one role="group" aria-label="По дням" style="--max: 31">
  <button type="button" data-value="12" aria-label="Пн, 12" aria-pressed="false" style="--n: 12">Пн</button>
  <button type="button" data-value="9" aria-label="Вт, 9" aria-pressed="false" style="--n: 9">Вт</button>
  <button type="button" data-value="23" aria-label="Ср, 23" aria-pressed="false" style="--n: 23">Ср</button>
  <button type="button" data-value="20" aria-label="Чт, 20" aria-pressed="false" style="--n: 20">Чт</button>
  <button type="button" data-value="4" aria-label="Пт, 4" aria-pressed="false" style="--n: 4">Пт</button>
  <button type="button" data-value="31" aria-label="Сб, 31" aria-pressed="true" style="--n: 31">Сб</button>
  <button type="button" data-value="13" aria-label="Вс, 13" aria-pressed="false" style="--n: 13">Вс</button>
</div>
<div class="ui-lines" style="--max: 52">
  <div style="--n: 52"><span>Первый</span><span>52</span></div>
  <div style="--n: 31"><span>Второй</span><span>31</span></div>
  <div style="--n: 19"><span>Третий</span><span>19</span></div>
</div>
```

### 51. Стили длинного текста

```html
<article class="ui-article">
  <h2>Заголовок статьи</h2>
  <p>Обычный абзац. Строка не длиннее семидесяти знаков, чтобы глаз не терял начало следующей.</p>
  <h3>Подзаголовок</h3>
  <ul><li>Первый пункт списка</li><li>Второй пункт списка</li></ul>
  <p>Ссылка лежит в пилюле: <a class="ui-link" href="#link3">как мы работаем</a>. Так её видно сразу.</p>
</article>
```

### 52. QR-код входа

Код рисуется сам из data-qr. В середине замок: вместо него можно поставить логотип, <img src="logo.svg" alt="">. data-seconds задаёт, сколько код живёт; без него рамки нет

```html
<div class="ui-qr" data-qr="https://aoveeo.github.io/ui" data-seconds="60" data-label="QR-код для входа"><i class="ui-i" data-i="lock"></i></div>
<div class="ui-qr-text"><h3>Вход по коду</h3><p>Наведите камеру телефона</p></div>
```

### 52. QR-код: состояния

Меняют из кода: UI.qr(элемент, { state: "scanned" }), "done" или "expired". Новый код: UI.qr(элемент, { text: "…" }). Кнопка «Обновить» даёт событие ui:renew

```html
<div class="ui-row" style="gap: 24px 16px; align-items: flex-start">
  <div style="width: 160px"><div class="ui-qr" data-qr="https://aoveeo.github.io/ui" data-seconds="60"><b style="font-size: 22px">A</b></div><p class="ui-quiet" style="text-align: center; margin-top: 12px">С логотипом</p></div>
  <div style="width: 160px"><div class="ui-qr" data-qr="https://aoveeo.github.io/ui" data-seconds="60" data-state="scanned"><i class="ui-i" data-i="lock"></i></div><p class="ui-quiet" style="text-align: center; margin-top: 12px">Отсканирован</p></div>
  <div style="width: 160px"><div class="ui-qr" data-qr="https://aoveeo.github.io/ui" data-seconds="60" data-state="done"><i class="ui-i" data-i="lock"></i></div><p class="ui-quiet" style="text-align: center; margin-top: 12px">Вошли</p></div>
  <div style="width: 160px"><div class="ui-qr" data-qr="https://aoveeo.github.io/ui" data-seconds="60" data-state="expired"><i class="ui-i" data-i="lock"></i></div><p class="ui-quiet" style="text-align: center; margin-top: 12px">Устарел</p></div>
</div>
```


## Окна и сообщения

### 53. Диалог

Нажмите «Удалить файл». Ответ читают из события close: dialog.returnValue равен yes

```html
<button type="button" class="ui-txt ui-txt--bad" data-open-dialog="remove">Удалить файл</button>
<dialog class="ui-win" id="remove" aria-labelledby="remove-t">
  <h2 id="remove-t">Удалить файл?</h2>
  <p>Вернуть его не получится.</p>
  <div class="ui-two">
    <button type="button" class="ui-txt" data-close>Отмена</button>
    <button type="button" data-close="yes" class="ui-btn ui-btn--bad">Удалить</button>
  </div>
</dialog>
```

### 54. Нижняя шторка

Выезжает снизу. Закрывается нажатием на экран над ней

```html
<button type="button" class="ui-btn" data-open-dialog="way-sheet">Открыть шторку</button>
<dialog class="ui-win ui-sheet" id="way-sheet" aria-labelledby="way-sheet-t">
  <h2 id="way-sheet-t">Доставка</h2>
  <div class="ui-line">Курьер<i>Завтра</i></div>
  <div class="ui-line">Самовывоз<i>Сегодня</i></div>
  <button type="button" class="ui-btn ui-wide" data-close>Выбрать</button>
</dialog>
```

### 55. Меню действий

```html
<div class="ui-pop">
  <button type="button" class="ui-ib" data-toggle="acts" aria-expanded="false" aria-haspopup="menu" aria-label="Действия"><i class="ui-i" data-i="more"></i></button>
  <div class="ui-list ui-drop" id="acts" role="menu" hidden>
    <button type="button" class="ui-opt" role="menuitem" data-close>Поделиться<i class="ui-i ui-i--s" data-i="share"></i></button>
    <button type="button" class="ui-opt" role="menuitem" data-close>Скопировать<i class="ui-i ui-i--s" data-i="copy"></i></button>
    <button type="button" class="ui-opt" role="menuitem" data-close>Изменить<i class="ui-i ui-i--s" data-i="edit"></i></button>
    <button type="button" class="ui-opt ui-opt--bad" role="menuitem" data-close>Удалить<i class="ui-i ui-i--s" data-i="trash"></i></button>
  </div>
</div>
```

### 56. Подсказка

```html
<div class="ui-help">Настройка<button type="button" class="ui-ib" data-toggle="tip" aria-expanded="true" aria-label="Что это">?</button></div>
<div class="ui-tip" id="tip">Коротко о том, что делает эта настройка и когда она нужна.</div>
```

### 57. Всплывающая панель

```html
<div class="ui-pop">
  <button type="button" class="ui-btn" data-toggle="share" aria-expanded="false">Поделиться</button>
  <div class="ui-win ui-drop" id="share" hidden>
    <h3>Ссылка на страницу</h3>
    <p>Её увидит любой, у кого она есть.</p>
    <div class="ui-two">
      <button type="button" class="ui-txt" data-close>Закрыть</button>
      <button type="button" class="ui-btn">Скопировать</button>
    </div>
  </div>
</div>
```

### 58. Всплывающее уведомление

Показать из кода: UI.toast('Сохранено', { action: 'Отменить', onAction() { … } }). Нажмите «Отменить», чтобы увидеть

```html
<div class="ui-toast"><i class="ui-i ui-ok" data-i="check"></i><b>Сохранено</b><button type="button" class="ui-txt" onclick="UI.toast('Отменено', { icon: 'info', kind: 'quiet' })">Отменить</button></div>
```

### 59. Плашка-предупреждение

```html
<div class="ui-stack">
  <div class="ui-note"><i class="ui-i ui-bad" data-i="warn"></i><span><b>Нет связи</b><small>Показываем то, что сохранили раньше</small></span></div>
  <div class="ui-note"><i class="ui-i" data-i="info"></i><span><b>Скоро обновление</b><small>Займёт около минуты</small></span></div>
  <div class="ui-note"><i class="ui-i ui-ok" data-i="check"></i><span><b>Почта подтверждена</b><small>Теперь можно войти с неё</small></span></div>
</div>
```

### 60. Окно согласия с cookie

Ответ запоминается в браузере, второй раз окно не появится. Прочитать: UI.cookie()

```html
<section class="ui-win ui-cookie" aria-label="Согласие">
  <h3>Можно собирать статистику?</h3>
  <p>Она подсказывает, что исправить. Сайт работает и без неё. <a class="ui-link" href="#cookie">Настроить</a></p>
  <div class="ui-two ui-two--same">
    <button type="button" class="ui-btn" data-answer="no">Нет</button>
    <button type="button" class="ui-btn" data-answer="yes">Да</button>
  </div>
</section>
```


## Состояния экрана

### 61. Индикатор загрузки

```html
<svg class="ui-load" viewBox="0 0 48 48" role="img" aria-label="Загрузка"><rect x="2.5" y="2.5" width="43" height="43" rx="14.8"/><rect x="2.5" y="2.5" width="43" height="43" rx="14.8" pathLength="100"/></svg>
```

### 62. Полоса прогресса

--v задаёт, сколько готово

```html
<div class="ui-progress" role="progressbar" aria-valuenow="60" aria-valuemin="0" aria-valuemax="100" style="--v: 60%"><span>Загружаем</span><b>60 %</b></div>
<div class="ui-ring" role="progressbar" aria-valuenow="60" aria-valuemin="0" aria-valuemax="100" style="--v: 60"><svg viewBox="0 0 72 72"><rect x="3" y="3" width="66" height="66" rx="22.9"/><rect x="3" y="3" width="66" height="66" rx="22.9" pathLength="100"/></svg>60</div>
```

### 63. Скелет

```html
<div class="ui-line" style="min-height: 68px"><i class="ui-skel" style="width: 52px; height: 52px; border-radius: 20px"></i><span><i class="ui-skel" style="width: 170px"></i><i class="ui-skel" style="width: 110px; height: 12px; margin-top: 8px"></i></span></div>
<div class="ui-line" style="min-height: 68px"><i class="ui-skel" style="width: 52px; height: 52px; border-radius: 20px"></i><span><i class="ui-skel" style="width: 140px"></i><i class="ui-skel" style="width: 150px; height: 12px; margin-top: 8px"></i></span></div>
<div class="ui-line" style="min-height: 68px"><i class="ui-skel" style="width: 52px; height: 52px; border-radius: 20px"></i><span><i class="ui-skel" style="width: 160px"></i><i class="ui-skel" style="width: 90px; height: 12px; margin-top: 8px"></i></span></div>
```

### 64. Пусто

```html
<div class="ui-empty">
  <i class="ui-i ui-i--l" data-i="file"></i>
  <h3>Пока пусто</h3>
  <p>Здесь появится то, что вы добавите</p>
  <button type="button" class="ui-btn">Добавить</button>
</div>
```

### 65. Ошибка

```html
<div class="ui-empty">
  <i class="ui-i ui-i--l ui-bad" data-i="warn"></i>
  <h3>Не получилось</h3>
  <p>Проверьте связь и попробуйте ещё раз</p>
  <button type="button" class="ui-btn">Повторить</button>
</div>
```

### 66. Успех

```html
<div class="ui-empty">
  <i class="ui-i ui-i--l ui-ok" data-i="check"></i>
  <h3>Готово</h3>
  <p>Всё сохранено</p>
  <button type="button" class="ui-btn">Закрыть</button>
</div>
```

### 67. Обновление потягиванием

Потяните пальцем вниз на телефоне. Приходит событие ui:refresh, конец загрузки сообщает event.detail.done()

```html
<div class="ui-pull" data-pull style="height: 180px">
  <svg class="ui-load ui-load--s" viewBox="0 0 48 48" role="img" aria-label="Загрузка"><rect x="2.5" y="2.5" width="43" height="43" rx="14.8"/><rect x="2.5" y="2.5" width="43" height="43" rx="14.8" pathLength="100"/></svg>
  <div>
    <div class="ui-line"><span>Первая строка<small>Подпись</small></span></div>
    <div class="ui-line"><span>Вторая строка<small>Подпись</small></span></div>
  </div>
</div>
```
