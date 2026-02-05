const app = require('./app');
const connectDB = require('./config/db');

// Get port from environment or use default
const PORT = process.env.PORT || 5000;

// Connect to database and start the server
const startServer = async () => {
  await connectDB();
  
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
};

startServer();
