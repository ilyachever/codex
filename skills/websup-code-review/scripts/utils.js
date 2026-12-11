// Вспомогательные функции локальных механических проверок.

function normalizeExtension(extension) {
    return String(extension || '').trim().replace(/^\./, '').toLowerCase();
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

module.exports = {
    normalizeExtension,
    severityFromRuleId,
    buildLineStarts,
    lineFromIndex,
};
