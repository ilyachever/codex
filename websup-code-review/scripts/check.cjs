if (Number(process.versions.node.split('.')[0]) < 18) {
    console.error('Для авточека нужен Node.js 18+. Путь к встроенному Node.js Codex указан в SKILL.md.');
    process.exit(2);
}

const fs = require('node:fs');
const path = require('node:path');
const { AUTO_CHECK_MAX_BYTES, runAutoChecksForFile } = require('./auto-checks.js');

const supported = new Set(['.css', '.scss', '.sass', '.js', '.mjs', '.ts', '.php']);
const files = process.argv.slice(2);
if (!files.length) {
    console.error('Укажите пути к файлам для проверки.');
    process.exitCode = 2;
}

for (const file of files) {
    try {
        let reason;
        if (!supported.has(path.extname(file).toLowerCase())) {
            reason = 'Для расширения предусмотрено ручное ревью.';
        } else if (fs.statSync(file).size > AUTO_CHECK_MAX_BYTES) {
            reason = 'Размер файла превышает лимит механической проверки.';
        }
        if (reason) {
            console.log(JSON.stringify({ file, skipped: reason }));
            continue;
        }
        const findings = runAutoChecksForFile(file, fs.readFileSync(file, 'utf8'));
        for (const finding of findings) {
            console.log(JSON.stringify(finding));
        }
    } catch (error) {
        console.error(JSON.stringify({ file, error: error.message }));
        process.exitCode = 1;
    }
}
