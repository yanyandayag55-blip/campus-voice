require('dotenv').config();
const app = require('./app');
const db = require('./config/db');

async function start() {
  try {
    await db.initialize();
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => console.log(`Campus Voice running at http://localhost:${PORT}`));
  } catch (err) {
    console.error('Failed to start Campus Voice:', err);
    process.exitCode = 1;
  }
}

start();
