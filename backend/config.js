const dotenv = require('dotenv');

dotenv.config();

module.exports = {
  MONGODB_URI: process.env.MONGODB_URI || 'mongodb://localhost:27017/pujaconnect',
  JWT_SECRET: process.env.JWT_SECRET || 'supersecretkey',
  PORT: process.env.PORT || 5000
};
