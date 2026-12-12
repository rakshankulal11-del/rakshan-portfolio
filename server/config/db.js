const dns = require("node:dns");
const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        dns.setServers(["1.1.1.1"]);

        await mongoose.connect(process.env.MONGODB_URI);

        console.log("MongoDB connected successfully!");
    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
        process.exit(1);
    }
};

module.exports = connectDB;