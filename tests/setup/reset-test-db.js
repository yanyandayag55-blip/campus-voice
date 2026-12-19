const path = require('node:path');
require('dotenv').config({ path: path.join(__dirname, '../../.env.test') });

module.exports = async function setup() {
  if (process.env.DB_NAME !== 'campus_voice_test') {
    throw new Error('Refusing to reset a database other than campus_voice_test');
  }
  const db = require('./test-db');
  await db.reset();
  await db.pool.end();
};
