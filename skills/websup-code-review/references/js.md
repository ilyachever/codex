# Junior-1 / JavaScript

Критерии качества и стиля JavaScript на уровне junior-1.

---

## J1.JS.01 — Нет ошибок при загрузке страницы

rule: При загрузке страницы не возникает ошибок, связанных с написанным кодом.
check: manual
exceptions: Нет.
examples:
bad: Ошибка в консоли при загрузке.
good: Консоль без ошибок.
fix: Исправить ошибки, проявляющиеся при загрузке.
severity: J1

## J1.JS.02 — camelCase для имен, PascalCase для перечислений

rule: Имена переменных, параметров, свойств и методов — в camelCase. Имена перечислений — в PascalCase.
check: manual/AST
exceptions: Нет.
examples:
bad: let User_name = "A";
good: let userName = "A";
fix: Привести имена к нужной нотации.
severity: J1

## J1.JS.03 — Имена на английском без необоснованных сокращений

rule: Имена переменных и свойств — английские существительные. Сокращения запрещены, кроме общепринятых.
check: manual
exceptions: Общепринятые сокращения (например, `id`, `url`).
examples:
bad: let usr = {};
good: let user = {};
fix: Переименовать на английские полные слова.
severity: J1

## J1.JS.04 — Массивы названы во множественном числе

rule: Имена массивов — существительные во множественном числе.
check: manual
exceptions: Нет.
examples:
bad: const item = [1, 2, 3];
good: const items = [1, 2, 3];
fix: Переименовать массивы во множественное число.
severity: J1

## J1.JS.05 — Имена функций и методов — глаголы

rule: Имя функции или метода — глагол, отражающий действие.
check: manual
exceptions: Конструкторы и обработчики.
examples:
bad: function data() {}
good: function loadData() {}
fix: Переименовать функции на глаголы.
severity: J1

## J1.JS.06 — Константы в UPPER_CASE

rule: Имена констант написаны заглавными буквами с подчеркиваниями.
check: manual/AST
exceptions: Нет.
examples:
bad: const maxCount = 10;
good: const MAX_COUNT = 10;
fix: Привести имя константы к UPPER_CASE.
severity: J1

## J1.JS.07 — PascalCase для классов/конструкторов, enum-значения как константы

rule: Имена классов, конструкторов и перечислений начинаются с заглавной буквы. Значения перечислений объявляются как
константы.
check: manual/AST
exceptions: Нет.
examples:
bad: class user {}
good: class User {}
fix: Привести имена классов/конструкторов к PascalCase, enum-значения — к константам.
severity: J1

## J1.JS.08 — Константы объявляются перед основным кодом

rule: Список констант расположен перед основным кодом модуля/скрипта.
check: manual
exceptions: Нет.
examples:
bad: const API = "..."; ниже основного кода.
good: константы объявлены в начале файла.
fix: Переместить константы в начало файла.
severity: J1

## J1.JS.09 — Блоки кода обязательны

rule: В конструкциях `if`, `for`, `while` и похожих используются фигурные скобки даже для одной строки.
check: manual/AST
exceptions: Нет.
examples:
bad: if (x) doWork();
good: if (x) { doWork(); }
fix: Добавить фигурные скобки.
severity: J1

## J1.JS.10 — Нет неиспользуемого кода и файлов

rule: В проекте нет неиспользуемых файлов, модулей или закомментированных блоков кода.
check: manual
exceptions: Нет.
examples:
bad: Файл не импортируется и не используется.
good: Все файлы и модули используются.
fix: Удалить или подключить неиспользуемый код.
severity: J1

## J1.JS.11 — Не используется глобальная переменная event

rule: Глобальная переменная `event` не используется напрямую.
check: manual/AST
exceptions: Нет.
examples:
bad: event.preventDefault();
good: function onClick(e) { e.preventDefault(); }
fix: Передавать объект события явно в обработчики.
severity: J1

## J1.JS.12 — Нет недостижимого кода

rule: В коде нет заранее недостижимых участков.
check: manual/AST
exceptions: Нет.
examples:
bad: return; doWork();
good: return; // далее нет кода
fix: Удалить недостижимый код.
severity: J1

## J1.JS.13 — Константы и перечисления не переопределяются

rule: Константы и значения перечислений используются только для чтения и не переопределяются.
check: manual/AST
exceptions: Нет.
examples:
bad: CONST_VALUE = 2;
good: CONST_VALUE используется только для чтения.
fix: Удалить переопределение констант.
severity: J1

## J1.JS.14 — Строгие сравнения

rule: Используются операторы строгого сравнения `===` и `!==` вместо `==` и `!=`.
check: manual/regex
exceptions: Нет.
examples:
bad: if (x == 1) {}
good: if (x === 1) {}
fix: Заменить `==/!=` на `===/!==`.
severity: J1

## J1.JS.15 — В именах нет зарезервированных слов

rule: В именах переменных и свойств не используются зарезервированные слова языка.
check: manual/AST
exceptions: Нет.
examples:
bad: const class = 1;
good: const className = 1;
fix: Переименовать переменные, исключив зарезервированные слова.
severity: J1

## J1.JS.16 — Присваивание не используется внутри выражений

rule: Оператор присваивания не используется как часть выражения.
check: manual/AST
exceptions: Нет.
examples:
bad: if (x = 1) {}
good: if (x === 1) {}
fix: Разделить присваивание и проверку.
severity: J1

# Junior-2 / JavaScript

Критерии уровня junior-2 включают все требования junior-1 и дополнительные правила ниже.

---

## J2.JS.01 — Нет магических значений

rule: Магические значения не используются. Для них заводятся отдельные константы.
check: manual
exceptions: Нет.
examples:
bad: if (status === 3) {}
good: const STATUS_ACTIVE = 3; if (status === STATUS_ACTIVE) {}
fix: Вынести значения в константы.
severity: J2

## J2.JS.02 — Перечисления в PascalCase, значения как константы

rule: Перечисления названы существительными в единственном числе и начинаются с заглавной буквы. Значения перечислений
объявлены как константы.
check: manual/AST
exceptions: Нет.
examples:
bad: const colors = { red: "red" };
good: const Color = { RED: "red" };
fix: Привести перечисления и значения к нужному формату.
severity: J2

## J2.JS.03 — Абстрактные имена без собственных имен

rule: Имена переменных абстрактные и не содержат собственных имен.
check: manual
exceptions: Нет.
examples:
bad: const ivanProfile = {};
good: const userProfile = {};
fix: Переименовать переменные без собственных имен.
severity: J2

## J2.JS.04 — В названиях нет типов данных

rule: Имена переменных не содержат тип данных.
check: manual
exceptions: Нет.
examples:
bad: const userArray = [];
good: const users = [];
fix: Убрать тип данных из имени.
severity: J2

## J2.JS.05 — Не повторять имя объекта в его свойствах/методах

rule: Имена свойств и методов объекта не содержат имя самого объекта.
check: manual
exceptions: Нет.
examples:
bad: const user = { userName: "A" };
good: const user = { name: "A" };
fix: Упростить имена свойств/методов.
severity: J2

## J2.JS.06 — Предпочитать const

rule: По умолчанию используется `const`. `let` применяется только если значение переопределяется.
check: manual/AST
exceptions: Нет.
examples:
bad: let name = "A";
good: const name = "A";
fix: Заменить `let` на `const`, где нет переопределения.
severity: J2

## J2.JS.07 — Рекомендуемая структура JS-файлов

rule: Структура JS-файла соответствует порядку: импорты → константы → переменные (известны заранее) → функции → основной
код → экспорты.
check: manual
exceptions: Допускается отсутствие некоторых блоков при сохранении порядка.
examples:
bad: Экспорты или функции выше импортов.
good: Соблюден порядок блоков.
fix: Перестроить файл по рекомендованному порядку.
severity: J2

## J2.JS.08 — В template literals не используется конкатенация

rule: Внутри шаблонных строк не используется конкатенация строк.
check: manual/regex
exceptions: Нет.
examples:
bad: `Hello, ` + name
good: `Hello, ${name}`
fix: Использовать шаблонные строки с интерполяцией.
severity: J2

## J2.JS.09 — Имена обработчиков отражают обработку события

rule: Из названия обработчика/коллбэка должно быть понятно, что это обработчик события.
check: manual
exceptions: Нет.
examples:
bad: function click() {}
good: function onClick() {}
fix: Переименовать обработчики с префиксом on/handle и т.п.
severity: J2

## J2.JS.10 — Запрет небезопасного innerHTML

rule: Запрещено вставлять в `innerHTML` и аналогичные свойства/методы строки, полученные извне, без экранирования.
check: manual/AST
exceptions: Нет.
examples:
bad: element.innerHTML = userInput;
good: element.textContent = userInput;
fix: Использовать безопасные методы или экранирование.
severity: J2

## J2.JS.11 — Единый стиль именования в проекте

rule: Используется единый стиль именования переменных по всему проекту.
check: manual
exceptions: Нет.
examples:
bad: смешение camelCase и snake_case.
good: единый стиль именования.
fix: Привести имена к единому стилю.
severity: J2

## J2.JS.12 — Один API на задачу

rule: Если есть несколько API для одной задачи, в проекте используется только один из них.
check: manual
exceptions: Нет.
examples:
bad: одновременно используются getElementById и querySelector для одной цели.
good: выбран один API и используется везде.
fix: Привести к единому API.
severity: J2

# Middle-0 / JavaScript

Критерии уровня middle-0 включают все требования junior-1 и junior-2, а также дополнительные правила ниже.

---

## M0.JS.01 — Корректные значения и использование API по назначению

rule: В API передаются корректные значения по спецификации, встроенные методы используются по назначению.
check: manual
exceptions: Нет.
examples:
bad: element.getAttribute("aria-pressed", false);
good: element.getAttribute("aria-pressed");
fix: Использовать API согласно документации и назначению.
severity: M0

## M0.JS.02 — Повторяющийся код вынесен в модуль

rule: Повторяющийся код в нескольких модулях вынесен в отдельный модуль.
check: manual
exceptions: Нет.
examples:
bad: Один и тот же блок кода в разных файлах.
good: Общая логика вынесена в модуль.
fix: Выделить общий код в модуль и переиспользовать.
severity: M0

## M0.JS.03 — Нет потенциально некорректных операций

rule: В коде отсутствуют потенциально некорректные операции (неявная конкатенация, неверные проверки чисел, битовые
трюки вместо явной логики).
check: manual
exceptions: Нет.
examples:
bad: new Date() + 1000; const minutes = ~~(seconds / 60);
good: Number(new Date()) + 1000; const minutes = Math.trunc(seconds / 60);
fix: Привести операции к явным и корректным.
severity: M0

## M0.JS.04 — Не использовать else после return

rule: Если в ветке `if` есть `return`, альтернативная ветка оформляется без `else`.
check: manual
exceptions: Нет.
examples:
bad: if (ok) { return a; } else { return b; }
good: if (ok) { return a; } return b;
fix: Упростить структуру, убрав лишний `else`.
severity: M0

## M0.JS.05 — Нет лишних приведений и проверок типов

rule: Отсутствуют избыточные проверки и сравнения типов.
check: manual
exceptions: Нет.
examples:
bad: if (flag === true) { ... }
good: if (flag) { ... }
fix: Упростить проверки.
severity: M0

## M0.JS.06 — Тернарный оператор для присваивания

rule: Там, где логика выбирает одно из двух значений, используется тернарный оператор вместо `if`.
check: manual
exceptions: Нет.
examples:
bad: if (male) { sex = "M"; } else { sex = "F"; }
good: const sex = male ? "M" : "F";
fix: Заменить присваивание через `if` на тернарный оператор.
severity: M0

## M0.JS.07 — Упрощение булевых условий

rule: При возврате булевого значения не используются лишние `if/else`.
check: manual
exceptions: Нет.
examples:
bad: if (a === b) { return true; } else { return false; }
good: return a === b;
fix: Упростить возврат булевого значения.
severity: M0

## M0.JS.08 — Нет избыточных проверок входных данных

rule: Нет проверок, которые не влияют на результат при гарантированных входных данных.
check: manual
exceptions: Нет.
examples:
bad: if (typeof num === "undefined") throw new Error();
good: return num > 0;
fix: Удалить избыточные проверки.
severity: M0

## M0.JS.09 — Нет дублирования кода (DRY)

rule: Повторяющиеся части кода вынесены в функции или общие блоки.
check: manual
exceptions: Нет.
examples:
bad: Одинаковые блоки в разных ветках.
good: Общий код вынесен до условий.
fix: Устранить дублирование, следовать DRY.
severity: M0

## M0.JS.10 — Своевременный выход из цикла

rule: Цикл не выполняется дольше, чем нужно для решения задачи.
check: manual
exceptions: Нет.
examples:
bad: forEach с лишними проверками внутри.
good: Цикл ограничен до нужного количества итераций.
fix: Ограничить цикл и убрать лишние проверки.
severity: M0

## M0.JS.11 — Минимизировать количество проходов по данным

rule: Если задачу можно решить за один проход по данным, не делать несколько проходов.
check: manual
exceptions: Нет.
examples:
bad: data.map(...).map(...);
good: data.map(item => item.wizard.name);
fix: Сократить количество проходов по данным.
severity: M0

## M0.JS.12 — Обработчики событий добавляются и удаляются своевременно

rule: Обработчики событий добавляются и удаляются своевременно, без утечек и лишних подписок.
check: manual
exceptions: Нет.
examples:
bad: Обработчик добавлен, но не удаляется.
good: Обработчик удален при уничтожении компонента.
fix: Удалять обработчики при завершении работы/уничтожении.
severity: M0

# Middle-1 / JavaScript

Критерии уровня middle-1 включают все требования junior-1, junior-2 и middle-0, а также дополнительные правила ниже.

---

## M1.JS.01 — Сложные наборы констант оформлены как перечисления

rule: Сложные составные константы и множества однотипных значений объединяются в перечисления (`enum`-подобные
структуры), а не объявляются отдельными независимыми константами.
check: manual
exceptions: Обычные объекты-неймспейсы и объекты с данными/методами, которые не являются набором однотипных значений,
под это правило не подпадают.
examples:
bad: const COLOR_SUCCESS = "#00FF00"; const COLOR_WARNING = "#FF9900"; const COLOR_DANGER = "#FFFF00";
good: const Color = { SUCCESS: "#00FF00", WARNING: "#FF9900", DANGER: "#FFFF00" };
fix: Собрать связанные однотипные константы в одно перечисление с понятным именем.
severity: M1

## M1.JS.02 — Все JS-файлы оформлены как ES2015-модули

rule: Каждый JS-файл нового шаблона является отдельным ES2015-модулем. Экспорт и импорт выполняются через `export` и
`import`, без вынесения значений в глобальную область видимости.
check: manual
exceptions: Критерий применяется к новым шаблонам; legacy-код без модульной сборки проверяется отдельно по
договоренности проекта.
examples:
bad: window.App = { init() {} };
good: import { changeView } from "../util"; import WelcomeView from "./welcome-view"; export default class Welcome {}
fix: Перевести файл на модульную структуру с явными `import`/`export` и убрать использование глобальной области
видимости.
severity: M1

## M1.JS.03 — Модуль не экспортирует изменяемые переменные

rule: Модуль не должен экспортировать переменную, значение которой может измениться после инициализации.
check: manual
exceptions: Нет.
examples:
bad: export let latestResult;
good: export const latestResult = loadLatestResult();
fix: Экспортировать неизменяемые значения, функции доступа или инкапсулировать изменяемое состояние внутри модуля.
severity: M1

## M1.JS.04 — Имя модуля соответствует содержимому

rule: Разные логические части кода вынесены в отдельные файлы, а имя модуля отражает его содержимое и основную сущность.
check: manual
exceptions: Нет.
examples:
bad: helpers.js содержит только класс GameView.
good: game-view.js содержит класс GameView.
fix: Переименовать файл по его ответственности или разделить содержимое на несколько модулей.
severity: M1

## M1.JS.05 — Один класс на модуль, класс экспортируется по default

rule: Из одного модуля экспортируется не больше одного класса. Если модуль экспортирует класс, этот класс экспортируется
как `default`.
check: manual
exceptions: Нет.
examples:
bad: export class Modal {} export class Tooltip {}
good: export default class Modal {}
fix: Разнести классы по разным модулям и оставить один `default`-экспорт класса на файл.
severity: M1

## M1.JS.06 — DOM-элементы ищутся один раз и переиспользуются

rule: Поиск элементов по селекторам выполняется минимально необходимое количество раз; после этого ссылки на элементы
сохраняются и переиспользуются.
check: manual
exceptions: Повторный поиск допустим только если DOM мог измениться и ранее сохраненная ссылка уже невалидна.
examples:
bad: for (let i = 0; i < Math.min(apartments.length, 3); i++) { const dialog = document.querySelector(".dialog");
render(dialog, apartments[i]); }
good: const dialog = document.querySelector(".dialog"); for (let i = 0; i < Math.min(apartments.length, 3); i++) {
render(dialog, apartments[i]); }
fix: Вынести поиск DOM-элементов из циклов и повторяющихся участков кода в переменные.
severity: M1

## M1.JS.07 — Для обхода iterable без индекса используется for...of

rule: Если не нужен индекс и требуется пройти по всем элементам массива или другой итерируемой структуры, используется
`for...of` вместо классического `for`.
check: manual
exceptions: Методы массивов (`map`, `filter`, `reduce`, `forEach` и т.д.) допустимы, если они точнее выражают намерение.
examples:
bad: for (let i = 0; i < levels.length; i++) { const level = levels[i]; renderLevel(level); }
good: for (const level of levels) { renderLevel(level); }
fix: Заменить индексный цикл на `for...of`, если индекс не используется.
severity: M1

## M1.JS.08 — Для разных событий используются разные обработчики

rule: Одна и та же функция не должна быть обработчиком нескольких разных событий, если это смешивает разные сценарии
поведения.
check: manual
exceptions: Общий обработчик допустим только как тонкий диспетчер, который сразу делегирует работу специализированным
функциям.
examples:
bad: element.addEventListener("click", handleEvent); element.addEventListener("keydown", handleEvent);
good: element.addEventListener("click", handleClick); element.addEventListener("keydown", handleKeydown);
fix: Разделить обработчики по типам событий и сценарию использования.
severity: M1

## M1.JS.09 — Для JS-коллекций используются итераторы массивов

rule: Для трансформаций, фильтрации, поиска и других операций над JS-коллекциями используются стандартные итераторы
массивов (`map`, `filter`, `find`, `some`, `every`, `forEach` и т.д.), когда они делают код выразительнее.
check: manual
exceptions: `for...of` или обычный цикл допустимы, если нужны ранний выход, аккумуляция в несколько структур или более
понятная логика.
examples:
bad: let names = []; for (let i = 0; i < users.length; i++) { names.push(users[i].name); }
good: const names = users.map((user) => user.name);
fix: Использовать подходящий итератор массива вместо ручной обработки коллекции, если это упрощает код.
severity: M1
