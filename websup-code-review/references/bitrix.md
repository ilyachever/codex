# Junior-1 / Bitrix

Критерии разработки шаблонов и компонентов Bitrix.

---

## J1.BX.01 — Статический текст только в SetPageProperty

rule: Статический текст в коде запрещен. Допускается только внутри вызовов метода `SetPageProperty`.
check: manual/AST
exceptions: Вызовы `SetPageProperty`.
examples:
bad: <div>О компании</div>
good: <div><?=GetMessage("ABOUT_COMPANY")?></div>, $APPLICATION->SetPageProperty('title', 'О компании');
fix: Вынести текст в параметры компонента или `GetMessage()`. Для `SetPageProperty` статический текст допустим.
severity: J1

## J1.BX.02 — Переводы для всех языков

rule: Для каждого добавленного `$MESS['name']` есть перевод во всех языковых версиях.
check: manual/regex
exceptions: Нет.
examples:
bad: Есть перевод только в `ru/lang.php`.
good: Переводы есть во всех файлах `lang/*/`.
fix: Добавить недостающие переводы.
severity: J1

## J1.BX.03 — Учет пустых полей инфоблока

rule: Вывод шаблона учитывает, что поля инфоблока могут быть пустыми, и содержит условия для скрытия пустых блоков.
check: manual/AST
exceptions: Нет.
examples:
bad: Выводится пустой блок без проверки данных.
good: Блок выводится только при наличии данных.
fix: Добавить проверки на наличие данных перед выводом.
severity: J1

## J1.BX.04 — Кэш компонента по умолчанию включен, при вложенном IncludeComponent отключен

rule: Если в `template.php` компонента нет вложенного `IncludeComponent`, то `CACHE_TYPE` должен быть `'A'`. Если внутри
`template.php` вызывается другой `IncludeComponent`, то у верхнего компонента `CACHE_TYPE` должен быть `'N'`.
check: manual/AST
exceptions: Наличие вложенного `IncludeComponent` является условием для отключения кэша.
examples:
bad: Есть вложенный `IncludeComponent`, но `CACHE_TYPE = 'A'`.
good: При вложенном `IncludeComponent` — `CACHE_TYPE = 'N'`, иначе `CACHE_TYPE = 'A'`.
fix: Установить `CACHE_TYPE` согласно наличию вложенного `IncludeComponent`.
severity: J1

## J1.BX.05 — Свойства через DISPLAY_PROPERTIES

rule: В `template.php` обращение к свойствам идет через `DISPLAY_PROPERTIES`. Прямой доступ к `PROPERTIES` допускается
только для вычислений без прямого вывода.
check: manual/AST
exceptions: Вычисления без прямого вывода в шаблоне.
examples:
bad: echo $arItem["PROPERTIES"]["PRICE"]["VALUE"];
good: echo $arItem["DISPLAY_PROPERTIES"]["PRICE"]["DISPLAY_VALUE"];
fix: Использовать `DISPLAY_PROPERTIES` для вывода свойств.
severity: J1

## J1.BX.06 — Вызов компонента через include-файл

rule: Вызов компонента вынесен в отдельный файл в папке `include`, а на странице подключается через
`TL::includeComponent()` или `Utils::includeComponent()`.
check: manual
exceptions: Нет.
examples:
bad: Вызов `IncludeComponent` прямо в шаблоне страницы.
good: `TL::includeComponent()` на странице и отдельный include-файл.
fix: Вынести вызов компонента в include-файл.
severity: J1

## J1.BX.07 — Контентные картинки через helper

rule: Контентные картинки в шаблоне добавляются через `TL::GetPictureCustom()` или `TLPicture::getMarkup()` или
`SitePicture::getMarkup()`. Если старой функции нет, предпочтение отдается `SitePicture::getMarkup()`.
check: manual/AST
exceptions: Нет.
examples:
bad: <img src="<?=$item["DETAIL_PICTURE"]["SRC"]?>">
good: <?=SitePicture::getMarkup($item["DETAIL_PICTURE"])?>
fix: Заменить прямой вывод на вызов helper-функции.
severity: J1

## J1.BX.08 — Для новых страниц заданы title и description

rule: Для вновь создаваемой страницы обязательно заданы `title` и `description`.
check: manual/AST
exceptions: Нет.
examples:
bad: Отсутствуют `SetPageProperty("title", ...)` и `SetPageProperty("description", ...)`.
good: Заданы `title` и `description` через `SetPageProperty`.
fix: Добавить `title` и `description`.
severity: J1

# Junior-2 / Bitrix

Критерии уровня junior-2 включают все требования junior-1 и дополнительные правила ниже.

---

## J2.BX.01 — Дополнительная обработка данных вынесена в result_modifier.php

rule: Все дополнительные манипуляции с данными, возвращаемыми компонентом (видоизменение, вычисления, сортировка,
добавление данных и т.д.), выполняются в `result_modifier.php`.
check: manual/AST
exceptions: Нет.
examples:
bad: Манипуляции с `$arResult` в `template.php`.
good: Манипуляции с `$arResult` в `result_modifier.php`.
fix: Перенести обработку данных в `result_modifier.php`.
severity: J2

# Middle-0 / Bitrix

Критерии уровня middle-0 включают все требования junior-1 и junior-2, а также дополнительные правила ниже.

---

## M0.BX.01 — Выборки с явными select и filter
rule: В выборках (ORM, `GetList`, `CIBlockElement::GetList`) явно указаны `select` (только нужные поля) и `filter`; выборка всех полей запрещена.
check: manual/AST
exceptions: Отладочный код, не попадающий в продакшен.
examples:
  bad: ElementTable::getList(['filter' => ['ACTIVE' => 'Y']]);
  good: ElementTable::getList(['select' => ['ID', 'NAME'], 'filter' => ['=ACTIVE' => 'Y']]);
fix: Указать явный список полей и точный фильтр.
severity: M0

## M0.BX.02 — Нет N+1 запросов
rule: Данные для списка элементов (свойства, цены, картинки) выбираются одним групповым запросом, а не отдельным запросом на каждый элемент в цикле.
check: manual
exceptions: Нет.
examples:
  bad: foreach ($arResult['ITEMS'] as $item) { CIBlockElement::GetProperty(...); }
  good: Групповая выборка свойств по массиву ID до цикла.
fix: Заменить запросы в цикле на одну групповую выборку.
severity: M0

## M0.BX.03 — Подключение модулей через Loader с проверкой
rule: Модули подключаются через `Loader::includeModule()` с проверкой результата; логика не выполняется при неподключенном модуле.
check: manual/regex
exceptions: Нет.
examples:
  bad: CModule::IncludeModule("iblock"); $res = CIBlockElement::GetList(...);
  good: if (Loader::includeModule('iblock')) { ... }
fix: Использовать Loader::includeModule и проверять результат.
severity: M0

## M0.BX.04 — Тяжелые выборки кэшируются
rule: Тяжелые выборки вне компонентного кэша обернуты в управляемый кэш (`Cache`/`ManagedCache`) с разумным TTL и корректным ключом.
check: manual
exceptions: Данные, которые обязаны быть актуальными на каждый запрос.
examples:
  bad: Прямая выборка большого дерева разделов на каждом хите.
  good: Выборка обернута в Cache::initCache с TTL и ключом от параметров.
fix: Обернуть выборку в кэш с ключом, зависящим от параметров выборки.
severity: M0

## M0.BX.05 — Обработчики событий зарегистрированы централизованно
rule: Обработчики событий регистрируются в `init.php` или в своем модуле, а сама логика вынесена в классы; анонимная логика в точке регистрации запрещена.
check: manual
exceptions: Однострочные адаптеры-вызовы метода класса.
examples:
  bad: AddEventHandler("main", "OnProlog", function () { /* 50 строк логики */ });
  good: EventManager регистрирует метод класса из local/php_interface/classes.
fix: Вынести логику обработчика в класс, оставить в регистрации только привязку.
severity: M0

# Middle-1 / Bitrix

Критерии уровня middle-1 включают все требования предыдущих грейдов, а также дополнительные правила ниже.

---

## M1.BX.01 — D7 ORM в новом коде
rule: Новый код использует D7 (`Bitrix\Main\ORM`, `Loader`, `Application`) вместо старого API (`CModule`, `CIBlockElement` и т.п.), если задача решается средствами D7.
check: manual
exceptions: Функциональность, отсутствующая в D7; правки внутри легаси-кода в его стиле.
examples:
  bad: CIBlockElement::GetList(...) в новом модуле.
  good: ElementTable::getList(...) или собственная сущность DataManager.
fix: Использовать D7 API.
severity: M1

## M1.BX.02 — Переиспользуемая логика оформлена в модуль
rule: Логика, используемая в нескольких местах проекта, оформлена как модуль (или класс в автозагрузке проекта), а не набором функций в `init.php`.
check: manual
exceptions: Мелкие проектные хелперы, принятые в проекте.
examples:
  bad: 500 строк функций в init.php.
  good: Свой модуль с классами и подключением через Loader.
fix: Вынести логику в модуль/классы с автозагрузкой.
severity: M1

## M1.BX.03 — Проверка прав перед операциями
rule: Операции изменения данных проверяют права пользователя на сервере; сокрытие кнопок в UI проверкой прав не является.
check: manual
exceptions: Нет.
examples:
  bad: Кнопка удаления скрыта в шаблоне, но ajax-обработчик удаляет без проверки.
  good: Обработчик проверяет права ($USER->IsAdmin(), группы, права на инфоблок) до операции.
fix: Добавить серверную проверку прав в обработчик.
severity: M1

## M1.BX.04 — Совместимость с композитным кэшем
rule: Динамические зоны страницы корректно размечены для композитного кэша/HTML-кэша; пользовательские данные не попадают в кэшируемую область.
check: manual
exceptions: Проект не использует композитный кэш.
examples:
  bad: Имя пользователя выводится в кэшируемой области шаблона.
  good: Персональные данные выводятся через некэшируемую зону (frame).
fix: Вынести персонализированный вывод в динамическую зону.
severity: M1

## M1.BX.05 — Изменения структуры через миграции
rule: Изменения инфоблоков, свойств, настроек и highload-блоков оформляются миграциями/скриптами установки, а не ручными правками в админке.
check: manual
exceptions: Проект без принятого механизма миграций — тогда изменения фиксируются в документации задачи.
examples:
  bad: Новое свойство добавлено руками в админке без следа в коде.
  good: Миграция создает свойство при деплое.
fix: Оформить изменение миграцией или зафиксировать шаги установки.
severity: M1
