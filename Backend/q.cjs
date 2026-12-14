require('dotenv').config();
const mysql = require('mysql2/promise');
(async () => {
  const c = await mysql.createConnection({
    host: process.env.DB_HOST || 'vizsga_mariadb',
    user: process.env.DB_USER || 'u_13a_2',
    password: process.env.DB_PASSWORD || process.env.DB_PASS,
    database: process.env.DB_NAME || 'db_13a_2'
  });
  const [rows] = await c.query(process.argv[2]);
  console.table(rows);
  await c.end();
})().catch(e => console.error(e.message));
