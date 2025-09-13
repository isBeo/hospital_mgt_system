// testDb.js
require('dotenv').config();
const { Pool } = require('pg');

// Configure the connection to your PostgreSQL database
const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'your_db_user',
  password: process.env.DB_PASSWORD || 'your_db_password',
  database: process.env.DB_NAME || 'your_db_name',
  port: process.env.DB_PORT || 5432,
});

pool.connect()
  .then(() => {
    console.log('Connected to PostgreSQL database successfully!');
    pool.end();
  })
  .catch(err => {
    console.error('Error connecting to the database', err);
  });
