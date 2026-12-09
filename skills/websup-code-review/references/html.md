# Junior-0 / HTML

Критерии базовой валидности и оформления HTML.

---

## J0.HTML.01 — Имена тегов и атрибутов в нижнем регистре
rule: Все HTML-теги и атрибуты пишутся строчными буквами.
check: manual/regex
exceptions: SVG-атрибуты (viewBox, preserveAspectRatio и т.д.).
examples:
  bad: <DIV CLASS="a"></DIV>
  good: <div class="a"></div>
fix: Привести имена тегов и атрибутов к lower-case.
severity: J0

## J0.HTML.02 — Парные и одиночные теги используются корректно
rule: Парные теги имеют открывающий и закрывающий тег. Одиночные теги не имеют закрывающего тега и слеша.
check: manual/regex
exceptions: Нет.
examples:
  bad: <img></img>
  good: <img>
fix: Использовать корректный формат парных и одиночных тегов.
severity: J0

## J0.HTML.03 — Атрибут class идет сразу после имени тега
rule: Атрибут class располагается первым после имени тега.
check: manual
exceptions: Нет.
examples:
  bad: <div id="x" class="a"></div>
  good: <div class="a" id="x"></div>
fix: Переставить class на первое место после имени тега.
severity: J0

## J0.HTML.04 — Значения атрибутов в двойных кавычках
rule: Значения HTML-атрибутов записываются в двойных кавычках.
check: manual/regex
exceptions: Нет.
examples:
  bad: <img src='/path/'>
  good: <img src="/path/">
fix: Заменить одинарные кавычки на двойные.
severity: J0

## J0.HTML.05 — Вложенные кавычки в значениях атрибутов одинарные
rule: Если значение атрибута содержит кавычки, внутренние кавычки должны быть одинарными.
check: manual
exceptions: Нет.
examples:
  bad: <button onclick="show("menu")">button</button>
  good: <button onclick="show('menu')">button</button>
fix: Заменить внутренние кавычки на одинарные.
severity: J0

## J0.HTML.06 — Для img/video/iframe задан width и height без единиц
rule: Для тегов img, video, iframe указаны width и height в числовых значениях без единиц.
check: manual/regex
exceptions: Нет.
examples:
  bad: <img src="/x.jpg" width="100px" height="80px">
  good: <img src="/x.jpg" width="100" height="80">
fix: Указать width и height как числа без единиц.
severity: J0

## J0.HTML.07 — У формы задан корректный method
rule: Атрибут method содержит допустимый тип отправки данных (get или post).
check: manual/regex
exceptions: Нет.
examples:
  bad: <form method="send">
  good: <form method="post">
fix: Указать method="get" или method="post".
severity: J0

# Junior-1 / HTML

Критерии разметки на уровне junior-1.

---

## J1.HTML.01 — Ссылки и кнопки используются по назначению

rule: Ссылки `<a>` используются для навигации между страницами и по якорям, кнопки `<button>` — только для действий на
странице. У ссылок должен быть `href`, у кнопок — `type`.
check: manual/AST
exceptions: Ссылки, ведущие на самих себя, могут быть без `href`.
examples:
bad: <a onclick="openModal()">Открыть</a>
good: <button type="button" onclick="openModal()">Открыть</button>
fix: Использовать `<a>` для навигации и `<button>` для действий, задать `href` и `type`.
severity: J1

## J1.HTML.02 — Телефон и email размечены ссылками

rule: Телефон и email размечаются ссылками с `href="tel:..."` и `href="mailto:..."`.
check: manual/regex
exceptions: Нет.
examples:
bad: <span>+7 999 111-22-33</span>
good: <a href="tel:+79991112233">+7 999 111-22-33</a>
fix: Заменить текст на ссылку с `tel:` или `mailto:`.
severity: J1

## J1.HTML.03 — Подписи полей формы связаны с полями

rule: Подписи связаны с полями через оборачивающий `<label>` или через `for` + `id`. У поля не должно быть двух разных
подписей.
check: manual/AST
exceptions: Нет.
examples:
bad: Имя <input type="text" name="name">
good: <label>Имя <input type="text" name="name"></label>
fix: Привязать подпись к полю через `label` или `for`/`id`.
severity: J1

## J1.HTML.04 — Нет лишних оберток под декоративные элементы

rule: Лишние обертки и элементы, используемые только для оформления, не добавляются. Для декора используются
псевдоэлементы.
check: manual
exceptions: Нет.
examples:
bad: <span class="decor"></span>
good: .title::before { content: ""; }
fix: Удалить декоративные элементы из разметки и использовать псевдоэлементы.
severity: J1

## J1.HTML.05 — Нет дублирования разметки для разных версий

rule: Один и тот же элемент не дублируется в разметке для мобильной/десктопной/планшетной версии.
check: manual
exceptions: Элементы, которые намеренно скрываются/показываются в разных версиях.
examples:
bad: Два одинаковых блока для mobile и desktop.
good: Один блок с адаптивными стилями.
fix: Оставить один экземпляр элемента и адаптировать его стилями.
severity: J1

## J1.HTML.06 — Адаптивность проверяется на устройствах

rule: Адаптивность работает на планшетах и мобильных устройствах, не только при изменении ширины окна браузера.
check: manual
exceptions: Нет.
examples:
bad: Работает только при ресайзе в десктопном браузере.
good: Корректное отображение на реальных устройствах или эмуляции.
fix: Проверить и исправить адаптивные стили для реальных устройств.
severity: J1

## J1.HTML.07 — Кадрирование контентных изображений через picture

rule: Контентные изображения с разными версиями кадрирования подключаются через `<picture>` и `source`.
check: manual/AST
exceptions: Нет.
examples:
bad: <img src="photo-desktop.jpg">
good: <picture>...</picture>
fix: Использовать `<picture>` с `source` и `media`.
severity: J1

## J1.HTML.08 — Размеры векторных изображений заданы в HTML

rule: Для векторных изображений (SVG) указаны `width` и `height` без `px`, целыми числами. Для адаптивных изображений в
`<picture>` размеры в `img` можно не задавать.
check: manual/regex
exceptions: Адаптивные изображения с разными размерами и пропорциями в `<picture>`.
examples:
bad: <img src="icon.svg" width="20px" height="20px">
good: <img src="icon.svg" width="20" height="20">
fix: Задать целые значения `width` и `height` без единиц измерения.
severity: J1

# Junior-2 / HTML

Критерии уровня junior-2 включают все требования junior-1 и дополнительные правила ниже.

---

## J2.HTML.01 — БЭМ-нейминг при правках и новых блоках

rule: При редактировании существующих блоков используется принятый в проекте стиль БЭМ-именования. При создании новых
блоков используется международный стиль `block__elem--mod`.
check: manual
exceptions: Нет.
examples:
bad: Новый блок с произвольным неймингом.
good: Новый блок в стиле `block__elem--mod`.
fix: Привести имена классов к принятому БЭМ-стилю.
severity: J2

## J2.HTML.02 — Нет ошибок методологии БЭМ

rule: Запрещены ошибки БЭМ: элемент без родительского блока; элемент у элемента; модификатор у модификатора; модификатор
без базового класса.
check: manual
exceptions: Нет.
examples:
bad: <div class="block__el1__el2"></div> <div class="block--mod"></div>
good: <div class="block__el1"></div> <div class="block block--mod"></div>
fix: Исправить структуру и классы по правилам БЭМ.
severity: J2

# Middle-0 / HTML

Критерии уровня middle-0 включают все требования junior-1 и junior-2, а также дополнительные правила ниже.

---

## M0.HTML.01 — Нативные интерактивные элементы
rule: Для интерактивных действий используются нативные элементы (`button`, `a`, `input`), а не `div`/`span` с обработчиками.
check: manual
exceptions: Сложные кастомные виджеты с полной ARIA-разметкой и поддержкой клавиатуры.
examples:
  bad: <div class="btn" onclick="submit()">Отправить</div>
  good: <button type="button" class="btn">Отправить</button>
fix: Заменить на нативный элемент или добавить полную ARIA-разметку и поддержку клавиатуры.
severity: M0

## M0.HTML.02 — ARIA не дублирует нативную семантику
rule: ARIA-атрибуты и роли используются корректно и не дублируют семантику, которую уже дает нативный тег.
check: manual
exceptions: Нет.
examples:
  bad: <button role="button" aria-pressed="undefined">
  good: <button aria-pressed="false">
fix: Убрать избыточные роли, оставить только необходимые ARIA-атрибуты с валидными значениями.
severity: M0

## M0.HTML.03 — Лендмарки используются по назначению
rule: Структурные элементы `header`, `main`, `nav`, `footer`, `aside` расставлены по назначению; `main` на странице один.
check: manual
exceptions: Нет.
examples:
  bad: Два <main> на странице; навигация в <div class="nav">.
  good: Один <main>, навигация в <nav>.
fix: Привести структуру страницы к корректным лендмаркам.
severity: M0

## M0.HTML.04 — Формы: label и корректные типы полей
rule: Каждое поле формы связано с `label` (for/id или вложение); используются корректные `type`, `autocomplete`, `inputmode` для типа данных.
check: manual
exceptions: Скрытые технические поля.
examples:
  bad: <input type="text" placeholder="Email">
  good: <label for="email">Email</label><input id="email" type="email" autocomplete="email">
fix: Связать поля с label и указать корректные атрибуты типа.
severity: M0

## M0.HTML.05 — Изображения не вызывают layout shift
rule: У изображений заданы размеры (`width`/`height` или aspect-ratio через CSS); второстепенные изображения грузятся с `loading="lazy"`.
check: manual
exceptions: Изображения, размер которых полностью контролируется CSS-контейнером.
examples:
  bad: <img src="photo.jpg" alt="Фото">
  good: <img src="photo.jpg" alt="Фото" width="800" height="600" loading="lazy">
fix: Добавить размеры и lazy-загрузку для некритичных изображений.
severity: M0

## M0.HTML.06 — JS-хуки отделены от стилевых классов
rule: Элементы, к которым обращается JavaScript, помечаются отдельными хуками (`data-*` атрибуты или префикс `js-`), а не стилевыми классами.
check: manual
exceptions: Принятая в проекте иная конвенция — тогда следовать ей.
examples:
  bad: document.querySelector(".card__title") для навешивания логики.
  good: document.querySelector("[data-card-title]") или ".js-card-title".
fix: Добавить отдельные хуки для JS и не завязывать логику на стилевые классы.
severity: M0

# Middle-1 / HTML

Критерии уровня middle-1 включают все требования предыдущих грейдов, а также дополнительные правила ниже.

---

## M1.HTML.01 — Управление фокусом в интерактивных виджетах
rule: Модальные окна, выпадающие меню и другие оверлеи управляют фокусом: фокус переносится внутрь при открытии, не выходит за пределы (focus trap) и возвращается на исходный элемент при закрытии.
check: manual
exceptions: Нет.
examples:
  bad: Модалка открывается, фокус остается на странице под ней.
  good: Фокус переносится в модалку, Escape закрывает, фокус возвращается на кнопку открытия.
fix: Реализовать перенос, ловушку и возврат фокуса.
severity: M1

## M1.HTML.02 — Скрипты не блокируют рендеринг
rule: Скрипты подключаются с `defer`/`async` или перед закрывающим `</body>`; блокирующих скриптов и стилей в критическом пути нет.
check: manual
exceptions: Скрипты, которые обязаны выполниться до рендеринга (например, установка темы).
examples:
  bad: <head><script src="app.js"></script></head>
  good: <head><script src="app.js" defer></script></head>
fix: Добавить defer/async или перенести подключение.
severity: M1

## M1.HTML.03 — Повторяющаяся разметка вынесена в переиспользуемые части
rule: Повторяющиеся блоки разметки вынесены в подключаемые файлы/компоненты/шаблоны, а не скопированы по страницам.
check: manual
exceptions: Нет.
examples:
  bad: Одна и та же карточка скопирована на пяти страницах.
  good: Карточка — отдельный подключаемый шаблон/компонент.
fix: Выделить общий блок и подключать его.
severity: M1

## M1.HTML.04 — Семантическая иерархия заголовков
rule: Заголовки h1–h6 образуют последовательную иерархию без пропусков уровней и не используются ради размера шрифта.
check: manual
exceptions: Нет.
examples:
  bad: <h1>…</h1> затем сразу <h4>…</h4> из-за размера.
  good: Последовательная иерархия, размер задается классами.
fix: Выстроить иерархию, стилизовать классами.
severity: M1
