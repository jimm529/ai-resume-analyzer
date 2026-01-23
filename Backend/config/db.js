import mongoose from "mongoose";

const connectDB = async () => {
  try {
    // Event listener for successful connection
    mongoose.connection.on("connected", () => {
      console.log("MongoDB connected successfully");
    });

    let MongoDBURI = process.env.MONGODB_URI;
    const projectName = "resume_analyzer_db";

    if (!MongoDBURI) {
      throw new Error("MONGODB_URI environment variable not set");
    }

    // Remove trailing slash if present
    if (MongoDBURI.endsWith("/")) {
      MongoDBURI = MongoDBURI.slice(0, -1);
    }

    await mongoose.connect(`${MongoDBURI}/${projectName}`);
  } catch (error) {
    console.error("Error connecting to MongoDB:", error.message);
  }
};

export default connectDB;
