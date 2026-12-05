// add to README.md : "npm install dotenv" command
// cp thing.env .env ???

require('dotenv').config();

const mysql = require('mysql2');

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'cs208demo',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Attach the database pool to each request
function dbMiddleware(req, res, next) {
  req.db = pool;
  next();
}

// Return the database pool
function createDbConnection() {
  return pool;
}

// Close database connections gracefully
function closeDbConnection() {
  pool.end((err) => {
    if (err) {
      console.error('Error closing database pool:', err);
    } else {
      console.log('Database pool closed.');
    }
  });
}

// Export database functions
module.exports = {
  dbMiddleware,
  createDbConnection,
  closeDbConnection
};
