'use strict';

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

function synchronize({ repo, git, sources, expectedRemote }) {
  function run(args, options = {}) {
    const result = spawnSync(git, ['-C', repo, ...args], {
      encoding: 'utf8',
      windowsHide: true,
      timeout: 90000,
      maxBuffer: 32 * 1024 * 1024,
      ...options,
      env: {
        ...process.env,
        GIT_TERMINAL_PROMPT: '0',
        GIT_SSH_COMMAND: 'ssh -o BatchMode=yes -o StrictHostKeyChecking=yes -o ConnectTimeout=15',
        ...options.env,
      },
    });
    if (result.error) throw result.error;
    if (result.status !== 0) throw new Error(result.stderr.trim() || 'Git failed: ' + args[0]);
    return result.stdout;
  }

  if (run(['symbolic-ref', 'HEAD']).trim() !== 'refs/heads/main') throw new Error('Expected main');
  if (run(['remote', 'get-url', '--push', '--all', 'origin']).trim() !== expectedRemote) {
    throw new Error('Unexpected push destination');
  }
  const head = run(['rev-parse', 'HEAD']).trim();
  const oldPaths = run(['ls-tree', '-r', '-z', '--name-only', head, '--', ...Object.keys(sources)])
    .split('\0').filter(Boolean);
  const files = [];
  function collect(directory, prefix) {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      const absolute = path.join(directory, entry.name);
      const relative = prefix + '/' + entry.name;
      if (entry.name.toLowerCase() === '.git' || entry.isSymbolicLink()) {
        throw new Error('Nested Git metadata or link requires attention: ' + absolute);
      }
      if (entry.isDirectory()) collect(absolute, relative);
      else if (entry.isFile()) files.push({ absolute, relative });
      else throw new Error('Unsupported file: ' + absolute);
    }
  }
  for (const [prefix, directory] of Object.entries(sources)) {
    if (!fs.lstatSync(directory).isDirectory()) throw new Error('Missing source: ' + directory);
    collect(directory, prefix);
  }

  // Write original bytes without Git line-ending conversions or clean filters.
  const hashList = files.length ? run(['hash-object', '-w', '--no-filters', '--stdin-paths'], {
    input: files.map(file => file.absolute.replaceAll('\\', '/')).join('\n') + '\n',
  }).trim().split(/\r?\n/) : [];
  if (hashList.length !== files.length || hashList.some(hash => !/^[0-9a-f]{40,64}$/.test(hash))) {
    throw new Error('Incomplete file snapshot');
  }

  const temporary = fs.mkdtempSync(path.join(os.tmpdir(), 'codex-backup-'));
  const env = { GIT_INDEX_FILE: path.join(temporary, 'index') };
  let tree;
  try {
    run(['read-tree', head], { env });
    const removed = oldPaths.map(name => '0 ' + '0'.repeat(head.length) + '\t' + name);
    const added = files.map((file, i) => '100644 ' + hashList[i] + '\t' + file.relative);
    const entries = removed.concat(added);
    if (entries.length) run(['update-index', '-z', '--index-info'], { env, input: entries.join('\0') + '\0' });
    tree = run(['write-tree'], { env }).trim();
  } finally {
    fs.rmSync(temporary, { recursive: true, force: true });
  }
  if (tree !== run(['rev-parse', head + '^{tree}']).trim()) {
    if (run(['status', '--porcelain', '-z', '--untracked-files=all'])) {
      throw new Error('Local backup checkout has pending edits; commit or move them first');
    }
    const commit = run(['commit-tree', tree, '-p', head, '-m', 'Back up Codex settings']).trim();
    run(['merge', '--ff-only', commit]);
  }
  const current = run(['rev-parse', 'refs/heads/main']).trim();
  const tracking = run(['for-each-ref', '--format=%(objectname)', 'refs/remotes/origin/main']).trim();
  if (current !== tracking) run(['push', 'origin', 'refs/heads/main:refs/heads/main']);
  return { commit: current, files: files.length };
}

if (require.main === module) {
  const repo = path.resolve(__dirname, '..');
  const log = path.join(repo, '.git', 'codex-backup-error.log');
  try {
    const result = synchronize({
      repo,
      git: process.argv[2] || 'git',
      sources: {
        'codex-websup': path.join(path.dirname(repo), 'codex-websup'),
        skills: path.join(os.homedir(), '.codex', 'skills'),
      },
      expectedRemote: 'git@github.com:ilyachever/codex.git',
    });
    fs.rmSync(log, { force: true });
    console.log(result.commit + ' (' + result.files + ' files)');
  } catch (error) {
    const message = new Date().toISOString() + ' ' + error.message;
    fs.writeFileSync(log, message + '\n');
    console.error(message);
    process.exitCode = 1;
  }
}
module.exports = { synchronize };