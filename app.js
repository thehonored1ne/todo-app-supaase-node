const express = require('express');
const todoRoutes = require('./routes/todoRoutes');

// 1. Import your new database connection
const sequelize = require('./database');

// ... other requires

const app = express();
const port = 3000;

// --- Middleware ---
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');

// --- Sync Database (optional but good for setup) ---
// This will create the 'Todos' table if it doesn't exist
sequelize.sync().then(() => {
  console.log('Database & tables created!');
});

// --- Routes ---
app.use('/', todoRoutes);

// --- Start the Server ---
app.listen(port, async () => {
  try {
    // This connects to the database
    await sequelize.authenticate();
    console.log('✅ Connection to the database has been established successfully.');

    // This creates the table if it doesn't exist
    await sequelize.sync();
    console.log('✅ Database synchronized.');

    console.log(`🚀 Server is running on http://localhost:${port}`);
  } catch (error) {
    console.error('❌ Unable to connect to the database or sync:', error);
  }
});