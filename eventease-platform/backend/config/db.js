const mongoose = require("mongoose");

const connectDB = async (uri) => {
  try {
    mongoose.set("strictQuery", true);
    await mongoose.connect(uri, {
      dbName: "eventease_platform",
    });
    return mongoose.connection;
  } catch (err) {
    throw err;
  }
};

module.exports = connectDB;
