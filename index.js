require('dotenv').config();
if (!process.env.JWT_SECRET) {
  throw new Error('JWT_SECRET must be configured before starting the server.');
}
if (!process.env.MONGODB_URL) {
  throw new Error('MONGODB_URL must be configured before starting the server.');
}

const app = require('./src/app');
const ConnectDB = require('./src/Config/ConnectDB');
const PORT = process.env.PORT || 3002;


const startServer = async () => {
  try {
    await ConnectDB();
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to connect to MongoDB. Server was not started.');
    console.error(error);
    process.exit(1);
  }
};

startServer();