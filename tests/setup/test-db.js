const fs = require('node:fs');
const path = require('node:path');
const bcrypt = require('bcrypt');
const { newDb } = require('pg-mem');

const database = newDb();
const adapter = database.adapters.createPg();
const pool = new adapter.Pool();

async function reset() {
  const schema = fs.readFileSync(path.join(__dirname, '../../db/schema.sql'), 'utf8');
  await pool.query(schema);

  const hash = await bcrypt.hash('test-password', 10);
  await pool.query(`
    INSERT INTO users (id,name,email,password_hash,role,is_active)
    VALUES
      (1,'S1 Student','s1@school.edu',$1,'student',TRUE),
      (2,'S2 Student','s2@school.edu',$1,'student',TRUE),
      (3,'Staff One','staff1@school.edu',$1,'admin',TRUE),
      (4,'S3 Student','s3@school.edu',$1,'student',TRUE)
  `, [hash]);

  await pool.query(`
    INSERT INTO feedback
      (id,tracking_code,user_id,type,category,subject,message,urgency,status,assigned_to,created_at)
    VALUES
      (7,'CV-TEST-0007',1,'Feedback','General Suggestion','Library hours','Please extend library hours on Fridays.','Medium','Pending','admin','2026-10-24'),
      (12,'CV-TEST-0012',2,'Suggestion','Facilities','Canteen seats','Add seats near the canteen.','Low','Pending','admin','2026-10-24')
  `);
}

module.exports = {
  initialize: async () => {},
  query: (text, params) => {
    if (text.includes('AVG(EXTRACT(EPOCH FROM resolved_at - created_at)')) {
      return Promise.resolve({
        rows: [{ total: 2, pending: 2, in_review: 0, resolved: 0, avg_days: null }]
      });
    }
    return pool.query(text, params);
  },
  pool,
  reset
};
