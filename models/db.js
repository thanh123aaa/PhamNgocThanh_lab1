const db = require('mysql2');

const pool = db.createPool({
  host: 'localhost',
  user: 'root',
  password: '123456',     // XAMPP mặc định KHÔNG có password
  database: 'shopdb',
  port: 3306
});

module.exports = pool.promise();
