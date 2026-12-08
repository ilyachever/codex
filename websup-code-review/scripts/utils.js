// Мелкие переиспользуемые примитивы: пути, файлы, работа со строками и находками.
// Зависит только от fs — держим модуль внизу графа зависимостей.

const fs = require('fs');

function asTextContent(text) {
    return {
        content: [
            {
                type: 'text',
                text,
            },
        ],
    };
}

function unique(items) {
    return [...new Set(items)];
}

function normalizeExtension(extension) {
    return String(extension || '').trim().replace(/^\./, '').toLowerCase();
}

function normalizePathForMatch(filePath) {
    return String(filePath || '').trim().replace(/\\/g, '/').toLowerCase();
}

function isSameFile(a, b) {
    const left = normalizePathForMatch(a);
    const right = normalizePathForMatch(b);

    if (!left || !right) {
        return false;
    }

    return left === right || left.endsWith(`/${right}`) || right.endsWith(`/${left}`);
}

function readUtf8IfExists(filePath) {
    if (!fs.existsSync(filePath)) {
        return null;
    }

    return fs.readFileSync(filePath, 'utf-8');
}

function severityFromRuleId(ruleId) {
    const match = String(ruleId).match(/^([A-Z]\d)\b/);
    return match
        ? match[1]
        : '';
}

function buildLineStarts(text) {
    const starts = [0];

    for (let i = 0; i < text.length; i++) {
        if (text[i] === '\n') {
            starts.push(i + 1);
        }
    }

    return starts;
}

function lineFromIndex(lineStarts, index) {
    let lo = 0;
    let hi = lineStarts.length - 1;

    while (lo < hi) {
        const mid = (lo + hi + 1) >> 1;

        if (lineStarts[mid] <= index) {
            lo = mid;
        } else {
            hi = mid - 1;
        }
    }

    return lo + 1;
}

function findingKey(finding) {
    return `${normalizePathForMatch(finding.file)}|${finding.rule}|${finding.line || ''}`;
}

function dedupeFindings(findings) {
    const seen = new Set();
    const result = [];

    for (const finding of findings) {
        const key = findingKey(finding);

        if (seen.has(key)) {
            continue;
        }

        seen.add(key);
        result.push(finding);
    }

    return result;
}

module.exports = {
    asTextContent,
    unique,
    normalizeExtension,
    normalizePathForMatch,
    isSameFile,
    readUtf8IfExists,
    severityFromRuleId,
    buildLineStarts,
    lineFromIndex,
    findingKey,
    dedupeFindings,
};