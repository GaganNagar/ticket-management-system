require('dotenv').config();
const connectDB = require('./config/db');
const { app } = require('./app');

const seedDefaultUser = require('./seed/seedUser');

const PORT = process.env.PORT || 5000;



async function startServer() {
  try {
    await connectDB();
    await seedDefaultUser();
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error.message);
  }
}

startServer();
