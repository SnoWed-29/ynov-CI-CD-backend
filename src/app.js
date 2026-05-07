const express = require('express');
const cors = require('cors');
const pool = require('./configs/db');

const app = express();
const port = process.env.PORT || 3000;
const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';

// CORS configuration
app.use(cors({
  origin: frontendUrl,
  credentials: true
}));

app.use(express.json());

// Check database connection on startup
pool.query('SELECT 1')
  .then(() => {
    console.log('✅ Database connected successfully');
  })
  .catch((error) => {
    console.error('❌ Database connection failed:', error.message);
  });

app.get('/', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({
      message: 'Hello world',
      db: 'connected'
    });
  } catch (error) {
    console.error('Database connection error:', error);
    res.status(500).json({
      message: 'Hello world',
      db: 'failed',
      error: error.message
    });
  }
});

app.listen(port, () => {
  console.log(`🚀 Server listening on http://localhost:${port}`);
  console.log(`📍 CORS enabled for: ${frontendUrl}`);
});
