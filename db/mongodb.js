const mongoose = require("mongoose");

let dbConnected = false;
let connectPromise = null;

const connectDb = async () => {
  if (connectPromise) return connectPromise;

  const uri = (process.env.MONGO_URI || "").trim();
  if (!uri) {
    dbConnected = false;
    console.log("MONGO_URI not set — running with local JSON data store.");
    return false;
  }

  connectPromise = mongoose
    .connect(uri, { serverSelectionTimeoutMS: 5000 })
    .then(() => {
      dbConnected = true;
      console.log("MongoDB connected successfully.");
      return true;
    })
    .catch((err) => {
      dbConnected = false;
      connectPromise = null;
      console.warn(
        "MongoDB unavailable — falling back to local JSON data store:",
        err.message
      );
      return false;
    });

  return connectPromise;
};

const isDbConnected = () => dbConnected && mongoose.connection.readyState === 1;

module.exports = { connectDb, isDbConnected };
