
const dns = require('node:dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);

const mongoose = require("mongoose");

const connectToDB = async () => {
    try {

        mongoose.set("strictQuery", false);
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to DB");

    } catch (error) {
        console.log("Database connection error:", error);
        process.exit(1);
    }
};

module.exports = connectToDB;