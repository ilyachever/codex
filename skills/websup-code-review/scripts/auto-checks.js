// Автоматические (детерминированные) проверки формата.
// Часть механических правил ловится регуляркой на сервере — без токенов модели
// и точнее, чем на глаз. Модель об этих правилах предупреждается (см. getBatchPrompt)
// и вручную их не ищет, а сервер добавляет находки при submit_batch_result.
// Новая проверка добавляется функцией под нужное расширение + запись либо в
// AUTO_CHECK_RULE_IDS_BY_SKILL (регулярка исчерпывает правило — снимаем его с модели
// целиком), либо в AUTO_CHECK_PARTIAL_NOTES_BY_SKILL (ловим только часть — остальное
// модель доищет сама). Класть правило в первый список, если регулярка покрывает его
// не полностью, нельзя: непокрытый остаток не проверит никто.

const path = require('path');

const {severityFromRuleId, buildLineStarts, lineFromIndex, normalizeExtension} = require('./utils');

const CSS_AUTO_EXTENSIONS = new Set(['css', 'scss', 'sass']);
const CSS_AUTO_RULE_IDS = ['J0.CSS.13', 'J0.CSS.14', 'J0.CSS.17', 'J0.CSS.21', 'J2.CSS.02', 'J2.CSS.04'];

const JS_AUTO_EXTENSIONS = new Set(['js', 'mjs', 'ts']);

const JS_AUTO_RULE_IDS = ['J1.JS.14'];
const PHP_AUTO_EXTENSIONS = new Set(['php']);
const PHP_AUTO_RULE_IDS = ['J1.PHP.04', 'J1.PHP.10'];

// Правила, которые сервер берет на себя ПОЛНОСТЬЮ, по skill — модель их не проверяет вовсе.
const AUTO_CHECK_RULE_IDS_BY_SKILL = {
    html_css: CSS_AUTO_RULE_IDS,
    js: JS_AUTO_RULE_IDS,
    php: PHP_AUTO_RULE_IDS,
    php_bitrix: PHP_AUTO_RULE_IDS,
};

// Правила, которые сервер закрывает ЧАСТИЧНО

const PHP_PARTIAL_NOTES = [
    {
        rule: 'M0.PHP.05',
        note: 'M0.PHP.05: пустые `catch`-блоки сервер находит и добавляет сам — вручную их не ищи. Вторую половину правила проверяй сам: результат функций, возвращающих `false`/`null` при ошибке, должен проверяться.',
    },
];

const AUTO_CHECK_PARTIAL_NOTES_BY_SKILL = {
    js: [
        {
            rule: 'J2.JS.06',
            note: 'J2.JS.06: объявления через `var` сервер находит и добавляет сам — вручную их не ищи. Оставшуюся часть проверяй сам: когда `let` нужно заменить на `const`, т.к. переменная не переопределяется.',
        },
        {
            rule: 'M1.JS.03',
            note: 'M1.JS.03: `export let` и `export var` сервер находит и добавляет сам — вручную их не ищи. Оставшуюся часть проверяй сам: экспорт изменяемого связывания через `export { x }`, где `x` объявлен как `let`/`var`.',
        },
    ],
    php: PHP_PARTIAL_NOTES,
    php_bitrix: PHP_PARTIAL_NOTES,
};

// Файлы крупнее этого не гоняем через авточек (защита от гигантских минифицированных css).
const AUTO_CHECK_MAX_BYTES = 512 * 1024;

// Итератор объявлений `свойство: значение` (без селекторов): значение не содержит { } ;
// и обязано заканчиваться на ; или } — это отсекает селекторы и @-правила с телом.
// Флаг d нужен, чтобы получить точную позицию значения (decl.indices[2]) для номера строки.
const CSS_DECLARATION_PATTERN = /([\w-]+)\s*:\s*([^;{}]+?)\s*(?=;|})/dg;
const CSS_HEX_PATTERN = /#[0-9a-fA-F]{3,8}\b/g;
const CSS_LEADING_ZERO_PATTERN = /(?:^|[\s:(,])(\.\d)/g;
// Граница (?![\w%]) вместо \b: у единицы % нет словесной границы справа, поэтому \b её бы пропустил.
const CSS_ZERO_UNIT_PATTERN = /(?:^|[\s:(,])0(px|em|rem|%|vh|vw|vmin|vmax|pt|pc|cm|mm|in|ex|ch)(?![\w%])/gi;
// J2.CSS.04 — @extend (Sass): захватываем расширяемый селектор/плейсхолдер до ; } или конца строки.
const SCSS_EXTEND_PATTERN = /@extend\s+([^;{}\n]+)/gi;
// J2.CSS.02 — функции изменения цвета. Только Sass-специфичные имена: CSS-фильтры
// (saturate/grayscale/invert/brightness…) намеренно исключены, чтобы не ловить legit filter:.
const SCSS_COLOR_FN_PATTERN = /\b(darken|lighten|desaturate|adjust-hue|transparentize|fade-out|opacify|fade-in|scale-color|adjust-color|change-color|shade|tint|mix|complement)\s*\(/gi;

// Комментарии и строки JS/шаблонные литералы — гасим единой альтернацией (левый-направо,
// без перекрытий), чтобы // внутри строки не начинало «комментарий», а кавычка в комментарии
// не открывала «строку». lastIndex не нужен: используется только в String.replace.
const JS_COMMENT_OR_STRING = /\/\/[^\n]*|\/\*[\s\S]*?\*\/|`(?:\\.|[^`\\])*`|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g;
// J2.JS.06 (часть про var): var как отдельный токен, не .var / avatar / variable.
const JS_VAR_PATTERN = /(?<![\w.$])var(?=\s|$)/g;
// M1.JS.03 (часть): экспорт изменяемого связывания в объявлении. Форму `let x; export {x};`
// регулярка не берет — она остается модели.
const JS_MUTABLE_EXPORT_PATTERN = /\bexport\s+(let|var)\b/g;

// Комментарии и строки PHP. `#` — комментарий, но `#[` в PHP 8 — атрибут, его не гасим.
const PHP_COMMENT_OR_STRING = /\/\/[^\n]*|#(?!\[)[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g;
// Heredoc/nowdoc: закрывающий идентификатор обязан стоять в начале строки (с PHP 7.3
// допускается отступ), поэтому одноименное слово внутри тела не обрывает разбор.
const PHP_HEREDOC_PATTERN = /<<<[ \t]*(['"]?)([A-Za-z_]\w*)\1\r?\n[\s\S]*?\r?\n[ \t]*\2\b/g;
// J1.PHP.04: оператор подавления ошибок. Вне строк, комментариев и heredoc символ `@`
// в PHP-коде больше нигде не встречается, поэтому достаточно самого символа.
const PHP_SUPPRESS_PATTERN = /@/g;
// M0.PHP.05 (часть): пустой catch. Комментарии к этому моменту уже заменены пробелами,
// поэтому `catch (...) { /* потом разберемся */ }` тоже считается пустым — и правильно:
// ошибка все равно проглочена. Вторую половину правила (непроверенный результат
// функций, возвращающих false/null) регулярка не берет.
const PHP_EMPTY_CATCH_PATTERN = /catch\s*\([^)]*\)\s*\{\s*\}/g;
// J1.PHP.10 и J1.JS.14 — одно и то же нарушение в двух языках: нестрогие == и !=
// (но не ===, !==, <=, >=, =>, <=>).
const LOOSE_EQ_PATTERN = /(?<![=!<>])(?:==|!=)(?!=)/g;

function makeAutoFinding(rule, file, line, message, fix) {
    return {file, rule, severity: severityFromRuleId(rule), line, message, fix, auto: true};
}

// Заменяет тело CSS-комментариев пробелами (сохраняя переносы и позиции символов),
// чтобы regex-проверки не срабатывали на примерах внутри комментариев.
function blankCssComments(text) {
    return text.replace(/\/\*[\s\S]*?\*\//g, (match) => match.replace(/[^\n]/g, ' '));
}

// Заглушает содержимое строковых литералов (кавычки сохраняются), чтобы, например,
// content: "#FFF" не считалось HEX-цветом, а ; внутри строки не рвал разбор объявлений.
function blankCssStrings(text) {
    return text.replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g, (match) => {
        return match[0] + match.slice(1, -1).replace(/[^\n]/g, ' ') + match[match.length - 1];
    });
}

function runCssAutoChecks(file, content) {
    const findings = [];
    const text = blankCssStrings(blankCssComments(content));
    const lineStarts = buildLineStarts(text);
    let decl;

    CSS_DECLARATION_PATTERN.lastIndex = 0;

    while ((decl = CSS_DECLARATION_PATTERN.exec(text)) !== null) {
        const property = decl[1];
        const value = decl[2];
        const valueStart = decl.indices[2][0];
        const lineOf = (localIndex) => lineFromIndex(lineStarts, valueStart + localIndex);

        let match;

        CSS_HEX_PATTERN.lastIndex = 0;
        while ((match = CSS_HEX_PATTERN.exec(value)) !== null) {
            const hex = match[0];
            const digits = hex.slice(1);
            const line = lineOf(match.index);

            if (/[A-F]/.test(digits)) {
                findings.push(
                    makeAutoFinding(
                        'J0.CSS.13',
                        file,
                        line,
                        `HEX-цвет ${hex} записан в верхнем регистре.`,
                        'Привести HEX к нижнему регистру.',
                    ),
                );
            }

            if (digits.length === 3 || digits.length === 4) {
                findings.push(
                    makeAutoFinding(
                        'J0.CSS.14',
                        file,
                        line,
                        `Сокращенная запись HEX ${hex}.`,
                        'Раскрыть HEX до полного 6-значного (или 8-значного с альфой) формата.',
                    ),
                );
            }
        }

        CSS_LEADING_ZERO_PATTERN.lastIndex = 0;
        while ((match = CSS_LEADING_ZERO_PATTERN.exec(value)) !== null) {
            const line = lineOf(match.index + match[0].length - match[1].length);
            findings.push(
                makeAutoFinding(
                    'J0.CSS.17',
                    file,
                    line,
                    `Дробное значение ${match[1]} без ведущего нуля.`,
                    'Добавить ведущий ноль (например 0.5).',
                ),
            );
        }

        // Кастомные свойства исключены: для них единицы у нуля, наоборот, обязательны (J0.CSS.22).
        if (!property.startsWith('--')) {
            CSS_ZERO_UNIT_PATTERN.lastIndex = 0;
            while ((match = CSS_ZERO_UNIT_PATTERN.exec(value)) !== null) {
                const unit = match[1];
                const line = lineOf(match.index + match[0].length - `0${unit}`.length);
                findings.push(
                    makeAutoFinding(
                        'J0.CSS.21',
                        file,
                        line,
                        `Нулевое значение с единицей измерения (0${unit}).`,
                        'Убрать единицу у нулевого значения (0).',
                    ),
                );
            }
        }
    }

    // Токен-скан по всему обесшумленному тексту (не только по значениям объявлений):
    // @extend — это statement, а color-функции могут стоять в аргументах миксинов.
    let tokenMatch;

    SCSS_EXTEND_PATTERN.lastIndex = 0;
    while ((tokenMatch = SCSS_EXTEND_PATTERN.exec(text)) !== null) {
        const target = tokenMatch[1].trim();
        const line = lineFromIndex(lineStarts, tokenMatch.index);
        findings.push(
            makeAutoFinding(
                'J2.CSS.04',
                file,
                line,
                target
                    ? `Использован @extend ${target}.`
                    : 'Использован @extend.',
                'Заменить @extend на миксины или явные классы.',
            ),
        );
    }

    SCSS_COLOR_FN_PATTERN.lastIndex = 0;
    while ((tokenMatch = SCSS_COLOR_FN_PATTERN.exec(text)) !== null) {
        const fn = tokenMatch[1];
        const line = lineFromIndex(lineStarts, tokenMatch.index);
        findings.push(
            makeAutoFinding(
                'J2.CSS.02',
                file,
                line,
                `Использована функция изменения цвета ${fn}().`,
                'Удалить color-функции и использовать готовые значения/переменные.',
            ),
        );
    }

    return findings;
}

// Гасит одно совпадение "комментарий или строка", сохраняя длину и переносы строк
function blankCommentOrStringMatch(match) {
    const isComment = match.startsWith('//') || match.startsWith('/*') || match.startsWith('#');

    if (isComment) {
        return match.replace(/[^\n]/g, ' ');
    }

    return match[0] + match.slice(1, -1).replace(/[^\n]/g, ' ') + match[match.length - 1];
}

function blankJsCommentsAndStrings(text) {
    return text.replace(JS_COMMENT_OR_STRING, blankCommentOrStringMatch);
}

function blankPhpCommentsAndStrings(text) {
    return text.replace(PHP_COMMENT_OR_STRING, blankCommentOrStringMatch);
}

// Гасит тело heredoc/nowdoc (открывающая строка сохраняется). Тело — это данные, а не код:
// без гашения email внутри HTML-блока читался бы как оператор `@` (J1.PHP.04), а кавычка
// в тексте ломала бы разбор строк. Применяется первым — до blankPhpNonCode, потому что
// `?>` внутри тела иначе выглядит как конец PHP-кода и гасит весь остаток файла.
function blankPhpHeredocs(text) {
    return text.replace(PHP_HEREDOC_PATTERN, (match) => {
        const bodyStart = match.indexOf('\n') + 1;
        return match.slice(0, bodyStart) + match.slice(bodyStart).replace(/[^\n]/g, ' ');
    });
}

// Оставляет только содержимое PHP-тегов <?php … ?> (или <?= … ?>), гася всё остальное
// (HTML-разметку, инлайновый <script> с JS), чтобы, например, `==` в JS внутри шаблона
// не засчитывался как нарушение PHP-правила. Длина и переносы сохраняются — номера строк не сдвигаются.
function blankPhpNonCode(text) {
    // Короткий тег `<?` поддерживаем — на нем написано легаси Bitrix, — но `<?xml`
    // из RSS/sitemap-шаблонов это не PHP: иначе разметка до ближайшего `?>` уехала бы
    // в "код" и почта из нее прочиталась бы как оператор `@` (J1.PHP.04).
    const openTag = /<\?(?!xml\b)(?:php\b|=)?/g;
    let result = '';
    let lastIndex = 0;
    let match;

    while ((match = openTag.exec(text)) !== null) {
        result += text.slice(lastIndex, match.index).replace(/[^\n]/g, ' ');

        const closeIdx = text.indexOf('?>', openTag.lastIndex);
        const end = closeIdx === -1
            ? text.length
            : closeIdx + 2;

        result += text.slice(match.index, end);
        lastIndex = end;
        openTag.lastIndex = end;
    }

    result += text.slice(lastIndex).replace(/[^\n]/g, ' ');
    return result;
}

function runJsAutoChecks(file, content) {
    const findings = [];
    const text = blankJsCommentsAndStrings(content);
    const lineStarts = buildLineStarts(text);
    let match;

    JS_VAR_PATTERN.lastIndex = 0;
    while ((match = JS_VAR_PATTERN.exec(text)) !== null) {
        const line = lineFromIndex(lineStarts, match.index);
        findings.push(
            makeAutoFinding(
                'J2.JS.06',
                file,
                line,
                'Объявление переменной через `var`.',
                'Заменить `var` на `const` (или `let`, если переменная переопределяется).',
            ),
        );
    }

    LOOSE_EQ_PATTERN.lastIndex = 0;
    while ((match = LOOSE_EQ_PATTERN.exec(text)) !== null) {
        const op = match[0];
        const strict = op === '=='
            ? '==='
            : '!==';
        const line = lineFromIndex(lineStarts, match.index);
        findings.push(
            makeAutoFinding(
                'J1.JS.14',
                file,
                line,
                `Нестрогое сравнение \`${op}\` вместо \`${strict}\`.`,
                'Заменить на строгое сравнение (`===`/`!==`).',
            ),
        );
    }

    JS_MUTABLE_EXPORT_PATTERN.lastIndex = 0;
    while ((match = JS_MUTABLE_EXPORT_PATTERN.exec(text)) !== null) {
        const keyword = match[1];
        const line = lineFromIndex(lineStarts, match.index);
        findings.push(
            makeAutoFinding(
                'M1.JS.03',
                file,
                line,
                `Экспортируется изменяемая переменная (\`export ${keyword}\`).`,
                'Экспортировать неизменяемое значение (`const`), функцию доступа или инкапсулировать изменяемое состояние внутри модуля.',
            ),
        );
    }

    return findings;
}

function runPhpAutoChecks(file, content) {
    const findings = [];
    const text = blankPhpCommentsAndStrings(blankPhpNonCode(blankPhpHeredocs(content)));
    const lineStarts = buildLineStarts(text);
    let match;

    LOOSE_EQ_PATTERN.lastIndex = 0;
    while ((match = LOOSE_EQ_PATTERN.exec(text)) !== null) {
        const op = match[0];
        const strict = op === '=='
            ? '==='
            : '!==';
        const line = lineFromIndex(lineStarts, match.index);
        findings.push(
            makeAutoFinding(
                'J1.PHP.10',
                file,
                line,
                `Нестрогое сравнение \`${op}\` вместо \`${strict}\`.`,
                'Заменить на строгое сравнение (`===`/`!==`).',
            ),
        );
    }

    PHP_SUPPRESS_PATTERN.lastIndex = 0;
    while ((match = PHP_SUPPRESS_PATTERN.exec(text)) !== null) {
        const line = lineFromIndex(lineStarts, match.index);
        findings.push(
            makeAutoFinding(
                'J1.PHP.04',
                file,
                line,
                'Использован оператор подавления ошибок `@`.',
                'Убрать `@` и обработать ошибку явно (проверка результата, try/catch).',
            ),
        );
    }

    PHP_EMPTY_CATCH_PATTERN.lastIndex = 0;
    while ((match = PHP_EMPTY_CATCH_PATTERN.exec(text)) !== null) {
        const line = lineFromIndex(lineStarts, match.index);
        findings.push(
            makeAutoFinding(
                'M0.PHP.05',
                file,
                line,
                'Пустой `catch`-блок — ошибка проглатывается.',
                'Обработать ошибку осмысленно: залогировать, пробросить дальше или вернуть корректный fallback.',
            ),
        );
    }

    return findings;
}

function runAutoChecksForFile(file, content) {
    const ext = normalizeExtension(path.extname(file));

    if (CSS_AUTO_EXTENSIONS.has(ext)) {
        return runCssAutoChecks(file, content);
    }

    if (JS_AUTO_EXTENSIONS.has(ext)) {
        return runJsAutoChecks(file, content);
    }

    if (PHP_AUTO_EXTENSIONS.has(ext)) {
        return runPhpAutoChecks(file, content);
    }

    return [];
}

module.exports = {
    AUTO_CHECK_RULE_IDS_BY_SKILL,
    AUTO_CHECK_PARTIAL_NOTES_BY_SKILL,
    AUTO_CHECK_MAX_BYTES,
    runAutoChecksForFile,
    runCssAutoChecks,
    runJsAutoChecks,
    runPhpAutoChecks,
};