import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import Admin from "./Model/Admin.js";

dotenv.config();
await mongoose.connect(process.env.MONGO_URI);

const hash = await bcrypt.hash("Chintan2006", 10);

await Admin.create({
  email: "www.chintanlakum2006@gmail.com",
  password: hash,
});

console.log("Admin created");
process.exit();
