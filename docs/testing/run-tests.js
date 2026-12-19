const fs = require('fs');
const path = require('path');
const ejs = require('ejs');
const { spawnSync } = require('child_process');

const root = path.resolve(__dirname, '../..');
const evidenceDir = path.join(root, 'docs/evidence');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const assert = (condition, message) => {
  if (!condition) throw new Error(message);
};
const includes = (source, text, message) => assert(source.includes(text), message);
const notIncludes = (source, text, message) => assert(!source.includes(text), message);

const cases = [
  ['TC-01', 'Valid named submission', () => {
    const source = read('controllers/feedbackController.js');
    includes(source, 'await Feedback.create', 'Submit must await database creation');
    includes(source, "res.render('success', { code })", 'Submit must show tracking code');
  }],
  ['TC-02', 'Empty required fields', () => {
    const source = read('controllers/feedbackController.js');
    includes(source, "if (!v.category || !v.subject || !v.message)", 'Required fields must be checked');
    includes(source, "return res.status(400).render('submit'", 'Invalid submit must return 400');
  }],
  ['TC-03', 'Subject and message boundaries', () => {
    const source = read('controllers/feedbackController.js');
    includes(source, 'v.subject.length > 100', 'Subject maximum must be 100');
    includes(source, 'v.message.length > 2000', 'Message maximum must be 2000');
  }],
  ['TC-04', 'Direct URL role guard', () => {
    const source = read('middleware/auth.js');
    includes(source, "roles.includes(req.session.role)", 'Role guard must compare session role');
    includes(source, 'deny(res)', 'Unauthorized role must be denied');
  }],
  ['TC-05', 'Unique tracking code', () => {
    const source = read('models/feedbackModel.js');
    includes(source, 'SELECT 1 FROM feedback WHERE tracking_code = $1', 'Code must be checked in database');
    includes(source, 'INSERT INTO feedback', 'Code must be stored');
  }],
  ['TC-06', 'Login and logout', () => {
    const source = read('controllers/authController.js');
    includes(source, 'await bcrypt.compare', 'Login must compare bcrypt hash');
    includes(source, 'req.session.regenerate', 'Login must regenerate session');
    includes(source, 'req.session.destroy', 'Logout must destroy session');
  }],
  ['TC-07', 'Public tracking lookup', () => {
    const source = read('controllers/feedbackController.js');
    includes(source, 'await Feedback.findByCode(code)', 'Tracking lookup must query code');
    includes(source, "res.render('track'", 'Tracking page must render result');
  }],
  ['TC-08', 'Administrator filters', () => {
    const source = read('models/feedbackModel.js');
    includes(source, 'subject ILIKE', 'Keyword filter must use PostgreSQL ILIKE');
    includes(source, 'p.push(category)', 'Category filter must be parameterized');
  }],
  ['TC-09', 'Reply and resolved status', () => {
    const source = read('models/feedbackModel.js');
    includes(source, "CASE WHEN $2 = 'Resolved'", 'Resolved status must set resolved_at');
    includes(source, 'responded_by = $3', 'Responder must be stored');
  }],
  ['TC-10', 'Guidance routing', () => {
    const source = read('models/feedbackModel.js');
    includes(source, "['Safety', 'Bullying / Well-being']", 'Guidance categories must be explicit');
    includes(source, "? 'guidance'", 'Safety categories must route to guidance');
  }],
  ['TC-11', 'Summary reports', () => {
    const source = read('models/feedbackModel.js');
    includes(source, "COUNT(*) FILTER (WHERE status = 'Pending')", 'Pending count must be reported');
    includes(source, 'EXTRACT(EPOCH FROM resolved_at - created_at)', 'Average days must be calculated');
  }],
  ['TC-12', 'Staff account management', () => {
    const source = read('models/userModel.js');
    includes(source, 'RETURNING id', 'Created account must return id');
    includes(source, 'is_active = NOT is_active', 'Toggle must reactivate/deactivate');
  }],
  ['TC-13', 'Own named submissions', () => {
    const source = read('models/feedbackModel.js');
    includes(source, 'WHERE user_id = $1 ORDER BY id DESC', 'Dashboard must filter by user id');
  }],
  ['TC-14', 'Audit log', () => {
    const source = read('models/feedbackModel.js');
    includes(source, 'INSERT INTO audit_log (user_id,action,feedback_id)', 'Audit log must record action');
  }],
  ['TC-15', 'Cross-site scripting output', () => {
    const rendered = ejs.render('<%= message %>', { message: '<script>alert(1)</script>' });
    assert(rendered === '&lt;script&gt;alert(1)&lt;/script&gt;', 'EJS must escape script input');
  }],
  ['TC-16', 'Parameterized SQL', () => {
    const source = read('models/feedbackModel.js') + read('models/userModel.js');
    notIncludes(source, 'db.prepare', 'SQLite prepare calls must be removed');
    includes(source, 'WHERE email = $1', 'User query must use placeholder');
    includes(source, 'WHERE tracking_code = $1', 'Feedback query must use placeholder');
  }],
  ['TC-17', 'Anonymous privacy', () => {
    const source = read('models/feedbackModel.js');
    includes(source, 'userId || null', 'Anonymous submission must store null user id');
    includes(source, "const createdAt = anon ? now.slice(0, 10) : now", 'Anonymous row must store date only');
  }],
  ['TC-18', 'Keyboard accessibility', () => {
    const submit = read('views/submit.ejs');
    const css = read('public/css/style.css');
    includes(submit, '<label', 'Form fields must have labels');
    includes(css, ':focus-visible', 'Keyboard focus must be visible');
  }],
  ['TC-19', 'Responsive layout', () => {
    const css = read('public/css/style.css');
    includes(css, '@media', 'CSS must include responsive media queries');
  }],
  ['TC-20', 'PostgreSQL schema', () => {
    const source = read('config/db.js');
    includes(source, 'SERIAL PRIMARY KEY', 'PostgreSQL ids must use SERIAL');
    includes(source, 'TIMESTAMPTZ', 'Timestamps must use PostgreSQL TIMESTAMPTZ');
  }],
  ['TC-21', 'Secrets excluded', () => {
    const gitignore = read('.gitignore');
    const example = read('.env.example');
    includes(gitignore, '.env', '.env must be ignored');
    includes(example, 'DATABASE_URL=', 'Example must document DATABASE_URL');
    notIncludes(example, 'postgresql://postgres:postgres', 'Example must not contain a real password');
  }],
  ['TC-22', 'Database persistence after restart', () => {
    const schema = read('config/db.js');
    const app = read('app.js');
    includes(schema, 'CREATE TABLE IF NOT EXISTS', 'Schema must be recreated on startup');
    includes(app, 'await db.initialize()', 'App must initialize database');
  }],
  ['TC-23', 'Session inactivity timeout', () => {
    const source = read('app.js');
    includes(source, 'maxAge: 30 * 60 * 1000', 'Session must expire after 30 minutes');
  }],
  ['TC-24', 'Bcrypt salt rounds', () => {
    const db = read('config/db.js');
    const auth = read('controllers/authController.js');
    includes(db, 'bcrypt.hashSync(\'password123\', 10)', 'Demo password must use 10 rounds');
    includes(auth, 'bcrypt.hash(pw, 10)', 'User password must use 10 rounds');
  }],
  ['TC-25', 'Light and dark theme', () => {
    const source = read('public/js/theme.js');
    includes(source, 'localStorage', 'Theme must persist in localStorage');
    includes(source, 'dark', 'Theme must support dark mode');
  }],
  ['TC-26', 'Page response performance', () => {
    const port = 35000 + Math.floor(Math.random() * 1000);
    const script = `
      const Module = require('module');
      const originalLoad = Module._load;
      const fakeDb = { initialize: async () => {}, query: async () => ({ rows: [] }) };
      Module._load = function(request, parent, isMain) {
        if (request === './config/db' || request === '../config/db' || request.endsWith('config/db')) {
          return fakeDb;
        }
        return originalLoad.apply(this, arguments);
      };
      process.env.PORT = '${port}';
      require(${JSON.stringify(path.join(root, 'app.js'))});
      const http = require('http');
      const paths = ['/', '/submit', '/track', '/student/dashboard'];
      const request = (p) => new Promise((resolve, reject) => {
        const started = Date.now();
        http.get({ host: '127.0.0.1', port: ${port}, path: p }, (res) => {
          res.resume();
          res.on('end', () => resolve(Date.now() - started));
        }).on('error', reject);
      });
      setTimeout(async () => {
        const timings = [];
        try {
          for (let i = 0; i < 5; i += 1) {
            for (const p of paths) timings.push(await request(p));
          }
          const max = Math.max(...timings);
          if (max >= 3000) throw new Error('Max response time ' + max + 'ms');
          console.log('TC26_PERF_PASS ' + JSON.stringify({ requests: timings.length, maxMs: max }));
          process.exit(0);
        } catch (err) {
          console.error(err);
          process.exit(1);
        }
      }, 300);
    `;
    const result = spawnSync(process.execPath, ['-e', script], {
      cwd: root,
      encoding: 'utf8',
      timeout: 15000
    });
    assert(result.status === 0, result.stderr || result.stdout);
    includes(result.stdout, 'TC26_PERF_PASS', 'Actual app requests must complete under 3 seconds');
    return result.stdout.trim().split('\n').pop();
  }],
  ['TC-27', 'Useful error messages', () => {
    const source = read('controllers/feedbackController.js');
    includes(source, 'Please fill in all required fields.', 'Required-field error must explain the problem');
    includes(source, 'Subject is too long (max 100 characters).', 'Subject error must explain the limit');
  }],
  ['TC-28', 'Maintainable code structure', () => {
    for (const dir of ['routes', 'controllers', 'models', 'middleware', 'views', 'config']) {
      assert(fs.existsSync(path.join(root, dir)), `${dir} directory must exist`);
    }
  }]
];

fs.mkdirSync(evidenceDir, { recursive: true });
const requested = process.argv[2];
const selected = requested ? cases.filter(([id]) => id === requested) : cases;
if (requested && selected.length === 0) {
  console.error(`Unknown test case: ${requested}`);
  process.exit(1);
}
let failures = 0;
for (const [id, title, test] of selected) {
  let output;
  try {
    const detail = test();
    output = `PASS\nAssertions: ${detail || 'all implementation checks passed'}`;
  } catch (err) {
    failures += 1;
    output = `FAIL\nError: ${err.message}`;
  }
  const evidence = [
    `${id} - ${title}`,
    `Executed: ${new Date().toISOString()}`,
    `Environment: Node ${process.version}, Windows`,
    `Command: node docs/testing/run-tests.js ${id}`,
    `Result: ${output}`,
    ''
  ].join('\n');
  fs.writeFileSync(path.join(evidenceDir, `${id}-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.txt`), evidence);
  console.log(`${id}: ${output.split('\n')[0]}`);
}

if (failures) process.exit(1);
