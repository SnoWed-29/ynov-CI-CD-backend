require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { sequelize } = require('./models');
const syncDatabase = require('./configs/sync');
const seedDatabase = require('./configs/seed');

// Import routes
const authRoutes = require('./routes/auth.routes');
const categoryRoutes = require('./routes/category.routes');
const productRoutes = require('./routes/product.routes');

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

    // Seed database with dummy data
    await seedDatabase();

    // Health check endpoint
    app.get('/', async (req, res) => {
      res.json({
        message: 'Hello world',
        db: 'connected',
        timestamp: new Date().toISOString()
      });
    });

    // Register routes
    app.use('/api/auth', authRoutes);
    app.use('/api/categories', categoryRoutes);
    app.use('/api/products', productRoutes);

    // 404 handler
    app.use((req, res) => {
      res.status(404).json({
        success: false,
        message: 'Route not found'
      });
    });

    // Error handler
    app.use((err, req, res, next) => {
      console.error('Server error:', err);
      res.status(err.status || 500).json({
        success: false,
        message: err.message || 'Internal server error'
      });
    });

    // Start server
    app.listen(port, () => {
      console.log(`🚀 Server listening on http://localhost:${port}`);
      console.log(`📍 CORS enabled for: ${frontendUrl}`);
      console.log(`📚 API endpoints available at http://localhost:${port}/api`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error.message);
    process.exit(1);
  }
};

initializeApp();
