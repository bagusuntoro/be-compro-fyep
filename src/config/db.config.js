const mysql = require('mysql2/promise');
require('dotenv').config();

// Membuat connection pool untuk performa lebih baik
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Cek koneksi
pool.getConnection()
  .then(connection => {
    console.log('Connected to MySQL database!');
    connection.release(); // Melepaskan koneksi kembali ke pool
  })
  .catch(error => {
    console.error('Error connecting to MySQL database:', error);
  });

module.exports = pool;