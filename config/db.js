const mysql = require('mysql2/promise');

console.log("Trying to connect to MySQL via MAMP...");

const mySqlPool = mysql.createPool({
  host: 'localhost',
  port: 8889,             
  user: 'root',
  password: 'root',
  database: 'student_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

module.exports = mySqlPool;
