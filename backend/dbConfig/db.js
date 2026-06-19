import mongoose from "mongoose";

export default async function connect() {
try {
   await mongoose.connect(process.env.MONGO_URL);
   console.log("MongoDB connected successfully");
} catch (err) {
   console.error("DB connection failed:", err);
   process.exit(1);
}
}