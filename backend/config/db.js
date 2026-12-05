
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    console.log("Connecting to MongoDB...");

    await mongoose.connect(process.env.MONGODB_URI, {
      dbName: "neerakshak",
      serverSelectionTimeoutMS: 15000,
    });

    console.log("✅ MongoDB Connected Successfully");
    console.log("📦 Database:", mongoose.connection.name);
    console.log("🌐 Host:", mongoose.connection.host);

  } catch (error) {
    console.error("\n❌ MongoDB Connection Failed");
    console.error("Error:", error.name);
    console.error("Message:", error.message);

    // Display individual server errors
    const servers = error.reason?.servers;

    if (servers) {
      console.error("\n--- Individual MongoDB Server Errors ---");

      for (const [address, server] of servers) {
        console.error("\nServer:", address);
        console.error("Status:", server.type);
        console.error("Error:", server.error?.message || "No specific error reported");
      }
    }

    process.exit(1);
  }
};

module.exports = connectDB;
