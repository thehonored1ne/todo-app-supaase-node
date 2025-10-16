const { Sequelize } = require('sequelize');
require('dotenv').config(); // This loads the .env file

// Check if the DATABASE_URL is available
if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL is not set in the .env file');
}

// Create the connection instance using the URL from your .env file
const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: 'postgres',
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false // Required for connecting to many cloud databases
    }
  }
});

// Export the connection instance to be used in other files
module.exports = sequelize;