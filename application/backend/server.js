import 'dotenv/config';
import 'colors';

import app from './app.js';
import connectDB from './config/db.js';
import initializeDemoData from './seedDemoData.js';

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // Connect to MongoDB.
    await connectDB();

    // Initialize demo data only when necessary.
    await initializeDemoData();

    // Start Express after successful initialization.
    app.listen(PORT, () => {
      console.log(
        `Server running in ${process.env.NODE_ENV} mode on port ${PORT}`
          .yellow.bold
      );
    });
  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
};

startServer();