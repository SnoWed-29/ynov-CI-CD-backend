const { sequelize } = require('../models');

const syncDatabase = async (force = false) => {
  try {
    console.log('🔄 Syncing database...');
    await sequelize.sync({ force, alter: !force });
    console.log('✅ Database synced successfully!');
  } catch (error) {
    console.error('❌ Error syncing database:', error.message);
    process.exit(1);
  }
};

module.exports = syncDatabase;
