import dns from "node:dns";

dns.setServers(["8.8.8.8", "8.8.4.4"]);

import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "./src/config/database.js";
import User from "./src/models/user.model.js";
import bcrypt from "bcrypt";

dotenv.config();

const name = process.env.ADMIN_NAME;
const email = process.env.ADMIN_EMAIL;
const password = process.env.ADMIN_PASSWORD;

const createAdmin = async () => {
    try{
  await connectDB();

  if (!name || !email || !password) {
    throw new Error("Admin details are missing in .env");
  }

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    console.log("User with this email already exists.");
    return;
  }

  const hashedPassword = await bcrypt.hash(password, 12);
  const newAdmin = await User.create({
    name,
    email,
    password: hashedPassword,
    role: "admin",
  });
  console.log("Admin created successfully!");
  console.log("Name:", newAdmin.name);
  console.log("Email:", newAdmin.email);
  console.log("Role:", newAdmin.role);
    }catch(error){
       console.error("Admin creation failed:", error.message); 
    }
};
createAdmin()
  .finally(async () => {
    await mongoose.connection.close();
  });