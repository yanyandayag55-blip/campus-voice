const path = require('node:path');
const { defineConfig } = require('vitest/config');
require('dotenv').config({ path: path.join(__dirname, '.env.test') });

module.exports = defineConfig({
  resolve: {
    alias: [
      {
        find: /^\.\/config\/db$/,
        replacement: path.join(__dirname, 'tests/setup/test-db.js')
      }
    ]
  },
  test: {
    globals: true,
    environment: 'node',
    globalSetup: ['./tests/setup/reset-test-db.js'],
    fileParallelism: false
  }
});
