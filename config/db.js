const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(`mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.0lr5e3w.mongodb.net/todoDB?retryWrites=true&w=majority&appName=Cluster0`);
    console.log("DB is running ✅");
  } catch (err) {
    console.log("DB connection error", err);
    process.exit(1);
  }
};

module.exports = connectDB;
