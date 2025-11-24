// Postgres database pool
// Author: Reagan Otema
const { Pool } = require('pg');
const connectionString = process.env.DATABASE_URL || 'postgresql://localhost/reagan_assignment';
const pool = new Pool({ connectionString });
module.exports = {
  query: (text, params) => pool.query(text, params),
  pool
};
