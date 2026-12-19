const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
const evidenceDir = path.join(root, 'docs/testing');
const files = {
  validation: path.join(root, 'lib/validation.js'),
  model: path.join(root, 'models/feedbackModel.js'),
  routes: path.join(root, 'routes/adminRoutes.js')
};
const originals = Object.fromEntries(
  Object.entries(files).map(([key, file]) => [key, fs.readFileSync(file, 'utf8')])
);

const mutations = [
  {
    id: 'M1',
    file: 'validation',
    from: 'value.subject.length < 5',
    to: 'value.subject.length < 3',
    expected: 'subject four characters'
  },
  {
    id: 'M2',
    file: 'model',
    from: 'WHERE f.id = $1 AND f.user_id = $2',
    to: 'WHERE f.id = $1 OR f.user_id = $2',
    expected: 'student s2 cannot read request 7'
  },
  {
    id: 'M3',
    file: 'routes',
    from: "const guard = (req, res, next) => (req.baseUrl === '/guidance' ? isGuidance : isAdmin)(req, res, next);",
    to: 'const guard = (req, res, next) => next();',
    expected: 'a student is refused the admin dashboard'
  }
];

function runTests() {
  return spawnSync('npm.cmd', [
    'test',
    '--',
    '--reporter=verbose',
    'tests/validation.test.js',
    'tests/routes.test.js'
  ], {
    cwd: root,
    encoding: 'utf8',
    shell: true,
    timeout: 180000
  });
}

fs.mkdirSync(evidenceDir, { recursive: true });
const report = [
  '# Mutation Check',
  '',
  'Every mutation was restored after its test run.',
  '',
  '| ID | Deliberate change | Failing test | Red evidence |',
  '|---|---|---|---|'
];

for (const mutation of mutations) {
  const file = files[mutation.file];
  const original = originals[mutation.file];
  try {
    if (!original.includes(mutation.from)) {
      throw new Error(`${mutation.id}: expected source text not found`);
    }
    fs.writeFileSync(file, original.replace(mutation.from, mutation.to));
    const result = runTests();
    const output = `${result.stdout || ''}${result.stderr || ''}`;
    fs.writeFileSync(path.join(evidenceDir, `mutation-red-${mutation.id}.txt`), output);
    if (result.status === 0) {
      throw new Error(`${mutation.id}: mutation was not caught`);
    }
    if (!output.includes(mutation.expected)) {
      throw new Error(`${mutation.id}: expected failing test not found`);
    }
    report.push(
      `| ${mutation.id} | \`${mutation.from}\` -> \`${mutation.to}\` | "${mutation.expected}" | \`docs/testing/mutation-red-${mutation.id}.txt\` |`
    );
  } finally {
    fs.writeFileSync(file, original);
  }
}

fs.writeFileSync(path.join(evidenceDir, 'mutation-check.md'), `${report.join('\n')}\n`);
console.log(report.join('\n'));
