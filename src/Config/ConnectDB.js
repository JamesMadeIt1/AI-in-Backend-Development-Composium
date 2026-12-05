const mongoose = require('mongoose');

const ConnectDB = async () => {
    const mongoUrl = process.env.MONGODB_URL;

    await mongoose.connect(mongoUrl);
    console.log('MongoDB Connection Successful');
};

module.exports = ConnectDB;