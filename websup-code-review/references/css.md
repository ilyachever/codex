## Механические CSS-проверки уровня J0

В исходном каталоге junior-0/css.md повторены HTML-критерии из junior-0/html.md. Следующие четыре правила реализованы в auto-checks.js. В объявлениях CSS проверяются значения свойств с учётом исключений обработчика.

- J0.CSS.13 — буквы HEX-цвета в нижнем регистре.
- J0.CSS.14 — полная запись HEX, шесть или восемь цифр.
- J0.CSS.17 — ведущий ноль перед дробной частью, например 0.5.
- J0.CSS.21 — нулевые значения без единиц измерения; обработчик исключает пользовательские свойства CSS.

# Junior-1 / CSS & SCSS

Критерии оформления и архитектуры CSS/SCSS на уровне junior-1.

---

## J1.CSS.01 — Подключение стилей через link, без @import для своих стилей

rule: Основной стиль подключается через `<link rel="stylesheet">`. Собственные стили не подключаются через `@import`.
check: manual/regex
exceptions: `@import` допустим только для сторонних библиотек, если нет альтернативы.
examples:
bad: @import url("styles.css");
good: <link rel="stylesheet" href="styles.css">
fix: Подключить стили через `<link>` и убрать `@import` для своих файлов.
severity: J1

## J1.CSS.02 — Нет инлайновых стилей, кроме редких исключений

rule: Инлайновые стили (`style=""` и `<style>`) запрещены.
check: manual/regex
exceptions: Редкие случаи, когда значение стиля приходит из админки и задается индивидуально (например, позиционирование
изображений в слайдере).
examples:
bad: <section style="background-image: url('x.jpg')">
good: <section class="hero">
fix: Вынести инлайновые стили в CSS-класс. Если стиль задается из админки, оставить инлайн и задокументировать.
severity: J1

## J1.CSS.03 — Глобальные селекторы запрещены, кроме исключений

rule: Глобальные селекторы по типу элемента и универсальный селектор запрещены.
check: manual/regex
exceptions: `*`, `*::before`, `*::after` для box-sizing; `img` только для нормализации через `max-width` и `object-fit`;
`html` и `body`; `:root` только для кастомных свойств.
examples:
bad: p { margin: 0; }
good: .content p { margin: 0; }
fix: Ограничить стили классовыми селекторами и соблюдать исключения.
severity: J1

## J1.CSS.04 — Переменные для цветов, шрифтов и брейкпоинтов

rule: При использовании препроцессора цвета, семейства шрифтов и брейкпоинты выносятся в переменные.
check: manual
exceptions: Нет.
examples:
bad: color: #242424;
good: color: $text-color;
fix: Вынести повторяющиеся значения в переменные.
severity: J1

## J1.CSS.05 — Вложенность селекторов не более двух уровней

rule: Вложенность селекторов не превышает двух уровней.
check: manual/regex
exceptions: Псевдоклассы и псевдоэлементы не увеличивают уровень вложенности.
examples:
bad: .catalog .item .title { }
good: .item .title { }
fix: Упростить селектор, уменьшив глубину вложенности.
severity: J1

## J1.CSS.06 — Запрет селекторов по #id

rule: В CSS/SCSS не используются селекторы по `#id`.
check: manual/regex
exceptions: Нет.
examples:
bad: #header { }
good: .header { }
fix: Заменить `#id` на класс.
severity: J1

## J1.CSS.07 — !important только при конфликте специфичности

rule: `!important` используется только для решения конфликтов специфичности, когда нет другого безопасного решения.
check: manual
exceptions: Нет.
examples:
bad: color: red !important;
good: color: red; /* без !important */
fix: Переписать селектор или структуру, чтобы избежать `!important`.
severity: J1

## J1.CSS.08 — Шрифты подключены локально

rule: Шрифты подключаются локально, форматы — `woff2` и `woff`.
check: manual
exceptions: Нет.
examples:
bad: @import url("https://fonts.googleapis.com/css2?family=Roboto");
good: @font-face { src: url("font.woff2") format("woff2"), url("font.woff") format("woff"); }
fix: Переключиться на локальные файлы шрифтов в форматах woff2/woff.
severity: J1

## J1.CSS.09 — Fallback-цепочка для font-family

rule: В `font-family` указаны альтернативные шрифты и тип семейства в конце списка.
check: manual/regex
exceptions: Нет.
examples:
bad: font-family: "Roboto";
good: font-family: "Roboto", "Arial", sans-serif;
fix: Добавить веб-безопасный шрифт и тип семейства в конец списка.
severity: J1

## J1.CSS.10 — Фоновый цвет для блоков с фоновым изображением

rule: Для блока с фоновым изображением указан фоновый цвет, контрастный тексту (или предусмотренный макетом).
check: manual
exceptions: Нет.
examples:
bad: .hero { background-image: url("x.jpg"); }
good: .hero { background-color: #000000; background-image: url("x.jpg"); }
fix: Добавить фоновой цвет, обеспечивающий читаемость текста.
severity: J1

# Junior-2 / CSS & SCSS

Критерии уровня junior-2 включают все требования junior-1 и дополнительные правила ниже.

---

## J2.CSS.01 — Структура SCSS по блокам и импорты в главный файл

rule: При использовании препроцессора каждый БЭМ-блок вынесен в отдельный файл. Глобальные стили (минимум) описаны в
одном отдельном файле. Все файлы импортируются в главный стилевой файл, который компилируется в CSS.
check: manual
exceptions: Нет.
examples:
bad: Все блоки в одном файле без структуры.
good: Каждый блок в своем файле и импорт в основной файл.
fix: Разнести блоки по файлам и подключить их в главный файл.
severity: J2

## J2.CSS.02 — Запрет функций изменения цвета

rule: Цветовые функции для изменения цветов в коде не используются.
check: manual/regex
exceptions: Нет.
examples:
bad: color: lighten($color, 10%);
good: color: $color;
fix: Удалить color-функции и использовать готовые значения/переменные.
severity: J2

## J2.CSS.03 — Родительский селектор & только для псевдоэлементов/псевдоклассов/модификаторов

rule: Родительский селектор `&` используется только для псевдоэлементов, псевдоклассов и модификаторов.
check: manual/regex
exceptions: Нет.
examples:
bad: .block { & .child { } }
good: .block { &--mod { } }
fix: Использовать `&` только для псевдо- и модификаторов.
severity: J2

## J2.CSS.04 — Запрет @extend

rule: Расширения `@extend` не используются.
check: manual/regex
exceptions: Нет.
examples:
bad: @extend %placeholder;
good: @mixin name { } @include name;
fix: Заменить `@extend` на миксины или явные классы.
severity: J2

## J2.CSS.05 — Видимое активное состояние интерактивных элементов

rule: У интерактивных элементов есть активное состояние при нажатии и при фокусе с клавиатуры.
check: manual
exceptions: Нет.
examples:
bad: Нет стилей для :hover и :active.
good: Определены стили для :hover и :active.
fix: Добавить состояния :hover и :active.
severity: J2

## J2.CSS.06 — Оптимизация загрузки шрифтов

rule: Выполнена оптимизация загрузки шрифтов.
check: manual
exceptions: Нет.
examples:
bad: Шрифты загружаются без preload и font-display.
good: Используются preload и font-display: swap.
fix: Добавить оптимизации (preload, font-display).
severity: J2

# Middle-0 / CSS & SCSS

Критерии уровня middle-0 включают все требования junior-1 и junior-2, а также дополнительные правила ниже.

---

## M0.CSS.01 — Нет магических значений
rule: Повторяющиеся размеры, отступы, цвета и брейкпоинты вынесены в переменные/токены проекта, а не захардкожены по месту.
check: manual
exceptions: Уникальные одноразовые значения, привязанные к конкретному макету.
examples:
  bad: margin-top: 37px; color: #3f51b5;
  good: margin-top: $spacing-lg; color: $color-primary;
fix: Вынести значения в переменные и переиспользовать.
severity: M0

## M0.CSS.02 — Низкая специфичность: без !important и id-селекторов
rule: Стили не используют `!important` и селекторы по id; специфичность держится минимальной.
check: manual/regex
exceptions: Переопределение inline-стилей сторонних библиотек, которые нельзя изменить.
examples:
  bad: #header .menu li a { color: red !important; }
  good: .menu__link { color: red; }
fix: Переписать на классы с низкой специфичностью, убрать !important.
severity: M0

## M0.CSS.03 — Повторяющиеся наборы свойств вынесены в миксины/плейсхолдеры
rule: Повторяющиеся группы свойств (обрезка текста, центрирование, скрытие и т.п.) вынесены в миксины или утилитарные классы.
check: manual
exceptions: Нет.
examples:
  bad: Один и тот же набор из 4+ свойств в нескольких блоках.
  good: @mixin text-ellipsis; @include text-ellipsis;
fix: Выделить общий набор свойств в миксин и переиспользовать.
severity: M0

## M0.CSS.04 — Единые брейкпоинты из переменных
rule: Media-запросы используют брейкпоинты из общих переменных/миксинов проекта, а не произвольные значения по месту.
check: manual/regex
exceptions: Точечные фиксы под конкретный контент, согласованные в проекте.
examples:
  bad: @media (max-width: 843px) { }
  good: @media (max-width: $breakpoint-md) { } или @include respond-to(md);
fix: Использовать общие брейкпоинты проекта.
severity: M0

## M0.CSS.05 — Анимации только через transform и opacity
rule: Анимации и переходы выполняются через `transform` и `opacity`, а не через layout-свойства (width, height, top, left, margin).
check: manual/regex
exceptions: Анимация свойств, которые невозможно заменить transform (например, height для аккордеона без JS).
examples:
  bad: transition: left 0.3s;
  good: transition: transform 0.3s;
fix: Переписать анимацию на transform/opacity.
severity: M0

## M0.CSS.06 — Нет мертвого CSS после правок
rule: При изменении разметки неиспользуемые селекторы и свойства удаляются, а не остаются в коде.
check: manual
exceptions: Нет.
examples:
  bad: Стили для удаленного из разметки блока остались в SCSS.
  good: Вместе с разметкой удалены соответствующие стили.
fix: Найти и удалить неиспользуемые селекторы.
severity: M0

# Middle-1 / CSS & SCSS

Критерии уровня middle-1 включают все требования предыдущих грейдов, а также дополнительные правила ниже.

---

## M1.CSS.01 — Соблюдена архитектура стилей проекта
rule: Новые стили размещаются согласно принятой в проекте архитектуре слоев (настройки/инструменты/база/компоненты/утилиты); смешивание уровней в одном файле запрещено.
check: manual
exceptions: Нет.
examples:
  bad: Переменные и стили конкретного компонента в одном файле.
  good: Переменные в слое настроек, компонент — в своем файле слоя компонентов.
fix: Разнести стили по слоям архитектуры.
severity: M1

## M1.CSS.02 — Темы и состояния через кастомные свойства
rule: Значения, зависящие от темы или состояния блока, выражены через CSS custom properties, а не дублированием наборов правил.
check: manual
exceptions: Поддержка браузеров без custom properties, если она требуется проектом.
examples:
  bad: .card--dark { background: #222; color: #eee; } с копией всех правил.
  good: .card { background: var(--card-bg); } .card--dark { --card-bg: #222; }
fix: Выразить вариации через переменные, а не копии правил.
severity: M1

## M1.CSS.03 — Стили компонента изолированы
rule: Стили блока не протекают наружу и не зависят от контекста: нет селекторов по тегам-потомкам без класса и переопределения чужих блоков извне.
check: manual
exceptions: Стили контентных зон (wysiwyg), где классы недоступны.
examples:
  bad: .card div { } .sidebar .card__title { color: red; }
  good: .card__body { } .card__title--accent { color: red; }
fix: Стилизовать через собственные элементы/модификаторы блока.
severity: M1

## M1.CSS.04 — Нет тяжелых и хрупких селекторов
rule: Не используются длинные цепочки вложенности (4+), универсальный селектор в потомках и селекторы по атрибутам стилевых классов.
check: manual/regex
exceptions: Нет.
examples:
  bad: .page .content .list li a span { }
  good: .list__link-text { }
fix: Заменить цепочку на прямой класс элемента.
severity: M1
