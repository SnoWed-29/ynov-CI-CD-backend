const express = require('express');
const cors = require('cors');
const { sequelize } = require('./models');
const syncDatabase = require('./configs/sync');

const app = express();
const port = process.env.PORT || 3000;
const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';

// CORS configuration
app.use(cors({
  origin: frontendUrl,
  credentials: true
}));

app.use(express.json());

// Initialize database and start server
const initializeApp = async () => {
  try {
    // Test database connection
    await sequelize.authenticate();
    console.log('✅ Database connected successfully');

    // Sync models to database
    await syncDatabase();

    // Health check endpoint
    app.get('/', async (req, res) => {
      res.json({
        message: 'Hello world',
        db: 'connected',
        timestamp: new Date().toISOString()
      });
    });

    // Start server
    app.listen(port, () => {
      console.log(`🚀 Server listening on http://localhost:${port}`);
      console.log(`📍 CORS enabled for: ${frontendUrl}`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error.message);
    process.exit(1);
  }
};

initializeApp();
